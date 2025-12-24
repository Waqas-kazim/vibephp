// ==========================================
// FLASHQUIZ+ JAVASCRIPT
// Handles: File upload, text cleaning, quiz rendering, scoring
// ==========================================

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {

// Global state
let currentQuiz = null;
let userAnswers = [];

// DOM Elements
const sidebar = document.getElementById('sidebar');
const sidebarOverlay = document.getElementById('sidebarOverlay');
const menuBtn = document.getElementById('menuBtn');
const sidebarClose = document.getElementById('sidebarClose');
const themeToggle = document.getElementById('themeToggle');
const navHome = document.getElementById('navHome');
const navStats = document.getElementById('navStats');
const fileInput = document.getElementById('fileInput');
const fileName = document.getElementById('fileName');
const filePreview = document.getElementById('filePreview');
const previewText = document.getElementById('previewText');
const charCount = document.getElementById('charCount');
const generateBtn = document.getElementById('generateBtn');
const loadingSpinner = document.getElementById('loadingSpinner');
const uploadSection = document.getElementById('uploadSection');
const quizSection = document.getElementById('quizSection');
const resultsSection = document.getElementById('resultsSection');
const questionsContainer = document.getElementById('questionsContainer');
const quizForm = document.getElementById('quizForm');
const answersReview = document.getElementById('answersReview');
const scoreText = document.getElementById('scoreText');
const scoreMessage = document.getElementById('scoreMessage');
const retryBtn = document.getElementById('retryBtn');
const statsSection = document.getElementById('statsSection');
const quizDetailSection = document.getElementById('quizDetailSection');
const closeDetailBtn = document.getElementById('closeDetailBtn');

// Verify all required elements exist
if (!fileInput || !themeToggle || !menuBtn) {
    console.error('Critical DOM elements not found:');
    console.error('fileInput:', fileInput);
    console.error('themeToggle:', themeToggle);
    console.error('menuBtn:', menuBtn);
    alert('Error: Critical page elements not found. Please refresh the page.');
    return;
}

console.log('FlashQuiz+ initialized successfully');

// ==========================================
// SIDEBAR & NAVIGATION
// ==========================================
menuBtn.addEventListener('click', toggleSidebar);
sidebarClose.addEventListener('click', closeSidebar);
sidebarOverlay.addEventListener('click', closeSidebar);
navHome.addEventListener('click', (e) => {
    e.preventDefault();
    navigateToHome();
    closeSidebar();
});
navStats.addEventListener('click', (e) => {
    e.preventDefault();
    showStats();
    closeSidebar();
});

function toggleSidebar() {
    sidebar.classList.toggle('active');
    sidebarOverlay.classList.toggle('active');
    document.body.style.overflow = sidebar.classList.contains('active') ? 'hidden' : '';
}

function closeSidebar() {
    sidebar.classList.remove('active');
    sidebarOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

function navigateToHome() {
    // Update nav items
    navHome.classList.add('active');
    navStats.classList.remove('active');
    
    // Show upload section, hide others
    uploadSection.classList.remove('hidden');
    statsSection.classList.add('hidden');
    quizDetailSection.classList.add('hidden');
    quizSection.classList.add('hidden');
    resultsSection.classList.add('hidden');
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateNavigation(section) {
    if (section === 'stats') {
        navStats.classList.add('active');
        navHome.classList.remove('active');
    } else {
        navHome.classList.add('active');
        navStats.classList.remove('active');
    }
}

// ==========================================
// THEME TOGGLE - Light/Dark Mode
// ==========================================
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    console.log('Theme toggled from', currentTheme, 'to', newTheme);
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
    const themeIcon = document.querySelector('.theme-icon');
    if (themeIcon) {
        themeIcon.textContent = theme === 'light' ? '🌙' : '☀️';
    } else {
        console.error('Theme icon element not found');
    }
}

themeToggle.addEventListener('click', toggleTheme);

// ==========================================
// FILE UPLOAD & TEXT CLEANING
// ==========================================
fileInput.addEventListener('change', handleFileSelect);

async function handleFileSelect(event) {
    console.log('File input changed');
    const file = event.target.files[0];
    
    if (!file) {
        console.log('No file selected');
        return;
    }
    
    console.log('File selected:', file.name, 'Size:', file.size, 'bytes');
    
    const isPdf = file.name.toLowerCase().endsWith('.pdf');
    const isTxt = file.name.toLowerCase().endsWith('.txt');
    
    if (!isPdf && !isTxt) {
        alert('Please upload a .txt or .pdf file only');
        fileInput.value = '';
        return;
    }
    
    // Update file name display
    fileName.textContent = file.name;
    console.log('File name updated to:', file.name);
    
    if (isPdf) {
        // Handle PDF files
        await handlePdfFile(file);
    } else {
        // Handle text files
        const reader = new FileReader();
        
        reader.onload = function(e) {
            const rawText = e.target.result;
            const cleanedText = cleanText(rawText);
            
            // Show preview
            previewText.textContent = cleanedText;
            charCount.textContent = cleanedText.length;
            filePreview.classList.remove('hidden');
            
            // Enable generate button
            generateBtn.disabled = false;
            
            // Store cleaned text in button dataset for later use
            generateBtn.dataset.cleanedText = cleanedText;
        };
        
        reader.onerror = function() {
            alert('Error reading file. Please try again.');
        };
        
        reader.readAsText(file);
    }
}

// PDF HANDLING with PDF.js
async function handlePdfFile(file) {
    try {
        const arrayBuffer = await file.arrayBuffer();
        
        // Configure PDF.js worker
        pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
        
        // Load the PDF
        const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
        
        let fullText = '';
        
        // Extract text from all pages
        for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
            const page = await pdf.getPage(pageNum);
            const textContent = await page.getTextContent();
            const pageText = textContent.items.map(item => item.str).join(' ');
            fullText += pageText + ' ';
        }
        
        // Clean the extracted text
        const cleanedText = cleanText(fullText);
        
        if (cleanedText.length === 0) {
            alert('No text could be extracted from this PDF. Please try another file.');
            fileInput.value = '';
            return;
        }
        
        // Show preview
        previewText.textContent = cleanedText;
        charCount.textContent = cleanedText.length;
        filePreview.classList.remove('hidden');
        
        // Enable generate button
        generateBtn.disabled = false;
        
        // Store cleaned text in button dataset for later use
        generateBtn.dataset.cleanedText = cleanedText;
        
    } catch (error) {
        console.error('Error reading PDF:', error);
        alert('Error reading PDF file. Please try again.');
        fileInput.value = '';
    }
}

// TEXT CLEANING LOGIC
// Removes extra spaces, limits to 1500 chars
function cleanText(text) {
    // Remove multiple spaces
    let cleaned = text.replace(/\s+/g, ' ');
    
    // Trim whitespace
    cleaned = cleaned.trim();
    
    // Limit to 1500 characters
    if (cleaned.length > 1500) {
        cleaned = cleaned.substring(0, 1500);
    }
    
    return cleaned;
}

// ==========================================
// GENERATE QUIZ - Call Backend API
// ==========================================
generateBtn.addEventListener('click', handleGenerateQuiz);

async function handleGenerateQuiz() {
    const cleanedText = generateBtn.dataset.cleanedText;
    
    if (!cleanedText) {
        alert('No text to process');
        return;
    }
    
    if (cleanedText.length < 50) {
        alert('Text is too short. Please provide at least 50 characters.');
        return;
    }
    
    // Show loading
    generateBtn.disabled = true;
    loadingSpinner.classList.remove('hidden');
    
    try {
        // Call the API
        const data = await generateQuiz(cleanedText);
        
        if (data.success && data.questions) {
            currentQuiz = { 
                quiz_id: data.quiz_id,
                questions: data.questions 
            };
            displayQuiz(currentQuiz);
        } else {
            throw new Error('No questions received');
        }
        
    } catch (error) {
        console.error('Error generating quiz:', error);
        let errorMsg = 'Failed to generate quiz. ';
        
        if (error.message.includes('OpenAI API key')) {
            errorMsg += 'API key not configured. Please check your configuration.';
        } else if (error.message.includes('Server error') || error.message.includes('Server connection')) {
            errorMsg += 'Server connection failed.';
        } else {
            errorMsg += error.message;
        }
        
        alert(errorMsg);
    } finally {
        loadingSpinner.classList.add('hidden');
        generateBtn.disabled = false;
    }
}

// Generate quiz from text - API call
async function generateQuiz(text) {
    try {
        console.log('Sending request to generate quiz...');
        console.log('Text length:', text.length);

        const response = await fetch('php/generate_quiz.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ text: text })
        });

        console.log('Response status:', response.status);

        if (!response.ok) {
            throw new Error(`Server error: ${response.status} ${response.statusText}`);
        }

        const contentType = response.headers.get('content-type');
        if (!contentType || !contentType.includes('application/json')) {
            const text = await response.text();
            console.error('Non-JSON response:', text);
            throw new Error('Server returned invalid response format');
        }

        const data = await response.json();
        console.log('Response data:', data);

        if (!data.success) {
            throw new Error(data.error || 'Failed to generate quiz');
        }

        if (!data.questions || !Array.isArray(data.questions) || data.questions.length === 0) {
            throw new Error('No questions received from server');
        }

        return data;

    } catch (error) {
        console.error('Generate quiz error:', error);
        if (error.message.includes('Failed to fetch')) {
            throw new Error('Server connection failed. Please check if XAMPP is running.');
        }
        throw error;
    }
}

