<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>MCQ Quiz</title>
    <link rel="stylesheet" href="R.css">
</head>
<body>
    <header>
        <div class="first-section">
            <h1>MCQ Quiz</h1>
            <p>Test your knowledge with our multiple-choice questions!</p>
        </div>
    </header>
    <main>
        <div class="quiz-container">
            <div id="question-container">
                <h2 id="question">Question</h2>
                <div id="options"></div>
            </div>
            <button id="next-btn" onclick="nextQuestion()">Next</button>
            <div id="score-container" style="display: none;">
                <h2>Quiz Complete!</h2>
                <p id="final-score"></p>
                <button onclick="restartQuiz()">Restart Quiz</button>
            </div>
        </div>
    </main>
    <script src="R.js"></script>
</body>
</html>