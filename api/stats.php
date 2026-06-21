<?php
declare(strict_types=1);

require __DIR__ . '/waitlist-lib.php';

header('Content-Type: application/json; charset=UTF-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store, max-age=0');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Método no permitido'], JSON_UNESCAPED_UNICODE);
    exit;
}

$stats = waitlist_get_stats();

echo json_encode(
    [
        'ok' => true,
        'count' => $stats['display_count'],
        'registered_count' => $stats['registered_count'],
        'base_count' => $stats['base_count'],
    ],
    JSON_UNESCAPED_UNICODE
);
