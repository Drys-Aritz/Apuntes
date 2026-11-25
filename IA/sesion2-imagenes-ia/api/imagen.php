<?php
header('Content-Type: application/json; charset=utf-8');
$config = require 'config.php';
$entrada = json_decode(
    file_get_contents('php://input'),
    true
);
$prompt = trim($entrada['prompt'] ?? '');
if ($prompt === '') {
    http_response_code(400);
    echo json_encode(['error' => 'Debes escribir un prompt']);
    exit;
}
$accountId = $config['cloudflare_account_id'];
$token = $config['cloudflare_api_token'];
$model = '@cf/black-forest-labs/flux-1-schnell';
$url = 'https://api.cloudflare.com/client/v4/accounts/'
    . $accountId . '/ai/run/' . $model;
$ch = curl_init($url);
curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_POST => true,
    CURLOPT_HTTPHEADER => [
        'Content-Type: application/json',
        'Authorization: Bearer ' . $token
    ],
    CURLOPT_POSTFIELDS => json_encode(
        ['prompt' => $prompt, 'steps' => 4],
        JSON_UNESCAPED_UNICODE
    ),
    CURLOPT_TIMEOUT => 120
]);
$respuesta = curl_exec($ch);
$codigoHttp = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);
$datos = json_decode($respuesta, true);
echo json_encode([
    'image' => $datos['result']['image'],
    'mime' => 'image/jpeg'
]);