// ==========================================
// QUIZ RENDERING
// ==========================================
function displayQuiz(quiz) {
    // Hide upload section
    uploadSection.classList.add('hidden');
    
    // Clear previous quiz
    questionsContainer.innerHTML = '';
    userAnswers = [];
    
    // Render each question
    quiz.questions.forEach((q, index) => {
        const questionDiv = document.createElement('div');
        questionDiv.className = 'question-item';
        
        const questionNumber = index + 1;
        
        questionDiv.innerHTML = `
            <p class="question-text">
                <strong>${questionNumber}.</strong> ${q.question}
            </p>
            <div class="options">
                ${q.options.map((option, optIndex) => `
                    <label class="option-label">
                        <input type="radio" name="question-${index}" value="${optIndex}" required>
                        <span class="option-text">${option}</span>
                    </label>
                `).join('')}
            </div>
        `;
        
        questionsContainer.appendChild(questionDiv);
    });
    
    // Show quiz section
    quizSection.classList.remove('hidden');
    
    // Scroll to quiz
    quizSection.scrollIntoView({ behavior: 'smooth' });
}

// ==========================================
// QUIZ SUBMISSION & SCORING
// ==========================================
quizForm.addEventListener('submit', handleQuizSubmit);

async function handleQuizSubmit(event) {
    event.preventDefault();
    
    // Collect user answers
    userAnswers = [];
    let allAnswered = true;
    
    currentQuiz.questions.forEach((q, index) => {
        const selected = document.querySelector(`input[name="question-${index}"]:checked`);
        if (selected) {
            userAnswers.push(parseInt(selected.value));
        } else {
            allAnswered = false;
        }
    });
    
    // Validate all questions are answered
    if (!allAnswered) {
        alert('Please answer all questions before submitting.');
        return;
    }
    
    // Calculate score
    let correctCount = 0;
    currentQuiz.questions.forEach((q, index) => {
        if (userAnswers[index] === q.correctIndex) {
            correctCount++;
        }
    });
    
    // Save attempt to database
    await saveAttempt(currentQuiz.quiz_id, correctCount, currentQuiz.questions.length);
    
    // Display results
    displayResults(correctCount);
}

