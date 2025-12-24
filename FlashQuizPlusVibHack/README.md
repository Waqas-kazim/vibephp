# ⚡ FlashQuiz+ - Document to Quiz Generator

> A hackathon project that transforms text documents into interactive MCQ quizzes using AI

## 🎯 Project Overview

FlashQuiz+ is a web-based application that allows users to upload text documents and automatically generates multiple-choice quizzes using OpenAI. Built for a vibe-coding hackathon with HTML, CSS, JavaScript, PHP, and MySQL.

### ✨ Features

- 📄 **Upload text files** (.txt) and generate quizzes instantly
- 🤖 **AI-powered** question generation using OpenAI
- 🎨 **Light/Dark mode** toggle for better user experience
- 📊 **Score tracking** with detailed explanations
- 💾 **Database storage** for quizzes and attempts
- 🚀 **Simple & demo-ready** - no frameworks, pure vanilla code

## 📁 Project Structure

```
FlashQuizPlus/
│
├── index.html              # Main single-page application
├── schema.sql              # MySQL database schema
│
├── css/
│   └── style.css          # Styles with light/dark mode
│
├── js/
│   └── app.js             # Frontend logic (file handling, quiz rendering)
│
└── php/
    ├── db_config.php      # Database configuration
    ├── generate_quiz.php  # OpenAI API integration (AI used here)
    └── save_attempt.php   # Save quiz attempts
```

## 🛠️ Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Backend**: PHP 7.4+
- **Database**: MySQL 5.7+
- **AI**: OpenAI API (GPT-3.5-turbo)
- **Server**: Apache/XAMPP recommended

## 📋 Prerequisites

Before running the project, ensure you have:

- PHP 7.4 or higher
- MySQL 5.7 or higher
- Apache web server (or XAMPP/WAMP/MAMP)
- OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

## 🚀 How to Run Locally

### Step 1: Set Up the Database

1. Start your MySQL server
2. Open phpMyAdmin or MySQL command line
3. Import the database schema:
   ```bash
   mysql -u root -p < schema.sql
   ```
   Or manually execute the SQL file in phpMyAdmin

### Step 2: Configure Database Connection

1. Open `php/db_config.php`
2. Update database credentials:
   ```php
   $host = 'localhost';
   $username = 'root';        // Your MySQL username
   $password = '';            // Your MySQL password
   $database = 'flashquiz_db';
   ```

### Step 3: Add OpenAI API Key

1. Open `php/generate_quiz.php`
2. Replace the placeholder with your actual API key:
   ```php
   $OPENAI_API_KEY = 'your-openai-api-key-here';
   ```

### Step 4: Start Web Server

**Option A: Using XAMPP**
1. Copy the `FlashQuizPlus` folder to `C:/xampp/htdocs/`
2. Start Apache in XAMPP Control Panel
3. Visit: `http://localhost/FlashQuizPlus/`

**Option B: Using PHP Built-in Server**
```bash
cd FlashQuizPlus
php -S localhost:8000
```
Visit: `http://localhost:8000/`

### Step 5: Test the Application

1. Open the application in your browser
2. Upload a `.txt` file (text document)
3. Click "Generate Quiz"
4. Answer the questions
5. Submit and view your score with explanations

## 📝 Sample Test File

Create a test file `sample.txt` with this content:

```
The solar system consists of the Sun and the objects that orbit it. 
The eight planets are Mercury, Venus, Earth, Mars, Jupiter, Saturn, 
Uranus, and Neptune. Earth is the third planet from the Sun and the 
only astronomical object known to harbor life. The Sun is a star at 
the center of the solar system and accounts for 99.86% of the mass 
in the entire solar system.
```

## 🔍 Where AI is Used

**File**: `php/generate_quiz.php`

- **Function**: `generateQuizFromAI()`
- **Purpose**: Sends cleaned text to OpenAI API
- **Output**: Receives exactly 5 MCQs in strict JSON format
- **Model**: GPT-3.5-turbo

The AI prompt ensures:
- Exactly 5 questions generated
- Each has 4 options
- One correct answer with explanation
- Returns pure JSON (no markdown)

## 💡 How the Quiz Flow Works

1. **Upload**: User selects a `.txt` file
2. **Clean**: JavaScript reads file and cleans text (removes extra spaces, limits to 1500 chars)
3. **Generate**: PHP sends cleaned text to OpenAI API
4. **Store**: Quiz and questions saved to MySQL
5. **Display**: Questions rendered dynamically with radio buttons
6. **Submit**: User answers are collected
7. **Score**: JavaScript calculates score
8. **Save**: Attempt saved to database
9. **Results**: Show score, correct answers, and explanations

## 🎨 Features Breakdown

### Light/Dark Mode Toggle
- Pure CSS variables
- JavaScript localStorage persistence
- Smooth transitions

### Database Tables

**quizzes**: Stores generated quizzes
- `id`, `source_text`, `created_at`

**questions**: Stores individual questions
- `id`, `quiz_id`, `question_text`, `options`, `correct_index`, `explanation`

**attempts**: Tracks user attempts
- `id`, `quiz_id`, `score`, `total_questions`, `attempted_at`

## 🚧 Future Feature Ideas (Not Implemented)

Comments in code mark where these could be added:

- Quiz history view
- Retry same quiz
- Different difficulty levels
- Export results as PDF
- Leaderboard system
- Support for PDF/DOCX files

## ⚠️ Important Notes

- **AI is called ONCE** per document upload
- No Anki cards or flashcards - **ONLY quizzes**
- No frameworks used (React, Vue, etc.)
- No authentication system
- Built for demo purposes, not production
- OpenAI API key stored in PHP (not secure for production)

## 🐛 Troubleshooting

### Quiz doesn't generate
- Check OpenAI API key is correct
- Check browser console for errors
- Verify PHP error logs

### Database connection fails
- Verify MySQL is running
- Check credentials in `db_config.php`
- Ensure `flashquiz_db` database exists

### CORS errors
- Make sure running through a web server (not file://)
- Check PHP CORS headers in PHP files

## 📜 License

Built for hackathon purposes. Free to use and modify.

## 🎉 Demo Tips

1. Prepare 2-3 sample text files with different topics
2. Show the light/dark mode toggle
3. Demonstrate the quiz flow end-to-end
4. Show the detailed results with explanations
5. Mention the database stores all quizzes and attempts

---

**Built with ❤️ for vibe-coding hackathon**
