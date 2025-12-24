# Quick Start Testing Guide

## Before Testing - Setup Checklist

### 1. Start XAMPP
- ✅ Apache: Running
- ✅ MySQL: Running

### 2. Import Database
```bash
# Open phpMyAdmin: http://localhost/phpmyadmin
# Import schema.sql file
```

### 3. Configure API Key
Open `php/generate_quiz.php` and set your OpenAI API key on line 23:
```php
$OPENAI_API_KEY = getenv('OPENAI_API_KEY') ?: 'your_actual_api_key_here';
```

---

## Quick Test (5 minutes)

### Test 1: Upload & Generate Quiz
1. Open: `http://localhost/FlashQuizPlus/`
2. Click "Choose a .txt or .pdf file"
3. Upload `sample.txt` (provided in project)
4. Click "Generate Quiz ✨"
5. Wait for AI to generate questions (~10 seconds)

**Expected Result**: 5 multiple choice questions appear

### Test 2: Take Quiz
1. Answer all 5 questions
2. Click "Submit Answers 🎯"

**Expected Result**: 
- Score displayed (e.g., "4/5")
- Each answer marked as correct/incorrect
- Explanations shown for each question

### Test 3: View Statistics
1. Click hamburger menu (☰)
2. Click "Statistics"

**Expected Result**:
- Overview shows: Total Quizzes, Total Attempts, Avg Score, Best Score
- Quiz history shows your completed quiz
- Click "View Details" to see full quiz with all attempts

### Test 4: Theme Toggle
1. Click theme button (🌙) in sidebar
2. Toggle between light and dark mode

**Expected Result**: Smooth theme transition, preference saved

### Test 5: Retry
1. Click "Upload New Document 🔄"
2. Try uploading a different file

**Expected Result**: Form resets, ready for new quiz

---

## Sample Test Data

Create `test.txt` with this content:
```
Photosynthesis is a process used by plants and other organisms to convert light 
energy into chemical energy. This process occurs in chloroplasts, specifically 
in the thylakoid membranes. Plants absorb carbon dioxide from the air and water 
from the soil. Using the energy from sunlight, they convert these into glucose 
and oxygen. The glucose is used for energy and growth, while oxygen is released 
into the atmosphere. This process is essential for life on Earth as it provides 
the oxygen we breathe and forms the base of the food chain.
```

---

## Verify These Features Work

- [ ] File upload (.txt)
- [ ] File upload (.pdf)
- [ ] Text preview shown
- [ ] Character count updates
- [ ] Quiz generation (5 questions)
- [ ] Each question has 4 options
- [ ] Radio buttons work
- [ ] Submit validation (all questions required)
- [ ] Score calculation correct
- [ ] Answer review shows correct/incorrect
- [ ] Explanations displayed
- [ ] Attempts saved to database
- [ ] Statistics page loads
- [ ] Quiz history displays
- [ ] View details modal works
- [ ] Theme toggle works
- [ ] Theme persists on refresh
- [ ] Sidebar navigation works
- [ ] Mobile responsive (test at different widths)

---

## Common Test Issues

### Quiz Generation Fails
- ✅ Check browser console (F12)
- ✅ Verify API key is set
- ✅ Check API key has credits
- ✅ Ensure text is at least 50 characters

### No Questions Appear
- ✅ Check Network tab in DevTools
- ✅ Look for PHP errors
- ✅ Verify database has questions table

### Statistics Empty
- ✅ Complete at least one quiz first
- ✅ Check database has data
- ✅ Look for JavaScript errors in console

---

## Expected Database Structure After Test

### Table: quizzes
```
id | source_text            | created_at
1  | "Photosynthesis is..." | 2025-12-24 10:30:00
```

### Table: questions
```
id | quiz_id | question_text                | options (JSON) | correct_index | explanation
1  | 1       | "What is photosynthesis?"   | [...]          | 0             | "..."
2  | 1       | "Where does it occur?"      | [...]          | 2             | "..."
...
```

### Table: attempts
```
id | quiz_id | score | total_questions | attempted_at
1  | 1       | 4     | 5              | 2025-12-24 10:35:00
```

---

## Performance Expectations

- **File Upload**: < 1 second
- **Quiz Generation**: 5-15 seconds (depends on OpenAI API)
- **Quiz Submission**: < 1 second
- **Statistics Load**: < 1 second
- **Theme Toggle**: Instant
- **Page Load**: < 2 seconds

---

## If Everything Works ✅

You should be able to:
1. Upload documents smoothly
2. Generate AI quizzes instantly
3. Take quizzes with all features working
4. View detailed statistics
5. Switch themes seamlessly
6. Navigate between sections easily

**Application is production-ready!** 🎉
