
const questions = [
    {
        qns: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Transfer Markup Language",
            "Home Tool Markup Language"
        ],
        ans: "Hyper Text Markup Language"
    },
    {
        qns: "Which HTML tag is used to connect an external JavaScript file?",
        options: ["js", "script", "javascript", "link"],
        ans: "script"
    },
    {
        qns: "Which HTML attribute provides alternative text for an image?",
        options: ["title", "src", "alt", "href"],
        ans: "alt"
    },
    {
        qns: "What is the output of typeof null in JavaScript?",
        options: ["null", "undefined", "object", "boolean"],
        ans: "object"
    },
    {
        qns: "Which keyword declares a block-scoped variable?",
        options: ["var", "let", "define", "dim"],
        ans: "let"
    },
    {
        qns: "What is the output of 2 + '2' in JavaScript?",
        options: ["4", "22", "NaN", "Error"],
        ans: "22"
    },
    {
        qns: "Which method converts a JSON string into a JavaScript object?",
        options: [
            "JSON.stringify()",
            "JSON.parse()",
            "JSON.convert()",
            "JSON.object()"
        ],
        ans: "JSON.parse()"
    },
    {
        qns: "Which operator checks both value and data type?",
        options: ["==", "=", "===", "!="],
        ans: "==="
    },
    {
        qns: "Which HTML element creates a dropdown list?",
        options: ["input", "option", "select", "list"],
        ans: "select"
    },
    {
        qns: "What does addEventListener() do?",
        options: [
            "Creates a new HTML element",
            "Adds an event handler to an element",
            "Changes CSS automatically",
            "Declares a variable"
        ],
        ans: "Adds an event handler to an element"
    }
];

let index = 0;
let correct = 0;
let incorrect = 0;
let time = 10;
let timer;
let answered = false;
let username = prompt("Enter your name:") || "Player";

const questionNumber = document.querySelector(".qs i");
const questionText = document.querySelector(".qs span");
const inputs = document.querySelectorAll(".op input");
const labels = document.querySelectorAll(".op label");
const nextButton = document.querySelector(".next-btn");
const second = document.querySelector(".second");
const correctScore = document.querySelector(".correct");
const incorrectScore = document.querySelector(".incorrect");
const main = document.querySelector("main");
const score = document.querySelector(".score");
const timerBox = document.querySelector(".timer");
const result = document.querySelector(".result");

function getQuestion() {
    clearInterval(timer);

    answered = false;
    time = 10;

    questionNumber.textContent = index + 1;
    questionText.textContent = questions[index].qns;
    second.textContent = time;

    inputs.forEach((input, i) => {
        input.checked = false;
        input.disabled = false;
        input.value = questions[index].options[i];
        labels[i].textContent = questions[index].options[i];
        labels[i].style.color = "";
    });

    nextButton.disabled = false;
    nextButton.textContent =
        index === questions.length - 1 ? "Finish" : "Next";

    startTimer();
}

function startTimer() {
    timer = setInterval(() => {
        time--;
        second.textContent = time;

        if (time <= 0) {
            clearInterval(timer);
            checkAnswer();
            nextQuestion();
        }
    }, 1000);
}

function checkAnswer() {
    if (answered) return;

    answered = true;
    clearInterval(timer);

    const selected = document.querySelector(
        '.op input[name="option"]:checked'
    );

    const correctAnswer = questions[index].ans;

    if (selected && selected.value === correctAnswer) {
        correct++;
    } else {
        incorrect++;
    }

    correctScore.textContent = correct;
    incorrectScore.textContent = incorrect;

    inputs.forEach((input, i) => {
        input.disabled = true;

        if (questions[index].options[i] === correctAnswer) {
            labels[i].style.color = "#00a86b";
        } else if (selected === input) {
            labels[i].style.color = "#ff3155";
        }
    });
}

function nextQuestion() {
    if (!answered) {
        checkAnswer();
    }

    if (index < questions.length - 1) {
        index++;
        getQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    clearInterval(timer);

    main.style.display = "none";
    score.style.display = "none";
    timerBox.style.display = "none";

    result.classList.remove("none");

    result.querySelector("h1").textContent = username;
    result.querySelector(".final-score").textContent = correct;

    const message = result.querySelector(".result-message");

    if (correct >= 8) {
        message.textContent = "Excellent work! 🎉";
    } else if (correct >= 5) {
        message.textContent = "Good job! Keep learning! 🌟";
    } else {
        message.textContent = "Keep practising. You can do better! 💪";
    }
}

function restartQuiz() {
    clearInterval(timer);

    index = 0;
    correct = 0;
    incorrect = 0;

    correctScore.textContent = 0;
    incorrectScore.textContent = 0;

    result.classList.add("none");

    main.style.display = "flex";
    score.style.display = "";
    timerBox.style.display = "";

    getQuestion();
}

nextButton.addEventListener("click", nextQuestion);

document.querySelector(".yes").addEventListener("click", restartQuiz);

document.querySelector(".no").addEventListener("click", () => {
    clearInterval(timer);

    document.body.innerHTML = `
        <h1 style="
            color: #25395e;
            text-align: center;
            font-family: Arial, sans-serif;
        ">Thanks for playing, ${username}!</h1>
    `;

    document.body.style.display = "flex";
    document.body.style.justifyContent = "center";
    document.body.style.alignItems = "center";
    document.body.style.minHeight = "100vh";
});

getQuestion();
