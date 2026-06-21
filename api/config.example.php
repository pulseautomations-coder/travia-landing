<?php
/**
 * Copia este archivo como config.php y ajusta los valores.
 * No subas config.php a repositorios públicos si contiene datos sensibles.
 */
return [
    // Correo donde recibirás avisos de nuevos registros
    'notify_email' => 'info@pulseautomations.es',

    // Remitente del aviso (usa un correo de tu dominio en Hostinger)
    'mail_from' => 'noreply@tudominio.com',
    'mail_from_name' => 'Travia Lista de Espera',

    // Contador en la landing: número mostrado = base + registros en waitlist.json
    'waitlist_base_count' => 9,
];
