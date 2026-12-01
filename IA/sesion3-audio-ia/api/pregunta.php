<?php
header('Content-Type: application/json; charset=utf-8');
// 1. CARGAMOS LA CONFIGURACIÓN
$config = require 'config.php'; // Comprobamos que existe la API Key de Groq
if (!isset($config['groq_key']) || trim($config['groq_key']) === '') {
    http_response_code(500);
    echo json_encode(['error' => 'No se ha configurado la API Key de Groq']);
    exit;
}
// 2. LEEMOS EL JSON ENVIADO DESDE JAVASCRIPT
$entrada = json_decode(file_get_contents('php://input'), true);
// Comprobamos que hemos recibido JSON válido
if (!is_array($entrada)) {
    http_response_code(400);
    echo json_encode(['error' => 'El cuerpo de la petición no contiene JSON válido']);
    exit;
}
// 3. OBTENEMOS EL TEMA
$tema = trim($entrada['tema'] ?? '');
if ($tema === '') {
    http_response_code(400);
    echo json_encode(['error' => 'Debes indicar un tema']);
    exit;
}
// 4. ENDPOINT DE GROQ
$url = 'https://api.groq.com/openai/v1/chat/completions';
// 5. DEFINIMOS EL JSON QUE QUEREMOS RECIBIR
$schema = [
    'type' => 'object',
    'properties' => [
        'pregunta' => ['type' => 'string'],
        'opciones' => [
            'type' => 'array',
            'items' => ['type' => 'string'],
            'minItems' => 3,
            'maxItems' => 3
        ],
        'correcta' => ['type' => 'integer', 'minimum' => 0, 'maximum' => 2],
        'pista' => ['type' => 'string']
    ],
    'required' => ['pregunta', 'opciones', 'correcta', 'pista'],
    'additionalProperties' => false
];
// 6. PREPARAMOS LA PETICIÓN A GROQ
$payload = [
    'model' => 'openai/gpt-oss-20b',
    'messages' => [
        ['role' => 'system', 'content' => 'Eres un profesor de Educación Primaria. ' . 'Generas
preguntas educativas ' . 'para niños de 8 años. ' . 'Utilizas vocabulario sencillo.'],
        [
            'role' => 'user',
            'content' => "Genera una pregunta educativa " . "sobre el tema: {$tema}. " . "Debe tener exactamente
tres opciones. " . "Solo una opción debe ser correcta. "
                . "El campo correcta debe indicar " . "la posición 0, 1 o 2. " . "Incluye una pista sencilla, " . "pero no
reveles directamente " . "la respuesta."
        ]
    ],
    // Indicamos que queremos JSON estructurado
    'response_format' => ['type' => 'json_schema', 'json_schema' => [
        'name' => 'pregunta_educativa',
        'strict' => true,
        'schema' => $schema
    ]]
];
// 7. REALIZAMOS LA LLAMADA CON cURL
$ch = curl_init($url);
curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_POST => true,
    CURLOPT_HTTPHEADER => ['Content-Type: application/json', 'Authorization: Bearer ' .
        $config['groq_key']],
    CURLOPT_POSTFIELDS => json_encode($payload, JSON_UNESCAPED_UNICODE),
    CURLOPT_TIMEOUT => 60
]);
// Ejecutamos la petición
$respuesta = curl_exec($ch);
// 8. COMPROBAMOS ERRORES DE cURL
// ----------------------------------------------------
if ($respuesta === false) {
    $error = curl_error($ch);
    curl_close($ch);
    http_response_code(500);
    echo json_encode(['error' => 'Error cURL: ' . $error]);
    exit;
}
// Obtenemos el código HTTP
$codigoHttp = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);
// 9. CONVERTIMOS LA RESPUESTA DE GROQ A ARRAY PHP
// ----------------------------------------------------
$datos = json_decode($respuesta, true);
// ----------------------------------------------------
// 10. COMPROBAMOS SI GROQ HA DEVUELTO UN ERROR
// ----------------------------------------------------
if ($codigoHttp >= 400) {
    http_response_code($codigoHttp);
    echo json_encode([
        'error' =>
        $datos['error']['message']
            ?? 'Error al llamar a Groq'
    ]);
    exit;
}
// ----------------------------------------------------
// 11. EXTRAEMOS EL CONTENIDO GENERADO
// ----------------------------------------------------
$contenido =
    $datos['choices'][0]['message']['content']
    ?? '';
// ----------------------------------------------------
// 12. EL CONTENIDO ES UN STRING JSON
// ----------------------------------------------------
$pregunta = json_decode(
    $contenido,
    true
);
// Comprobamos que realmente sea JSON válido
if (!is_array($pregunta)) {
    http_response_code(500);
    echo json_encode([
        'error' => 'La IA no ha devuelto JSON válido',
        'respuesta_recibida' => $contenido
    ]);
    exit;
}
// ----------------------------------------------------
// 13. DEVOLVEMOS EL JSON A JAVASCRIPT
// ----------------------------------------------------
echo json_encode(
    $pregunta,
    JSON_UNESCAPED_UNICODE
);
