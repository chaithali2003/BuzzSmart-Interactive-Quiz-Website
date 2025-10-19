let currentQuestion = 0;
let score = 0;
let timer;
let answered = false; // Track whether the user has answered the question

function startQuiz() {
    alert("The quiz is starting! Get ready to answer."); // Alert message

    // Disable the "BS" button (logo link)
    let logoButton = document.querySelector(".logo");
    logoButton.style.pointerEvents = "none"; // Disable clicking
    logoButton.style.opacity = "0.5"; // Reduce opacity

    shuffleQuestions(); // Shuffle questions before starting
    currentQuestion = 0;
    score = 0;

    document.getElementById("introCard").classList.add("d-none");
    document.getElementById("quizCard").classList.remove("d-none");
    loadQuestion();
}

function shuffleQuestions() {
    for (let i = questions.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [questions[i], questions[j]] = [questions[j], questions[i]];
    }
}

function restartQuiz() {
    shuffleQuestions();
    currentQuestion = 0;
    score = 0;
    document.getElementById("scoreCard").classList.add("d-none");
    document.getElementById("quizCard").classList.remove("d-none");
    loadQuestion();
}

document.getElementById("restartBtn").addEventListener("click", restartQuiz);

function loadQuestion() {
    clearTimeout(timer);
    let questionObj = questions[currentQuestion];

    document.getElementById("question").textContent = questionObj.q;
    let optionsContainer = document.getElementById("options");
    optionsContainer.innerHTML = "";
    answered = false;

    questionObj.options.forEach(option => {
        let button = document.createElement("button");
        button.className = "btn btn-light m-2";
        button.textContent = option;
        button.onclick = function () { checkAnswer(option, button); };
        optionsContainer.appendChild(button);
    });

    let nextBtn = document.getElementById("nextBtn");
    nextBtn.classList.add("d-none");
    nextBtn.setAttribute("disabled", true);

    startTimer();
}

function startTimer() {
    let timeLeft = 15;
    document.getElementById("timer").textContent = timeLeft;

    timer = setInterval(() => {
        timeLeft--; // Decrement first

        if (timeLeft >= 0) {
            document.getElementById("timer").textContent = timeLeft; // Update UI
        }

        if (timeLeft < 0) { // Ensure it stops exactly at 0
            clearInterval(timer);
            alert("Oops! Time's up! Moving to the next question.");
            nextQuestion();
        }
    }, 1000);
}

function checkAnswer(answer, btn) {
    if (answered) return;
    answered = true;

    document.querySelectorAll("#options button").forEach(button => button.disabled = true);

    document.querySelectorAll("#options button").forEach(button => {
        if (button.textContent === questions[currentQuestion].answer) {
            button.classList.add("btn-success");
        }
    });

    if (answer === questions[currentQuestion].answer) {
        btn.classList.remove("btn-light");
        btn.classList.add("btn-success");
        score++; // Increment score when the correct answer is selected
    } else {
        btn.classList.remove("btn-light");
        btn.classList.add("btn-danger");
    }

    let nextBtn = document.getElementById("nextBtn");
    nextBtn.classList.remove("d-none");
    nextBtn.removeAttribute("disabled");
}

function nextQuestion() {
    clearInterval(timer);
    currentQuestion++;
    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showScore();
    }
}

function showScore() {
    clearInterval(timer);
    document.getElementById("quizCard").classList.add("d-none");
    document.getElementById("scoreCard").classList.remove("d-none");

    let logoButton = document.querySelector(".logo");
    logoButton.style.pointerEvents = "auto";
    logoButton.style.opacity = "1";

    let percent = (score / questions.length) * 100;
    let progressCircle = document.querySelector(".circle");
    let scoreText = document.getElementById("scoreText");
    scoreText.textContent = percent.toFixed(0) + "%"; // Display only percentage

    let scoreDetails = document.createElement("p");
    scoreDetails.textContent = `Score: ${score} / ${questions.length}`;
    scoreDetails.style.textAlign = "center";
    scoreDetails.style.fontSize = "18px";
    scoreDetails.style.marginTop = "10px";
    scoreDetails.style.fontWeight = "bold";

    let scoreCard = document.getElementById("scoreCard");
    scoreCard.insertBefore(scoreDetails, document.getElementById("restartBtn"));

    let count = 0;
    let interval = setInterval(() => {
        if (count >= percent) {
            clearInterval(interval);
        } else {
            count++;
            progressCircle.style.setProperty("--progress", count * 3.6 + "deg");
        }
    }, 10);
}
