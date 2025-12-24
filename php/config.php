
<?php
// ==========================================
// LOAD ENVIRONMENT VARIABLES
// ==========================================

function loadEnv($path) {
    if (!file_exists($path)) {
        return false;
    }

    $lines = file($path, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    foreach ($lines as $line) {
        // Skip comments
        if (strpos(trim($line), '#') === 0) {
            continue;
        }

        // Parse key=value
        if (strpos($line, '=') !== false) {
            list($key, $value) = explode('=', $line, 2);
            $key = trim($key);
            $value = trim($value);

            // Remove quotes if present
            $value = trim($value, '"\'');

            // Set as environment variable
            putenv("$key=$value");
            $_ENV[$key] = $value;
            $_SERVER[$key] = $value;
        }
    }
    return true;
}

// Load .env from root directory
$envPath = dirname(__DIR__) . '/.env';
loadEnv($envPath);

// ==========================================
// API CONFIGURATION
// ==========================================

define('OPENAI_API_KEY', getenv('OPENAI_API_KEY') ?: '');
define('OPENAI_API_URL', 'https://api.openai.com/v1/chat/completions');
define('OPENAI_MODEL', getenv('OPENAI_MODEL') ?: 'gpt-3.5-turbo');
define('MAX_TOKENS', 4096);

// ==========================================
// FILE UPLOAD SETTINGS
// ==========================================

define('MAX_FILE_SIZE', 10 * 1024 * 1024);  // 10MB
define('ALLOWED_EXTENSIONS', ['pdf', 'docx', 'txt']);
define('UPLOAD_DIR', dirname(__DIR__) . '/uploads/');

// Create uploads directory if it doesn't exist
if (!file_exists(UPLOAD_DIR)) {
    mkdir(UPLOAD_DIR, 0777, true);
}

// ==========================================
// ERROR REPORTING
// ==========================================

error_reporting(E_ALL);
ini_set('display_errors', 0);
ini_set('log_errors', 1);
ini_set('error_log', dirname(__DIR__) . '/error.log');
?>