<?php
$config = require 'config.php';
$entrada = json_decode(file_get_contents('php://input'), true);
$texto = trim($entrada['texto'] ?? '');
if ($texto === '') {
    http_response_code(400);
    header('Content-Type: application/json');
    echo json_encode(['error' => 'Debes escribir un texto'], JSON_UNESCAPED_UNICODE);
    exit;
}
$voiceId = $config['elevenlabs_voice_id'];
$apiKey = $config['elevenlabs_api_key'];
$url = 'https://api.elevenlabs.io/v1/text-to-speech/' . rawurlencode($voiceId) . '?output_format=mp3_44100_128';
$payload = ['text' => $texto, 'model_id' => 'eleven_multilingual_v2'];
$ch = curl_init($url);
curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_POST =>
    true,
    CURLOPT_HTTPHEADER => ['Content-Type: application/json', 'xi-api-key: ' . $apiKey],
    CURLOPT_POSTFIELDS => json_encode(
        $payload,
        JSON_UNESCAPED_UNICODE
    ),
    CURLOPT_TIMEOUT => 120
]);
$audio = curl_exec($ch);
$codigoHttp = curl_getinfo($ch, CURLINFO_HTTP_CODE);
$contentType = curl_getinfo($ch, CURLINFO_CONTENT_TYPE);
curl_close($ch);
if ($codigoHttp >= 400) {
    http_response_code($codigoHttp);
    header('Content-Type: application/json');
    $datosError = json_decode($audio, true);
    echo json_encode(
        ['error' => $datosError['detail']['message'] ?? 'Error llamando a ElevenLabs'],
        JSON_UNESCAPED_UNICODE
    );
    exit;
}
header('Content-Type: ' . ($contentType ?: 'audio/mpeg'));
header('Content-Length: ' . strlen($audio));
echo $audio;
