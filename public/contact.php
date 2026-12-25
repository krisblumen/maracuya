<?php
header('Content-Type: application/json; charset=utf-8');

// Solo aceptar POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Método no permitido']);
    exit;
}

// Cargar configuración (API key + remitentes)
define('MARACUYA_APP', true);
$configPath = __DIR__ . '/config.php';
if (!file_exists($configPath)) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Configuración no encontrada en el servidor.']);
    exit;
}
$cfg = require $configPath;

// Sanitizar entradas (compatible con PHP 5.6 — sin operador ??)
$post = function ($k) { return isset($_POST[$k]) ? $_POST[$k] : ''; };
$nombre   = htmlspecialchars(strip_tags(trim($post('nombre'))));
$empresa  = htmlspecialchars(strip_tags(trim($post('empresa'))));
$email    = filter_var(trim($post('email')), FILTER_SANITIZE_EMAIL);
$telefono = htmlspecialchars(strip_tags(trim($post('telefono'))));
$mensaje  = htmlspecialchars(strip_tags(trim($post('mensaje'))));

// Validar campos requeridos
if (empty($nombre) || empty($email) || empty($mensaje)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Faltan campos requeridos']);
    exit;
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Email inválido']);
    exit;
}

// Construir el cuerpo HTML del correo
$empresaRow  = $empresa  ? "<tr><td style='padding:6px 0;color:#6D4B8E;font-weight:600'>Empresa:</td><td style='padding:6px 0'>{$empresa}</td></tr>" : '';
$telefonoRow = $telefono ? "<tr><td style='padding:6px 0;color:#6D4B8E;font-weight:600'>Teléfono:</td><td style='padding:6px 0'>{$telefono}</td></tr>" : '';
$mensajeHtml = nl2br($mensaje);

$htmlContent = "
<div style='font-family:Arial,sans-serif;max-width:600px;margin:0 auto;color:#3F245F'>
  <div style='background:#3F245F;padding:24px;text-align:center'>
    <h2 style='color:#D8B97A;margin:0;font-size:20px'>Nuevo contacto desde la web</h2>
  </div>
  <div style='padding:24px;background:#FCFAF8'>
    <table style='width:100%;border-collapse:collapse;font-size:14px'>
      <tr><td style='padding:6px 0;color:#6D4B8E;font-weight:600;width:110px'>Nombre:</td><td style='padding:6px 0'>{$nombre}</td></tr>
      {$empresaRow}
      <tr><td style='padding:6px 0;color:#6D4B8E;font-weight:600'>Email:</td><td style='padding:6px 0'><a href='mailto:{$email}' style='color:#C89B4B'>{$email}</a></td></tr>
      {$telefonoRow}
    </table>
    <div style='margin-top:18px;padding-top:18px;border-top:1px solid #E9DFF1'>
      <p style='color:#6D4B8E;font-weight:600;font-size:14px;margin:0 0 8px'>Mensaje:</p>
      <p style='font-size:14px;line-height:1.6;margin:0'>{$mensajeHtml}</p>
    </div>
  </div>
  <div style='background:#2C1942;padding:14px;text-align:center'>
    <p style='color:#D8B97A;font-size:12px;margin:0'>Enviado desde maracuyacollective.com</p>
  </div>
</div>";

// Función reutilizable de envío vía Brevo. Retorna el código HTTP (201 = OK).
function enviarBrevo($payload, $apiKey) {
    $apiUrl = 'https://api.brevo.com/v3/smtp/email';
    $body   = json_encode($payload);

    if (function_exists('curl_init')) {
        $ch = curl_init($apiUrl);
        curl_setopt_array($ch, [
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_POST           => true,
            CURLOPT_POSTFIELDS     => $body,
            CURLOPT_HTTPHEADER     => [
                'accept: application/json',
                'content-type: application/json',
                'api-key: ' . $apiKey,
            ],
            CURLOPT_TIMEOUT        => 15,
        ]);
        $response = curl_exec($ch);
        $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        $err      = curl_error($ch);
        curl_close($ch);
    } else {
        $context = stream_context_create([
            'http' => [
                'method'        => 'POST',
                'header'        => "accept: application/json\r\n" .
                                   "content-type: application/json\r\n" .
                                   "api-key: " . $apiKey . "\r\n",
                'content'       => $body,
                'timeout'       => 15,
                'ignore_errors' => true,
            ],
        ]);
        $response = @file_get_contents($apiUrl, false, $context);
        $httpCode = 0;
        if (isset($http_response_header[0]) &&
            preg_match('{HTTP/\S+\s(\d{3})}', $http_response_header[0], $m)) {
            $httpCode = (int) $m[1];
        }
        $err = ($response === false) ? 'file_get_contents falló' : '';
    }

    if ($httpCode !== 201) {
        error_log("Brevo error [$httpCode]: $response $err");
    }
    return $httpCode;
}

