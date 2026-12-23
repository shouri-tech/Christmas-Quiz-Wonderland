// Quiz Questions
const questions = [
    {
        question: "When is Christmas celebrated?",
        options: ["December 24", "December 25", "December 26", "January 1"],
        answer: 1
    },

    {
        question: "Where was Jesus born?",
        options: ["Jerusalem", "Nazareth", "Bethlehem", "Rome"],
        answer: 2
    },

    {
        question: "What is Santa Claus's traditional outfit colour?",
        options: ["Blue", "Green", "Red", "Yellow"],
        answer: 2
    },

    {
        question: "Which reindeer is famous for having a red nose?",
        options: ["Dasher", "Rudolph", "Comet", "Blitzen"],
        answer: 1
    },

    {
        question: "What do people traditionally put on top of a Christmas tree?",
        options: ["Bell", "Star", "Gift", "Candle"],
        answer: 1
    },

    {
        question: "Which country is credited with starting the Christmas tree tradition?",
        options: ["Germany", "France", "Italy", "Spain"],
        answer: 0
    },

    {
        question: "What is the day before Christmas called?",
        options: ["Christmas Eve", "Boxing Day", "New Year's Eve", "Winter Day"],
        answer: 0
    },

    {
        question: "What are Santa's helpers traditionally called?",
        options: ["Dwarfs", "Elves", "Goblins", "Fairies"],
        answer: 1
    },

    {
        question: "Which plant is traditionally associated with Christmas?",
        options: ["Rose", "Sunflower", "Mistletoe", "Tulip"],
        answer: 2
    },

    {
        question: "What is traditionally left out for Santa?",
        options: ["Pizza", "Cookies and milk", "Ice cream", "Sandwiches"],
        answer: 1
    }
];
// Quiz Variables

let currentQuestion = 0;

let score = 0;

let userAnswers = [];

let selectedAnswer = null;
// Get HTML elements
const welcomeScreen = document.getElementById("welcome-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const questionNumber = document.getElementById("question-number");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const nextBtn = document.getElementById("next-btn");
// ===== CHRISTMAS BACKGROUND MUSIC =====

const music = document.getElementById("background-music");
const musicBtn = document.getElementById("music-btn");

music.volume = 0.4;

// Start music after the first user interaction
async function startMusic() {
    try {
        await music.play();
        updateMusicIcon();
    } catch (error) {
        console.log("Music playback error:", error);
    }
}

function updateMusicIcon() {
    musicBtn.textContent = music.paused ? "🔇" : "🔊";
}

// Music button
musicBtn.addEventListener("click", async () => {
    if (music.paused) {
        await startMusic();
    } else {
        music.pause();
        updateMusicIcon();
    }
});

// Try autoplay
startMusic();

// Update icon whenever playback changes
music.addEventListener("play", updateMusicIcon);
music.addEventListener("pause", updateMusicIcon);

function startQuiz() {

    currentQuestion = 0;
    score = 0;
    userAnswers = [];
    welcomeScreen.style.display = "none";
    resultScreen.style.display = "none";

    quizScreen.style.display = "block";

    showQuestion();
}
// Display the current question
function showQuestion() {

    selectedAnswer = null;

    nextBtn.disabled = true;

    const current = questions[currentQuestion];

    const progressBar = document.getElementById("progress-bar");

    progressBar.style.width =`${((currentQuestion + 1) / questions.length) * 100}%`;

    questionNumber.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    questionText.textContent = current.question;

    optionsContainer.innerHTML = "";

    current.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.textContent = option;

        button.classList.add("option-btn");

        button.addEventListener("click", () => {
            selectAnswer(index, button);
        });

        optionsContainer.appendChild(button);

    });
}
startBtn.addEventListener("click", startQuiz);

// Handle answer selection
function selectAnswer(index, button) {

    selectedAnswer = index;

    const allButtons = optionsContainer.querySelectorAll(".option-btn");

    // Remove previous selection
    allButtons.forEach(btn => {
        btn.classList.remove("selected");
    });

    // Highlight selected answer
    button.classList.add("selected");

    // Enable next button
    nextBtn.disabled = false;
}
// Move to the next question
function nextQuestion() {

    if (selectedAnswer === null) {
        return;
    }

    const correctAnswer = questions[currentQuestion].answer;

    userAnswers.push(selectedAnswer);

    const allButtons = optionsContainer.querySelectorAll(".option-btn");

    // Check the selected answer
    if (selectedAnswer === correctAnswer) {

        score++;

        allButtons[selectedAnswer].classList.add("correct");

    } else {

        allButtons[selectedAnswer].classList.add("incorrect");

    }

    // Disable all answer buttons
    allButtons.forEach(button => {
        button.disabled = true;
    });

    // Disable Next button temporarily
    nextBtn.disabled = true;

    // Automatically move to the next question
    setTimeout(() => {

        currentQuestion++;

        if (currentQuestion < questions.length) {

            nextBtn.textContent = "Next Question";

            showQuestion();

        } else {

            showResult();

        }

    }, 800);

}
nextBtn.addEventListener("click", nextQuestion);
// Display final results
function showResult() {

    quizScreen.style.display = "none";

    resultScreen.style.display = "block";

    document.getElementById("final-score").textContent =
        `Your Score: ${score} / ${questions.length}`;

    const resultMessage = document.getElementById("result-message");

    if (score === questions.length) {

        resultMessage.textContent = "🎅 Perfect Score! You're a Christmas expert!";

    } else if (score >= 7) {

        resultMessage.textContent = "🎄 Excellent work! Merry Christmas!";

    } else if (score >= 5) {

        resultMessage.textContent = "⭐ Good effort! Keep learning!";

    } else {

        resultMessage.textContent = "🎁 Nice try! Give it another shot!";

    }

    // Display answer review
    const reviewContainer = document.getElementById("review-container");

    reviewContainer.innerHTML = "";

    questions.forEach((question, index) => {

        const reviewItem = document.createElement("div");

        reviewItem.classList.add("review-item");

        const isCorrect = userAnswers[index] === question.answer;

        reviewItem.innerHTML = `
            <h3>Question ${index + 1}: ${question.question}</h3>

            <p class="${isCorrect ? 'correct-text' : 'incorrect-text'}">
                Your answer: ${question.options[userAnswers[index]]}
            </p>

            <p class="correct-text">
                Correct answer: ${question.options[question.answer]}
            </p>
        `;

        reviewContainer.appendChild(reviewItem);

    });

}
// Restart the quiz
function restartQuiz() {

    currentQuestion = 0;

    score = 0;

    selectedAnswer = null;

    resultScreen.style.display = "none";

    welcomeScreen.style.display = "block";
}
const restartBtn = document.getElementById("restart-btn");

restartBtn.addEventListener("click", restartQuiz);
nextBtn.addEventListener("click", nextQuestion);

