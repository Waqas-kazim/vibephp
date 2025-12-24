<?php
// ==========================================
// GENERATE QUIZ FROM TEXT
// ==========================================

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Handle preflight
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

// Load configuration
require_once 'config.php';
require_once 'db_config.php';

// Get POST data
$rawInput = file_get_contents('php://input');

if (empty($rawInput)) {
    echo json_encode(['success' => false, 'error' => 'No data received']);
    exit;
}

$data = json_decode($rawInput, true);

if (json_last_error() !== JSON_ERROR_NONE) {
    echo json_encode(['success' => false, 'error' => 'Invalid JSON: ' . json_last_error_msg()]);
    exit;
}

if (!isset($data['text']) || empty(trim($data['text']))) {
    echo json_encode(['success' => false, 'error' => 'No text provided']);
    exit;
}

$text = trim($data['text']);

try {
    // Validate API key
    if (empty(OPENAI_API_KEY) || OPENAI_API_KEY === 'your-openai-api-key-here') {
        throw new Exception('OpenAI API key not configured. Please set OPENAI_API_KEY in .env file');
    }

    // Generate quiz questions
    $questions = generateQuizWithAI($text);

    if (empty($questions)) {
        throw new Exception('No questions were generated');
    }

    // Validate questions format
    foreach ($questions as $q) {
        if (!isset($q['question']) || !isset($q['options']) || !isset($q['correctIndex'])) {
            throw new Exception('Invalid question format received from API');
        }
    }

    // Store in database
    $stmt = $conn->prepare("INSERT INTO quizzes (source_text, created_at) VALUES (?, NOW())");
    if (!$stmt) {
        throw new Exception('Database prepare failed: ' . $conn->error);
    }

    $stmt->bind_param("s", $text);

    if (!$stmt->execute()) {
        throw new Exception('Failed to save quiz: ' . $stmt->error);
    }

    $quiz_id = $conn->insert_id;
    $stmt->close();

    // Store questions
    $stmt = $conn->prepare("INSERT INTO questions (quiz_id, question_text, options, correct_index, explanation) VALUES (?, ?, ?, ?, ?)");

    if (!$stmt) {
        throw new Exception('Database prepare failed: ' . $conn->error);
    }

    foreach ($questions as $q) {
        $options = json_encode($q['options']);
        $explanation = isset($q['explanation']) ? $q['explanation'] : '';

        $stmt->bind_param("issis",
            $quiz_id,
            $q['question'],
            $options,
            $q['correctIndex'],
            $explanation
        );

        if (!$stmt->execute()) {
            throw new Exception('Failed to save question: ' . $stmt->error);
        }
    }
    $stmt->close();

    // Return success
    echo json_encode([
        'success' => true,
        'quiz_id' => $quiz_id,
        'questions' => $questions
    ]);

} catch (Exception $e) {
    error_log('Quiz generation error: ' . $e->getMessage());
    echo json_encode([
        'success' => false,
        'error' => $e->getMessage()
    ]);
}

$conn->close();

// ==========================================
// GENERATE QUIZ WITH OPENAI
// ==========================================
function generateQuizWithAI($text) {
    // Limit text length
    $text = substr($text, 0, 3000);

    $systemPrompt = "You are a quiz generator. Generate exactly 10 multiple choice questions. Return ONLY valid JSON, no markdown, no code blocks.";

    $userPrompt = "Generate 10 multiple choice questions from this text. Each question must have exactly 4 options.

Required JSON format:
{
  \"questions\": [
    {
      \"question\": \"What is..?\",
      \"options\": [\"Option A\", \"Option B\", \"Option C\", \"Option D\"],
      \"correctIndex\": 0,
      \"explanation\": \"Because...\"
    }
  ]
}

Text:
" . $text;

    $payload = [
        'model' => OPENAI_MODEL,
        'messages' => [
            ['role' => 'system', 'content' => $systemPrompt],
            ['role' => 'user', 'content' => $userPrompt]
        ],
        'temperature' => 0.7,
        'max_tokens' => MAX_TOKENS
    ];

    $ch = curl_init(OPENAI_API_URL);

    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_POST => true,
        CURLOPT_POSTFIELDS => json_encode($payload),
        CURLOPT_HTTPHEADER => [
            'Content-Type: application/json',
            'Authorization: Bearer ' . OPENAI_API_KEY
        ],
        CURLOPT_TIMEOUT => 60,
        CURLOPT_SSL_VERIFYPEER => true
    ]);

    $response = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $curlError = curl_error($ch);
    curl_close($ch);

    if ($curlError) {
        throw new Exception('Connection error: ' . $curlError);
    }

    if ($httpCode !== 200) {
        $errorData = json_decode($response, true);
        $errorMsg = 'API error';

        if (isset($errorData['error']['message'])) {
            $errorMsg = $errorData['error']['message'];
        }

        throw new Exception('OpenAI API error (HTTP ' . $httpCode . '): ' . $errorMsg);
    }

    $result = json_decode($response, true);

    if (!isset($result['choices'][0]['message']['content'])) {
        throw new Exception('Invalid API response format');
    }

    $content = $result['choices'][0]['message']['content'];

    // Clean up markdown formatting
    $content = preg_replace('/```json\s*/i', '', $content);
    $content = preg_replace('/```\s*$/i', '', $content);
    $content = preg_replace('/^```\s*/m', '', $content);
    $content = trim($content);

    $quizData = json_decode($content, true);

    if (json_last_error() !== JSON_ERROR_NONE) {
        error_log('Failed to parse: ' . $content);
        throw new Exception('Failed to parse quiz data: ' . json_last_error_msg());
    }

    if (!isset($quizData['questions']) || !is_array($quizData['questions'])) {
        throw new Exception('Invalid quiz format: missing questions array');
    }

    return $quizData['questions'];
}
?>