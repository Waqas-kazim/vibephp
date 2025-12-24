-- ==========================================
-- FLASHQUIZ+ DATABASE SCHEMA
-- MySQL Database for storing quizzes, questions, and attempts
-- ==========================================

-- Create database
CREATE DATABASE IF NOT EXISTS flashquiz_db;
USE flashquiz_db;

-- ==========================================
-- TABLE 1: quizzes
-- Stores generated quizzes with source text
-- ==========================================
CREATE TABLE IF NOT EXISTS quizzes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    source_text TEXT NOT NULL,
    created_at DATETIME NOT NULL,
    INDEX idx_created (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ==========================================
-- TABLE 2: questions
-- Stores individual quiz questions
-- Each question belongs to a quiz
-- ==========================================
CREATE TABLE IF NOT EXISTS questions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    quiz_id INT NOT NULL,
    question_text TEXT NOT NULL,
    options JSON NOT NULL,
    correct_index INT NOT NULL,
    explanation TEXT NOT NULL,
    FOREIGN KEY (quiz_id) REFERENCES quizzes(id) ON DELETE CASCADE,
    INDEX idx_quiz (quiz_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ==========================================
-- TABLE 3: attempts
-- Stores user quiz attempts with scores
-- ==========================================
CREATE TABLE IF NOT EXISTS attempts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    quiz_id INT NOT NULL,
    score INT NOT NULL,
    total_questions INT NOT NULL,
    attempted_at DATETIME NOT NULL,
    FOREIGN KEY (quiz_id) REFERENCES quizzes(id) ON DELETE CASCADE,
    INDEX idx_quiz_attempts (quiz_id),
    INDEX idx_attempted (attempted_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ==========================================
-- SAMPLE QUERIES (for future features)
-- ==========================================

-- Get all quizzes with question count
-- SELECT q.id, q.created_at, COUNT(qu.id) as question_count
-- FROM quizzes q
-- LEFT JOIN questions qu ON q.id = qu.quiz_id
-- GROUP BY q.id
-- ORDER BY q.created_at DESC;

-- Get quiz with all questions
-- SELECT qu.* FROM questions qu
-- WHERE qu.quiz_id = ?
-- ORDER BY qu.id;

-- Get attempts for a quiz
-- SELECT * FROM attempts
-- WHERE quiz_id = ?
-- ORDER BY attempted_at DESC;

-- Get average score across all attempts
-- SELECT AVG(score / total_questions * 100) as avg_percentage
-- FROM attempts;
