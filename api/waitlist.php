<?php
declare(strict_types=1);

require __DIR__ . '/waitlist-lib.php';

header('Content-Type: application/json; charset=UTF-8');
header('X-Content-Type-Options: nosniff');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(false, 'Método no permitido', 405);
}

$config = waitlist_get_config();

$raw = file_get_contents('php://input') ?: '';
$input = json_decode($raw, true);
if (!is_array($input)) {
    $input = $_POST;
}

if (!empty($input['website'])) {
    $stats = waitlist_get_stats();
    respond(true, 'Registrado correctamente.', 200, ['is_new' => false, 'count' => $stats['display_count']]);
}

$name = trim((string) ($input['name'] ?? ''));
$email = strtolower(trim((string) ($input['email'] ?? '')));
$agency = trim((string) ($input['agency'] ?? ''));
$teamSize = trim((string) ($input['team_size'] ?? ''));
$acceptedPrivacy = filter_var($input['accepted_privacy'] ?? false, FILTER_VALIDATE_BOOLEAN);

if ($name === '' || $email === '') {
    respond(false, 'Nombre y correo son obligatorios.', 422);
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(false, 'Correo electrónico no válido.', 422);
}

if (!$acceptedPrivacy) {
    respond(false, 'Debes aceptar la Política de privacidad.', 422);
}

if (mb_strlen($name) > 120 || mb_strlen($email) > 160 || mb_strlen($agency) > 160) {
    respond(false, 'Alguno de los campos es demasiado largo.', 422);
}

$allowedTeamSizes = ['', '1', '2-5', '6-15', '16+'];
if (!in_array($teamSize, $allowedTeamSizes, true)) {
    respond(false, 'Tamaño de equipo no válido.', 422);
}

$dataDir = dirname(__DIR__) . '/data';
$dataFile = waitlist_get_data_file();

if (!is_dir($dataDir) && !mkdir($dataDir, 0755, true) && !is_dir($dataDir)) {
    respond(false, 'No se pudo preparar el almacenamiento.', 500);
}

$entries = waitlist_load_entries();

foreach ($entries as $entry) {
    if (is_array($entry) && isset($entry['email']) && strtolower((string) $entry['email']) === $email) {
        $stats = waitlist_get_stats();
        respond(true, 'Ya estabas en la lista. Te avisaremos cuando haya novedades.', 200, [
            'is_new' => false,
            'count' => $stats['display_count'],
        ]);
    }
}

$entry = [
    'id' => bin2hex(random_bytes(8)),
    'name' => $name,
    'email' => $email,
    'agency' => $agency,
    'team_size' => $teamSize,
    'privacy_accepted_at' => gmdate('c'),
    'created_at' => gmdate('c'),
    'ip_hash' => hash('sha256', (string) ($_SERVER['REMOTE_ADDR'] ?? 'unknown')),
    'user_agent' => mb_substr((string) ($_SERVER['HTTP_USER_AGENT'] ?? ''), 0, 255),
];

$entries[] = $entry;

$encoded = json_encode($entries, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
if ($encoded === false || file_put_contents($dataFile, $encoded, LOCK_EX) === false) {
    respond(false, 'No se pudo guardar el registro.', 500);
}

$notifyEmail = trim((string) ($config['notify_email'] ?? ''));
if ($notifyEmail !== '' && filter_var($notifyEmail, FILTER_VALIDATE_EMAIL)) {
    $from = trim((string) ($config['mail_from'] ?? $notifyEmail));
    $fromName = trim((string) ($config['mail_from_name'] ?? 'Travia'));

    $subject = 'Nuevo registro en lista de espera — Travia';
    $body = "Nuevo registro en la lista de espera:\n\n"
        . "Nombre: {$name}\n"
        . "Correo: {$email}\n"
        . "Agencia: " . ($agency !== '' ? $agency : '(no indicada)') . "\n"
        . "Equipo: " . ($teamSize !== '' ? $teamSize : '(no indicado)') . "\n"
        . "Fecha (UTC): {$entry['created_at']}\n";

    $headers = [
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=UTF-8',
        'From: ' . formatAddress($fromName, $from),
        'Reply-To: ' . $email,
    ];

    @mail($notifyEmail, encodeHeader($subject), $body, implode("\r\n", $headers));
}

$stats = waitlist_get_stats();
respond(true, '¡Estás en la lista! Te contactaremos cuando haya cupo disponible.', 200, [
    'is_new' => true,
    'count' => $stats['display_count'],
]);

function respond(bool $ok, string $message, int $status = 200, array $extra = []): void
{
    http_response_code($status);
    echo json_encode(
        array_merge(
            ['ok' => $ok, 'message' => $message, 'error' => $ok ? null : $message],
            $extra
        ),
        JSON_UNESCAPED_UNICODE
    );
    exit;
}

function formatAddress(string $name, string $email): string
{
    $safeName = str_replace(['"', "\r", "\n"], '', $name);
    return '"' . $safeName . '" <' . $email . '>';
}

function encodeHeader(string $value): string
{
    return '=?UTF-8?B?' . base64_encode($value) . '?=';
}