// === Correo 1: notificación al equipo ===
$payloadEquipo = [
    'sender'      => ['name' => $cfg['from_name'], 'email' => $cfg['from_email']],
    'to'          => [['email' => $cfg['to_email'], 'name' => $cfg['to_name']]],
    'cc'          => [['email' => $cfg['cc_email'], 'name' => $cfg['cc_name']]],
    'replyTo'     => ['email' => $email, 'name' => $nombre],
    'subject'     => 'Nuevo contacto — ' . $nombre,
    'htmlContent' => $htmlContent,
];

$codigoEquipo = enviarBrevo($payloadEquipo, $cfg['brevo_api_key']);

// Si el correo al equipo falló, devolvemos error y NO seguimos
if ($codigoEquipo !== 201) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'No se pudo enviar. Intenta de nuevo o escríbenos por WhatsApp.']);
    exit;
}

// === Correo 2: confirmación automática al visitante ===
$waUrl = 'https://wa.me/' . $cfg['whatsapp'];
$primerNombre = explode(' ', $nombre)[0];

$htmlConfirm = "
<div style='font-family:Arial,sans-serif;max-width:600px;margin:0 auto;color:#3F245F'>
  <div style='background:#3F245F;padding:32px 24px;text-align:center'>
    <h1 style='color:#D8B97A;margin:0;font-family:Georgia,serif;font-size:26px;font-weight:normal'>Maracuyá Collective</h1>
    <p style='color:#E9DFF1;margin:6px 0 0;font-size:11px;letter-spacing:3px;text-transform:uppercase'>Agencia boutique · CDMX</p>
  </div>
  <div style='padding:32px 28px;background:#FCFAF8'>
    <h2 style='color:#3F245F;font-family:Georgia,serif;font-size:22px;margin:0 0 16px'>¡Gracias por escribirnos, {$primerNombre}!</h2>
    <p style='font-size:15px;line-height:1.7;color:#5B5661;margin:0 0 16px'>
      Recibimos tu mensaje y nuestro equipo lo está revisando. Te responderemos en
      <strong style='color:#3F245F'>menos de 24 horas hábiles</strong> para construir juntos la mejor ruta para tu marca.
    </p>
    <div style='background:#F5F1EB;border-left:3px solid #C89B4B;padding:16px 18px;border-radius:8px;margin:20px 0'>
      <p style='font-size:13px;color:#6D4B8E;margin:0 0 6px;font-weight:600'>Tu mensaje:</p>
      <p style='font-size:14px;line-height:1.6;color:#5B5661;margin:0;font-style:italic'>\"{$mensajeHtml}\"</p>
    </div>
    <p style='font-size:15px;line-height:1.7;color:#5B5661;margin:16px 0'>
      ¿Prefieres una respuesta más rápida? Escríbenos directo por WhatsApp:
    </p>
    <div style='text-align:center;margin:24px 0'>
      <a href='{$waUrl}' style='display:inline-block;background:#25D366;color:#fff;text-decoration:none;padding:14px 32px;border-radius:50px;font-weight:600;font-size:14px'>
        Escríbenos por WhatsApp
      </a>
    </div>
  </div>
  <div style='background:#2C1942;padding:20px;text-align:center'>
    <p style='color:#D8B97A;font-family:Georgia,serif;font-style:italic;font-size:15px;margin:0 0 6px'>
      Estrategia que conecta, ideas que trascienden.
    </p>
    <p style='color:rgba(252,250,248,.6);font-size:11px;margin:0'>
      <a href='{$cfg['site_url']}' style='color:#D8B97A;text-decoration:none'>maracuyacollective.com</a>
    </p>
  </div>
</div>";

$payloadConfirm = [
    'sender'      => ['name' => $cfg['from_name'], 'email' => $cfg['from_email']],
    'to'          => [['email' => $email, 'name' => $nombre]],
    'subject'     => 'Recibimos tu mensaje — Maracuyá Collective',
    'htmlContent' => $htmlConfirm,
];

// La confirmación es secundaria: si falla, NO afecta la respuesta al usuario
enviarBrevo($payloadConfirm, $cfg['brevo_api_key']);

// Respuesta final exitosa
echo json_encode(['success' => true, 'message' => '¡Mensaje enviado! Te contactaremos muy pronto.']);
