const questions = [
  {
    question: "Which HTML tag is used to link an external JavaScript file?",
    options: ["<js>", "<script>", "<link>", "<javascript>"],
    answer: 1
  },
  {
    question: "Which CSS property controls the space inside an element's border?",
    options: ["margin", "spacing", "padding", "gap"],
    answer: 2
  },
  {
    question: "What does JSON stand for?",
    options: [
      "JavaScript Object Notation",
      "Java Standard Output Network",
      "JavaScript Online Node",
      "Joined Syntax Object Name"
    ],
    answer: 0
  },
  {
    question: "Which array method creates a new array with elements that pass a test?",
    options: ["map()", "forEach()", "reduce()", "filter()"],
    answer: 3
  },
  {
    question: "Which HTTP status code means 'Not Found'?",
    options: ["200", "301", "404", "500"],
    answer: 2
  }
];

const progressText = document.getElementById("progress-text");
const progressFill = document.getElementById("progress-fill");
const quizArea = document.getElementById("quiz-area");
const resultArea = document.getElementById("result-area");
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const scoreText = document.getElementById("score-text");
const restartBtn = document.getElementById("restart-btn");

let currentIndex = 0;
let score = 0;

function loadQuestion() {
  const current = questions[currentIndex];
  progressText.textContent = `${currentIndex + 1} / ${questions.length}`;
  progressFill.style.width = `${((currentIndex + 1) / questions.length) * 100}%`;
  questionEl.textContent = current.question;
  optionsEl.innerHTML = "";
  nextBtn.classList.add("hidden");

  current.options.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = option;
    btn.addEventListener("click", () => selectAnswer(index, btn));
    optionsEl.appendChild(btn);
  });
}

function selectAnswer(selectedIndex, selectedBtn) {
  const correctIndex = questions[currentIndex].answer;
  const allButtons = optionsEl.querySelectorAll(".option-btn");

  allButtons.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === correctIndex) {
      btn.classList.add("correct");
    }
  });

  if (selectedIndex === correctIndex) {
    score++;
  } else {
    selectedBtn.classList.add("wrong");
  }

  nextBtn.textContent =
    currentIndex === questions.length - 1 ? "See Results" : "Next Question →";
  nextBtn.classList.remove("hidden");
}

nextBtn.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex < questions.length) {
    loadQuestion();
  } else {
    quizArea.classList.add("hidden");
    resultArea.classList.remove("hidden");
    scoreText.textContent = `You scored ${score} out of ${questions.length}!`;
  }
});

restartBtn.addEventListener("click", () => {
  currentIndex = 0;
  score = 0;
  resultArea.classList.add("hidden");
  quizArea.classList.remove("hidden");
  loadQuestion();
});

loadQuestion();
