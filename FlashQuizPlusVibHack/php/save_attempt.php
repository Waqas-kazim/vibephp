<?php
// ==========================================
// SAVE QUIZ ATTEMPT TO DATABASE
// ==========================================

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

// Handle preflight
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

// Database connection
require_once 'db_config.php';

// Get POST data
$input = file_get_contents('php://input');
$data = json_decode($input, true);

if (!isset($data['quiz_id']) || !isset($data['score']) || !isset($data['total_questions'])) {
    echo json_encode(['success' => false, 'error' => 'Missing required fields']);
    exit;
}

$quiz_id = intval($data['quiz_id']);
$score = intval($data['score']);
$total_questions = intval($data['total_questions']);

// Validate data ranges
if ($quiz_id <= 0) {
    echo json_encode(['success' => false, 'error' => 'Invalid quiz ID']);
    exit;
}

if ($score < 0 || $score > $total_questions) {
    echo json_encode(['success' => false, 'error' => 'Invalid score value']);
    exit;
}

if ($total_questions <= 0 || $total_questions > 100) {
    echo json_encode(['success' => false, 'error' => 'Invalid total questions']);
    exit;
}

// Insert attempt
try {
    $stmt = $conn->prepare("INSERT INTO attempts (quiz_id, score, total_questions, attempted_at) VALUES (?, ?, ?, NOW())");
    $stmt->bind_param("iii", $quiz_id, $score, $total_questions);
    $stmt->execute();
    $attempt_id = $conn->insert_id;
    $stmt->close();
    
    echo json_encode([
        'success' => true,
        'attempt_id' => $attempt_id
    ]);
    
} catch (Exception $e) {
    echo json_encode(['success' => false, 'error' => 'Database error: ' . $e->getMessage()]);
}

$conn->close();
?>
