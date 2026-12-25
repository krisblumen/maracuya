/* Configuración de contacto — editar aquí */
export const CONFIG = {
  email:        'explorer@maracuyacollective.com',
  whatsapp:     '525527029488',        // formato internacional sin '+'
  phoneDisplay: '+52 55 2702 9488',
  waMessage:    'Hola, quiero conocer más sobre Maracuyá Collective y cómo pueden ayudar a mi marca.',
};

export const WA_URL = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(CONFIG.waMessage)}`;
