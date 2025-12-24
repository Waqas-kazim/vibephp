<?php
// ==========================================
// DATABASE CONFIGURATION
// Edit these values to match your MySQL setup
// ==========================================

$host = 'localhost';
$username = 'root';
$password = '';  // Your MySQL password
$database = 'flashquiz_db';

// Create connection with error handling
try {
    $conn = new mysqli($host, $username, $password, $database);
    
    // Check connection
    if ($conn->connect_error) {
        throw new Exception('Database connection failed: ' . $conn->connect_error);
    }
    
    // Set charset
    $conn->set_charset('utf8mb4');
    
} catch (Exception $e) {
    // Log error (in production, use proper logging)
    error_log($e->getMessage());
    
    // Return JSON error
    die(json_encode([
        'success' => false,
        'error' => 'Database connection failed. Please check your configuration.'
    ]));
}
?>
