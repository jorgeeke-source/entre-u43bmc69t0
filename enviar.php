<?php
/**
 * Cotizador de Entreinmuebles: recibe el formulario y lo envía por correo.
 *
 * - Destinos: cotizador_destinos de datos/contacto.json (o 'destino' de config.php,
 *   que puede ser un correo o una lista de correos).
 * - Envío: función mail() de PHP del hosting (Hostinger compartido la soporta).
 * - Antispam: campo trampa, tiempo mínimo de llenado y límite de envíos por IP.
 * - Configuración opcional: copiar config.example.php como config.php.
 *   config.php nunca se sube al repositorio.
 */
declare(strict_types=1);

const OPCIONES_UNIDADES = ['Hasta 50', '51 a 100', '101 a 200', 'Más de 200'];
const OPCIONES_ZONA = ['Costa del Este', 'San Francisco (Vía Porras y Coco del Mar)', 'Avenida Balboa', 'Bella Vista', 'Parque Lefevre', 'Otra zona'];
const SERVICIOS = [
    'adm' => 'Administrativo',
    'ope' => 'Operativo',
    'leg' => 'Legal',
    'con' => 'Contable',
    'inf' => 'Informes a la Junta',
    'ana' => 'Análisis operativo',
];

$esAjax = isset($_SERVER['HTTP_ACCEPT']) && str_contains($_SERVER['HTTP_ACCEPT'], 'application/json');

function responder(bool $ok, string $mensaje, int $codigo, bool $esAjax): void
{
    http_response_code($codigo);
    if ($esAjax) {
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['ok' => $ok, 'mensaje' => $mensaje], JSON_UNESCAPED_UNICODE);
    } else {
        header('Location: ./?' . ($ok ? 'enviado=1' : 'error=1') . '#cotizar', true, 303);
    }
    exit;
}

function limpiar(string $v, int $max): string
{
    $v = trim(preg_replace('/[\r\n\t]+/', ' ', $v) ?? '');
    return mb_substr(strip_tags($v), 0, $max);
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    responder(false, 'Método no permitido.', 405, $esAjax);
}

// Configuración
$contacto = json_decode((string) @file_get_contents(__DIR__ . '/datos/contacto.json'), true) ?: [];
$config = is_file(__DIR__ . '/config.php') ? (require __DIR__ . '/config.php') : [];
$destinos = array_values(array_filter(
    (array) ($config['destino'] ?? ($contacto['cotizador_destinos'] ?? ($contacto['correo'] ?? []))),
    fn($c) => is_string($c) && filter_var($c, FILTER_VALIDATE_EMAIL)
));
$dominio = preg_replace('/^www\./', '', $_SERVER['SERVER_NAME'] ?? 'entreinmuebles.com');
$remitente = $config['remitente'] ?? ('no-responder@' . $dominio);
$limitePorHora = (int) ($config['limite_por_hora'] ?? 5);

if (!$destinos) {
    responder(false, 'El formulario no está configurado.', 500, $esAjax);
}

// Antispam 1: campo trampa (las personas no lo ven ni lo llenan)
if (!empty($_POST['sitio_web'])) {
    responder(true, 'Gracias, te responderemos pronto.', 200, $esAjax);
}

// Antispam 2: tiempo mínimo de llenado (3 s)
$inicio = (int) ($_POST['t'] ?? 0);
if ($inicio > 0 && (time() - intdiv($inicio, 1000)) < 3) {
    responder(false, 'Revisa los datos y vuelve a enviar.', 400, $esAjax);
}

// Antispam 3: límite de envíos por IP en una hora
$ip = $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0';
$archivo = sys_get_temp_dir() . '/entre_cotizador_' . hash('sha256', $ip . __DIR__) . '.json';
$marcas = array_filter(
    json_decode((string) @file_get_contents($archivo), true) ?: [],
    fn($t) => is_int($t) && $t > time() - 3600
);
if (count($marcas) >= $limitePorHora) {
    responder(false, 'Recibimos varias solicitudes desde tu conexión. Intenta más tarde o escríbenos por WhatsApp.', 429, $esAjax);
}

// Validación
$ph = limpiar((string) ($_POST['ph'] ?? ''), 120);
$unidades = (string) ($_POST['unidades'] ?? '');
$zona = (string) ($_POST['zona'] ?? '');
$nombre = limpiar((string) ($_POST['nombre'] ?? ''), 100);
$contactoPersona = limpiar((string) ($_POST['contacto'] ?? ''), 120);
$servicios = array_values(array_intersect_key(SERVICIOS, array_flip((array) ($_POST['s'] ?? []))));

$errores = [];
if (mb_strlen($ph) < 2) $errores[] = 'nombre del PH';
if (!in_array($unidades, OPCIONES_UNIDADES, true)) $errores[] = 'unidades';
if (!in_array($zona, OPCIONES_ZONA, true)) $errores[] = 'ubicación';
if (mb_strlen($nombre) < 2) $errores[] = 'tu nombre';
$esCorreo = (bool) filter_var($contactoPersona, FILTER_VALIDATE_EMAIL);
$esTelefono = (bool) preg_match('/^[+()0-9\s.-]{7,20}$/', $contactoPersona);
if (!$esCorreo && !$esTelefono) $errores[] = 'teléfono o correo';
if (($_POST['privacidad'] ?? '') !== '1') $errores[] = 'aceptar la política de privacidad';
if ($errores) {
    responder(false, 'Revisa estos campos: ' . implode(', ', $errores) . '.', 422, $esAjax);
}

// Correo
$asunto = 'Nueva solicitud de cotización: ' . $ph;
$cuerpo = implode("\n", [
    'Nueva solicitud desde el cotizador de la página web.',
    '',
    'Nombre del PH: ' . $ph,
    'Unidades aproximadas: ' . $unidades,
    'Ubicación: ' . $zona,
    'Servicios de interés: ' . ($servicios ? implode(', ', $servicios) : 'No indicó'),
    'Nombre: ' . $nombre,
    'Teléfono o correo: ' . $contactoPersona,
    'Aceptó la política de privacidad: sí',
    '',
    'Enviado: ' . date('Y-m-d H:i') . ' (hora del servidor)',
]);
$cabeceras = [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    'From: =?UTF-8?B?' . base64_encode('Web Entreinmuebles') . '?= <' . $remitente . '>',
];
if ($esCorreo) {
    $cabeceras[] = 'Reply-To: ' . $contactoPersona;
}

$enviado = mail(
    implode(', ', $destinos),
    '=?UTF-8?B?' . base64_encode($asunto) . '?=',
    $cuerpo,
    implode("\r\n", $cabeceras),
    '-f' . $remitente
);

if (!$enviado) {
    responder(false, 'No pudimos enviar tu solicitud.', 502, $esAjax);
}

$marcas[] = time();
@file_put_contents($archivo, json_encode(array_values($marcas)), LOCK_EX);
responder(true, 'Gracias, te responderemos pronto.', 200, $esAjax);
