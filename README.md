# ⚡ FlashQuiz+ - AI-Powered Quiz Generator

Transform documents into interactive quizzes using OpenAI. Built for vibe-coding hackathon.

## ✨ Features

- 📄 Upload PDF/TXT/DOCX files and auto-generate quizzes
- 🤖 AI-powered question generation (OpenAI GPT-3.5)
- 🎨 Modern UI with light/dark mode
- 📊 Quiz statistics and history tracking
- 💾 MySQL database for persistent storage

## 🛠️ Tech Stack

**Frontend**: HTML5, CSS3, Vanilla JavaScript  
**Backend**: PHP 7.4+  
**Database**: MySQL 5.7+  
**AI**: OpenAI API (GPT-3.5-turbo)

## 🚀 Quick Start

### 1. Setup Database
```bash
mysql -u root -p < schema.sql
```

### 2. Configure Environment
Create `.env` file in root:
```env
OPENAI_API_KEY=sk-proj-your-api-key-here
OPENAI_MODEL=gpt-3.5-turbo
```

### 3. Update Database Config
Edit `php/db_config.php`:
```php
$host = 'localhost';
$username = 'root';
$password = '';
$database = 'flashquiz_db';
```

### 4. Run Application
**XAMPP**: Copy to `C:/xampp/htdocs/` → Start Apache → Visit `http://localhost/FlashQuizPlusVibHack/`

**PHP Server**: 
```bash
php -S localhost:8000
```

## 📁 Project Structure

```
├── index.html           # Main app
├── schema.sql          # Database schema
├── .env               # API keys (create this)
├── css/style.css      # Styles with theming
├── js/app.js          # Frontend logic
└── php/
    ├── config.php           # Load .env
    ├── db_config.php        # Database connection
    ├── generate_quiz.php    # AI integration ⚡
    ├── save_attempt.php     # Save results
    └── get_stats.php        # Get statistics
```

## 🔍 How It Works

1. Upload document → Extract text
2. Send to OpenAI API → Generate 10 MCQs
3. Store in database
4. Take quiz & view results
5. Track progress in statistics

## ⚠️ Troubleshooting

**Quiz doesn't generate**  
→ Check `.env` has valid OpenAI API key  
→ Check browser console (F12) for errors

**Database connection fails**  
→ Verify MySQL is running  
→ Check credentials in `db_config.php`  
→ Run `schema.sql` to create database

**API Errors**  
→ Verify API key at https://platform.openai.com/api-keys  
→ Check PHP error log at `C:/xampp/apache/logs/error.log`

## 📜 License

MIT - Built for hackathon. Free to use and modify.

---

**Built with ❤️ for vibe-coding hackathon**
