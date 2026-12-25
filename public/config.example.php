<?php
// Copy this file to config.php on the server and fill in real values.
// config.php is git-ignored and must never be committed.
if (!defined('MARACUYA_APP')) {
    http_response_code(403);
    exit('Forbidden');
}

return array(
    'brevo_api_key' => 'YOUR_BREVO_API_KEY',
    'from_email'    => 'head@maracuyacollective.com',
    'from_name'     => 'Maracuyá Collective Web',
    'to_email'      => 'explorer@maracuyacollective.com',
    'cc_email'      => 'head@maracuyacollective.com',
    'whatsapp'      => '525527029488',
    'site_url'      => 'https://maracuyacollective.com',
);
