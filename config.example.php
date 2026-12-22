<?php
/**
 * Configuración opcional del cotizador (enviar.php).
 *
 * Para usarla: copie este archivo como config.php en la misma carpeta y
 * ajuste los valores. config.php no se sube al repositorio (.gitignore).
 * Sin config.php el cotizador funciona con los valores por defecto.
 */
return [
    // Correos que reciben la copia de cada solicitud (uno o varios).
    // Por defecto: cotizador_destinos de datos/contacto.json.
    'destino' => ['info@entreinmuebles.com', 'gerencia@entreinmuebles.com'],

    // Remitente del aviso. Debe ser un correo del mismo dominio del sitio
    // (por ejemplo, creado en hPanel > Correos) para que no caiga en spam.
    'remitente' => 'no-responder@entreinmuebles.com',

    // Envíos permitidos por IP en una hora.
    'limite_por_hora' => 5,
];