// ==========================================
// RESULTS DISPLAY
// ==========================================
function displayResults(correctCount) {
    const totalQuestions = currentQuiz.questions.length;
    const percentage = (correctCount / totalQuestions) * 100;
    
    // Hide quiz section
    quizSection.classList.add('hidden');
    
    // Update score
    scoreText.textContent = `${correctCount}/${totalQuestions}`;
    
    // Set score message
    if (percentage === 100) {
        scoreMessage.textContent = '🎉 Perfect Score! Amazing!';
    } else if (percentage >= 80) {
        scoreMessage.textContent = '🌟 Excellent Work!';
    } else if (percentage >= 60) {
        scoreMessage.textContent = '👍 Good Job!';
    } else if (percentage >= 40) {
        scoreMessage.textContent = '📚 Keep Learning!';
    } else {
        scoreMessage.textContent = '💪 Practice Makes Perfect!';
    }
    
    // Render answer review
    answersReview.innerHTML = '';
    
    currentQuiz.questions.forEach((q, index) => {
        const userAnswer = userAnswers[index];
        const isCorrect = userAnswer === q.correctIndex;
        
        const reviewDiv = document.createElement('div');
        reviewDiv.className = `answer-review-item ${isCorrect ? 'correct' : 'incorrect'}`;
        
        reviewDiv.innerHTML = `
            <p class="review-question">
                <strong>${index + 1}.</strong> ${q.question}
            </p>
            <span class="review-status ${isCorrect ? 'correct' : 'incorrect'}">
                ${isCorrect ? '✓ Correct' : '✗ Incorrect'}
            </span>
            <p class="review-answer">
                <strong>Your answer:</strong> ${q.options[userAnswer]}
            </p>
            ${!isCorrect ? `
                <p class="review-answer">
                    <strong>Correct answer:</strong> ${q.options[q.correctIndex]}
                </p>
            ` : ''}
            <div class="review-explanation">
                <strong>Explanation:</strong> ${q.explanation}
            </div>
        `;
        
        answersReview.appendChild(reviewDiv);
    });
    
    // Show results section
    resultsSection.classList.remove('hidden');
    resultsSection.scrollIntoView({ behavior: 'smooth' });
}

