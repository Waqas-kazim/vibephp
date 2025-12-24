<?php
// ==========================================
// GET QUIZ STATISTICS AND HISTORY
// ==========================================

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET');
header('Access-Control-Allow-Headers: Content-Type');

// Database connection
require_once 'db_config.php';

try {
    // Get overall statistics
    $stats = [];
    
    // Total quizzes generated
    $result = $conn->query("SELECT COUNT(*) as total_quizzes FROM quizzes");
    $stats['total_quizzes'] = $result->fetch_assoc()['total_quizzes'];
    
    // Total attempts
    $result = $conn->query("SELECT COUNT(*) as total_attempts FROM attempts");
    $stats['total_attempts'] = $result->fetch_assoc()['total_attempts'];
    
    // Average score
    $result = $conn->query("SELECT AVG(score / total_questions * 100) as avg_score FROM attempts");
    $row = $result->fetch_assoc();
    $stats['avg_score'] = $row['avg_score'] ? round($row['avg_score'], 1) : 0;
    
    // Best score - get the attempt with highest score
    $result = $conn->query("SELECT score as best_score, total_questions as total FROM attempts ORDER BY score DESC LIMIT 1");
    $row = $result->fetch_assoc();
    $stats['best_score'] = $row['best_score'] ?? 0;
    $stats['best_total'] = $row['total'] ?? 5;
    
    // Recent quizzes with attempts
    $recent_query = "
        SELECT 
            q.id,
            q.source_text,
            q.created_at,
            COUNT(DISTINCT qu.id) as question_count,
            COUNT(DISTINCT a.id) as attempt_count,
            MAX(a.score) as best_score,
            MAX(a.total_questions) as total_questions
        FROM quizzes q
        LEFT JOIN questions qu ON q.id = qu.quiz_id
        LEFT JOIN attempts a ON q.id = a.quiz_id
        GROUP BY q.id
        ORDER BY q.created_at DESC
        LIMIT 20
    ";
    
    $result = $conn->query($recent_query);
    $recent_quizzes = [];
    
    while ($row = $result->fetch_assoc()) {
        $recent_quizzes[] = [
            'id' => $row['id'],
            'source_text' => substr($row['source_text'], 0, 100) . (strlen($row['source_text']) > 100 ? '...' : ''),
            'created_at' => $row['created_at'],
            'question_count' => $row['question_count'],
            'attempt_count' => $row['attempt_count'],
            'best_score' => $row['best_score'],
            'total_questions' => $row['total_questions']
        ];
    }
    
    echo json_encode([
        'success' => true,
        'stats' => $stats,
        'recent_quizzes' => $recent_quizzes
    ]);
    
} catch (Exception $e) {
    echo json_encode(['success' => false, 'error' => 'Database error: ' . $e->getMessage()]);
}

$conn->close();
?>
