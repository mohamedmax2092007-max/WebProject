const questions = [
    {
        question: "What is the primary purpose of encapsulation in C++?",
        options: ["To hide implementation details and protect data", "To allow multiple inheritance", "To create abstract classes", "To overload operators"],
        correct: 0
    },
    {
        question: "In C++, what is the difference between public and private inheritance?",
        options: ["Public inheritance exposes base class members, private hides them", "Private inheritance allows access to base class, public doesn't", "They are identical in functionality", "Public inheritance is for interfaces, private for implementation"],
        correct: 0
    },
    {
        question: "What does the 'virtual' keyword do when applied to a function in C++?",
        options: ["Makes the function static", "Enables runtime polymorphism through dynamic binding", "Prevents function overriding", "Allows multiple return types"],
        correct: 1
    },
    {
        question: "What is the Diamond Problem in C++ multiple inheritance?",
        options: ["A syntax error when using diamonds in code", "Ambiguity when two base classes have the same member", "Performance issue with diamond-shaped class hierarchies", "Memory leak in virtual inheritance"],
        correct: 1
    },
    {
        question: "Why are virtual destructors important in C++?",
        options: ["They improve performance", "They ensure proper cleanup when deleting derived objects via base pointers", "They prevent memory allocation", "They allow static binding"],
        correct: 1
    },
    {
        question: "What is an abstract class in C++?",
        options: ["A class with no member functions", "A class that cannot be instantiated and serves as a base class", "A class with only static members", "A class that automatically inherits from std::string"],
        correct: 1
    },
    {
        question: "What is the difference between composition and inheritance in C++?",
        options: ["Composition is faster than inheritance", "Composition creates 'has-a' relationships, inheritance creates 'is-a' relationships", "Inheritance allows code reuse, composition doesn't", "They are exactly the same"],
        correct: 1
    },
    {
        question: "What is a pure virtual function in C++?",
        options: ["A function with no parameters", "A virtual function declared with = 0 that must be overridden", "A function that returns void", "A function that cannot be called"],
        correct: 1
    }
];

let currentQuestionIndex = 0;
let score = 0;
let selectedAnswer = null;

const questionElement = document.getElementById('question');
const optionsElement = document.getElementById('options');
const nextBtn = document.getElementById('next-btn');
const scoreContainer = document.getElementById('score-container');
const finalScoreElement = document.getElementById('final-score');

function displayQuestion() {
    const currentQuestion = questions[currentQuestionIndex];
    questionElement.textContent = currentQuestion.question;
    optionsElement.innerHTML = '';

    currentQuestion.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.className = 'option';
        optionElement.textContent = option;
        optionElement.onclick = () => selectAnswer(index);
        optionsElement.appendChild(optionElement);
    });

    selectedAnswer = null;
    nextBtn.disabled = true;
}

function selectAnswer(index) {
    const options = document.querySelectorAll('.option');
    options.forEach((option, i) => {
        option.classList.remove('selected');
        if (i === index) {
            option.classList.add('selected');
        }
    });
    selectedAnswer = index;
    nextBtn.disabled = false;
}

function nextQuestion() {
    if (selectedAnswer !== null) {
        checkAnswer();
    }

    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        displayQuestion();
    } else {
        showScore();
    }
}

function checkAnswer() {
    const currentQuestion = questions[currentQuestionIndex];
    if (selectedAnswer === currentQuestion.correct) {
        score++;
        alert("Correct! You earned 1 point.");
    } else {
        alert(`Wrong! The correct answer is: ${currentQuestion.options[currentQuestion.correct]}`);
    }
}

function showScore() {
    document.getElementById('question-container').style.display = 'none';
    nextBtn.style.display = 'none';
    scoreContainer.style.display = 'block';
    finalScoreElement.textContent = `Your final score is: ${score} out of ${questions.length}`;
}

function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    selectedAnswer = null;
    scoreContainer.style.display = 'none';
    document.getElementById('question-container').style.display = 'block';
    nextBtn.style.display = 'block';
    nextBtn.disabled = true;
    displayQuestion();
}

// Initialize the quiz
displayQuestion();