// ==========================================
// DATABASE - Save Attempt
// ==========================================
async function saveAttempt(quizId, score, totalQuestions) {
    try {
        await fetch('php/save_attempt.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                quiz_id: quizId,
                score: score,
                total_questions: totalQuestions
            })
        });
    } catch (error) {
        console.error('Error saving attempt:', error);
        // Non-critical error, continue showing results
    }
}

// ==========================================
// RETRY - Upload New Document
// ==========================================
retryBtn.addEventListener('click', resetApp);

function resetApp() {
    // Reset state
    currentQuiz = null;
    userAnswers = [];
    
    // Reset file input
    fileInput.value = '';
    fileName.textContent = 'Choose a .txt or .pdf file';
    filePreview.classList.add('hidden');
    generateBtn.disabled = true;
    
    // Hide quiz and results
    quizSection.classList.add('hidden');
    resultsSection.classList.add('hidden');
    
    // Show upload section and update nav
    navigateToHome();
}

// ==========================================
// INITIALIZATION
// ==========================================
initTheme();

// ==========================================
// STATS & HISTORY FUNCTIONALITY
// ==========================================
closeDetailBtn.addEventListener('click', closeQuizDetail);

async function showStats() {
    updateNavigation('stats');
    
    try {
        const response = await fetch('php/get_stats.php');
        const data = await response.json();
        
        if (data.success) {
            // Update overview stats
            document.getElementById('totalQuizzes').textContent = data.stats.total_quizzes;
            document.getElementById('totalAttempts').textContent = data.stats.total_attempts;
            document.getElementById('avgScore').textContent = data.stats.avg_score + '%';
            document.getElementById('bestScore').textContent = `${data.stats.best_score}/${data.stats.best_total}`;
            
            // Render quiz history
            const historyContainer = document.getElementById('quizHistory');
            historyContainer.innerHTML = '';
            
            if (data.recent_quizzes.length === 0) {
                historyContainer.innerHTML = '<p class="no-data">No quizzes generated yet. Upload a document to get started!</p>';
            } else {
                data.recent_quizzes.forEach(quiz => {
                    const quizCard = document.createElement('div');
                    quizCard.className = 'history-item';
                    
                    const date = new Date(quiz.created_at).toLocaleString();
                    const percentage = quiz.best_score && quiz.total_questions 
                        ? Math.round((quiz.best_score / quiz.total_questions) * 100) 
                        : 0;
                    
                    quizCard.innerHTML = `
                        <div class="history-content">
                            <div class="history-text">${quiz.source_text}</div>
                            <div class="history-meta">
                                <span>📅 ${date}</span>
                                <span>❓ ${quiz.question_count} questions</span>
                                <span>🎯 ${quiz.attempt_count} attempts</span>
                                ${quiz.best_score ? `<span>⭐ Best: ${quiz.best_score}/${quiz.total_questions} (${percentage}%)</span>` : ''}
                            </div>
                        </div>
                        <button class="btn-view-quiz" data-quiz-id="${quiz.id}">View Details</button>
                    `;
                    
                    historyContainer.appendChild(quizCard);
                });
                
                // Add event listeners to view buttons
                document.querySelectorAll('.btn-view-quiz').forEach(btn => {
                    btn.addEventListener('click', function() {
                        const quizId = this.dataset.quizId;
                        viewQuizDetails(quizId);
                    });
                });
            }
            
            // Hide other sections and show stats
            uploadSection.classList.add('hidden');
            quizSection.classList.add('hidden');
            resultsSection.classList.add('hidden');
            quizDetailSection.classList.add('hidden');
            statsSection.classList.remove('hidden');
            
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
            alert('Failed to load stats: ' + data.error);
        }
    } catch (error) {
        console.error('Error loading stats:', error);
        alert('Failed to load stats. Check console.');
    }
}

