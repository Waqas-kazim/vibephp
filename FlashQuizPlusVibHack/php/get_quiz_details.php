<?php
// ==========================================
// GET QUIZ DETAILS WITH QUESTIONS
// ==========================================

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET');
header('Access-Control-Allow-Headers: Content-Type');

// Database connection
require_once 'db_config.php';

if (!isset($_GET['quiz_id'])) {
    echo json_encode(['success' => false, 'error' => 'Quiz ID required']);
    exit;
}

$quiz_id = intval($_GET['quiz_id']);

if ($quiz_id <= 0) {
    echo json_encode(['success' => false, 'error' => 'Invalid quiz ID']);
    exit;
}

try {
    // Get quiz details
    $stmt = $conn->prepare("SELECT * FROM quizzes WHERE id = ?");
    $stmt->bind_param("i", $quiz_id);
    $stmt->execute();
    $result = $stmt->get_result();
    $quiz = $result->fetch_assoc();
    $stmt->close();
    
    if (!$quiz) {
        echo json_encode(['success' => false, 'error' => 'Quiz not found']);
        exit;
    }
    
    // Get questions
    $stmt = $conn->prepare("SELECT * FROM questions WHERE quiz_id = ? ORDER BY id");
    $stmt->bind_param("i", $quiz_id);
    $stmt->execute();
    $result = $stmt->get_result();
    
    $questions = [];
    while ($row = $result->fetch_assoc()) {
        $questions[] = [
            'id' => $row['id'],
            'question' => $row['question_text'],
            'options' => json_decode($row['options'], true),
            'correctIndex' => $row['correct_index'],
            'explanation' => $row['explanation']
        ];
    }
    $stmt->close();
    
    // Get attempt history
    $stmt = $conn->prepare("SELECT * FROM attempts WHERE quiz_id = ? ORDER BY attempted_at DESC");
    $stmt->bind_param("i", $quiz_id);
    $stmt->execute();
    $result = $stmt->get_result();
    
    $attempts = [];
    while ($row = $result->fetch_assoc()) {
        $attempts[] = [
            'id' => $row['id'],
            'score' => $row['score'],
            'total_questions' => $row['total_questions'],
            'attempted_at' => $row['attempted_at']
        ];
    }
    $stmt->close();
    
    echo json_encode([
        'success' => true,
        'quiz' => [
            'quiz_id' => $quiz['id'],
            'source_text' => $quiz['source_text'],
            'created_at' => $quiz['created_at'],
            'questions' => $questions
        ],
        'attempts' => $attempts
    ]);
    
} catch (Exception $e) {
    echo json_encode(['success' => false, 'error' => 'Database error: ' . $e->getMessage()]);
}

$conn->close();
?>
