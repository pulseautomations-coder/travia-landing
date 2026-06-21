<?php
declare(strict_types=1);

function waitlist_get_config(): array
{
    $configPath = __DIR__ . '/config.php';
    if (!is_file($configPath)) {
        return ['waitlist_base_count' => 9];
    }

    $config = require $configPath;
    return is_array($config) ? $config : [];
}

function waitlist_get_data_file(): string
{
    return dirname(__DIR__) . '/data/waitlist.json';
}

function waitlist_load_entries(): array
{
    $dataFile = waitlist_get_data_file();
    if (!is_file($dataFile)) {
        return [];
    }

    $decoded = json_decode((string) file_get_contents($dataFile), true);
    return is_array($decoded) ? $decoded : [];
}

function waitlist_get_stats(): array
{
    $config = waitlist_get_config();
    $base = max(0, (int) ($config['waitlist_base_count'] ?? 9));
    $registered = count(waitlist_load_entries());

    return [
        'base_count' => $base,
        'registered_count' => $registered,
        'display_count' => $base + $registered,
    ];
}
