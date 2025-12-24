# FlashQuiz+ Setup Instructions

## Prerequisites
- XAMPP (Apache + MySQL + PHP)
- OpenAI API Key
- Modern web browser

## Installation Steps

### 1. Database Setup
1. Start XAMPP and ensure Apache and MySQL are running
2. Open phpMyAdmin (http://localhost/phpmyadmin)
3. Import the database schema:
   - Click "Import" tab
   - Choose file: `schema.sql`
   - Click "Go"
4. Verify that `flashquiz_db` database is created with 3 tables:
   - `quizzes`
   - `questions`
   - `attempts`

### 2. Configure OpenAI API Key
1. Get your API key from: https://platform.openai.com/api-keys
2. Open `php/generate_quiz.php`
3. Replace `YOUR_API_KEY_HERE` with your actual API key on line 23

**Alternative (Recommended for Production):**
- Set environment variable: `OPENAI_API_KEY=your_key_here`
- The app will automatically use it

### 3. Database Configuration
1. Open `php/db_config.php`
2. Update if needed (default works for XAMPP):
   ```php
   $host = 'localhost';
   $username = 'root';
   $password = '';  // Add your MySQL password if any
   $database = 'flashquiz_db';
   ```

### 4. Access the Application
1. Place the project folder in: `C:\xampp\htdocs\`
2. Open browser and navigate to:
   ```
   http://localhost/FlashQuizPlus/
   ```

## Features

### Core Functionality
✅ **File Upload**: Supports .txt and .pdf files
✅ **AI Quiz Generation**: Uses OpenAI GPT-3.5 to generate 5 MCQ questions
✅ **Quiz Taking**: Interactive quiz interface with radio buttons
✅ **Instant Grading**: Shows score, correct answers, and explanations
✅ **Statistics Dashboard**: Track all quizzes and attempts
✅ **Quiz History**: View past quizzes and their details
✅ **Theme Toggle**: Light/Dark mode support

### Security Features
✅ Input validation (text length, file types)
✅ SQL injection prevention (prepared statements)
✅ XSS protection (proper data sanitization)
✅ API key security checks
✅ Error handling without exposing sensitive data

## Testing the Application

### Test Case 1: Text File Upload
1. Create a sample .txt file with at least 100 words of content
2. Upload it through the interface
3. Click "Generate Quiz"
4. Answer the 5 questions
5. Submit and view results

### Test Case 2: PDF File Upload
1. Upload a .pdf file
2. Verify text extraction works
3. Generate and complete quiz

### Test Case 3: Statistics
1. Complete multiple quizzes
2. Click on "Statistics" in sidebar
3. Verify quiz history displays correctly
4. Click "View Details" on any quiz
5. Verify all questions and attempts are shown

### Test Case 4: Theme Toggle
1. Click the theme button (🌙/☀️) in sidebar
2. Verify smooth transition between light and dark modes
3. Refresh page - theme should persist

## Common Issues & Solutions

### Issue: Database Connection Failed
**Solution**: 
- Check if MySQL is running in XAMPP
- Verify credentials in `php/db_config.php`
- Ensure `flashquiz_db` database exists

### Issue: Quiz Generation Fails
**Solution**:
- Verify OpenAI API key is correct
- Check API key has credits
- Look at browser console for errors
- Check text is at least 50 characters

### Issue: Questions Not Displaying
**Solution**:
- Open browser DevTools (F12)
- Check Console for JavaScript errors
- Verify the quiz was saved to database
- Check Network tab for API response

### Issue: PDF Not Reading
**Solution**:
- Ensure PDF.js CDN is accessible
- Try a different PDF file
- Check if PDF contains actual text (not scanned images)

## File Structure
```
FlashQuizPlus/
├── index.html              # Main HTML page
├── schema.sql              # Database schema
├── css/
│   └── style.css          # All styles and themes
├── js/
│   └── app.js             # Main application logic
└── php/
    ├── db_config.php      # Database connection
    ├── generate_quiz.php  # AI quiz generation (OpenAI)
    ├── get_quiz_details.php   # Fetch quiz details
    ├── get_stats.php      # Statistics endpoint
    └── save_attempt.php   # Save quiz attempts
```

## API Endpoints

### POST /php/generate_quiz.php
Generates quiz from text using OpenAI
```json
Request: {"text": "content here"}
Response: {"success": true, "quiz": {...}}
```

### POST /php/save_attempt.php
Saves quiz attempt
```json
Request: {"quiz_id": 1, "score": 4, "total_questions": 5}
Response: {"success": true, "attempt_id": 1}
```

### GET /php/get_stats.php
Gets statistics and quiz history
```json
Response: {"success": true, "stats": {...}, "recent_quizzes": [...]}
```

### GET /php/get_quiz_details.php?quiz_id=1
Gets specific quiz with all questions
```json
Response: {"success": true, "quiz": {...}, "attempts": [...]}
```

## Browser Compatibility
- ✅ Chrome/Edge (recommended)
- ✅ Firefox
- ✅ Safari
- ⚠️ IE11 (not supported)

## Credits
Built for vibe-coding hackathon 🚀
Powered by OpenAI GPT-3.5-turbo

## License
Open source - feel free to modify and use!