function closeStats() {
    statsSection.classList.add('hidden');
    uploadSection.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function viewQuizDetails(quizId) {
    try {
        const response = await fetch(`php/get_quiz_details.php?quiz_id=${quizId}`);
        const data = await response.json();
        
        if (data.success) {
            const detailContainer = document.getElementById('quizDetailContent');
            detailContainer.innerHTML = '';
            
            // Source text
            const sourceDiv = document.createElement('div');
            sourceDiv.className = 'detail-section';
            sourceDiv.innerHTML = `
                <h3>📄 Source Text</h3>
                <div class="source-text">${data.quiz.source_text}</div>
                <p class="detail-date">Created: ${new Date(data.quiz.created_at).toLocaleString()}</p>
            `;
            detailContainer.appendChild(sourceDiv);
            
            // Attempt history
            if (data.attempts.length > 0) {
                const attemptsDiv = document.createElement('div');
                attemptsDiv.className = 'detail-section';
                attemptsDiv.innerHTML = `<h3>📈 Attempt History</h3>`;
                
                const attemptsList = document.createElement('div');
                attemptsList.className = 'attempts-list';
                
                data.attempts.forEach((attempt, index) => {
                    const percentage = Math.round((attempt.score / attempt.total_questions) * 100);
                    const attemptItem = document.createElement('div');
                    attemptItem.className = 'attempt-item';
                    attemptItem.innerHTML = `
                        <span class="attempt-number">Attempt ${data.attempts.length - index}</span>
                        <span class="attempt-score">${attempt.score}/${attempt.total_questions} (${percentage}%)</span>
                        <span class="attempt-date">${new Date(attempt.attempted_at).toLocaleString()}</span>
             }
                   `;
                    attemptsList.appendChild(attemptItem);
                });
                
                attemptsDiv.appendChild(attemptsList);
                detailContainer.appendChild(attemptsDiv);
            }
             
            // Questions
            const questionsDiv = document.createElement('div');
            questionsDiv.className = 'detail-section';
            questionsDiv.innerHTML = `<h3>❓ Questions & Answers</h3>`;
            
            data.quiz.questions.forEach((q, index) => {
                const questionDiv = document.createElement('div');
                questionDiv.className = 'detail-question';
                questionDiv.innerHTML = `
                    <p class="detail-question-text"><strong>${index + 1}.</strong> ${q.question}</p>
                    <div class="detail-options">
                        ${q.options.map((opt, optIndex) => `
                            <div class="detail-option ${optIndex === q.correctIndex ? 'correct-option' : ''}">
                                ${optIndex === q.correctIndex ? '✓ ' : ''}${opt}
                            </div>
                        `).join('')}
                    </div>
                    <div class="detail-explanation">
                        <strong>Explanation:</strong> ${q.explanation}
                    </div>
                `;
                questionsDiv.appendChild(questionDiv);
            });
            
            detailContainer.appendChild(questionsDiv);
            
            // Show detail section
            statsSection.classList.add('hidden');
            quizDetailSection.classList.remove('hidden');
            window.scrollTo({ top: 0, behavior: 'smooth' });
            
        } else {
            alert('Failed to load quiz details: ' + data.error);
        }
    } catch (error) {
        console.error('Error loading quiz details:', error);
        alert('Failed to load quiz details. Check console.');
    }
}

function closeQuizDetail() {
    quizDetailSection.classList.add('hidden');
    statsSection.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}
// End of DOMContentLoaded
});