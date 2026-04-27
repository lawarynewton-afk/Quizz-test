// ================= ELEMENTS =================
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const timerElement = document.getElementById("timer");

const categoryBox = document.getElementById("category-box");
const quizBox = document.getElementById("quiz");
const resultBox = document.getElementById("result");
const scoreText = document.getElementById("score");

// ================= STATE =================
let questions = [];
let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 15;
let timer = null;

// ================= SHUFFLE FUNCTION =================
function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

// ================= START QUIZ =================
function startQuiz(category) {
  questions = shuffle([...allQuestions[category]]);
  currentQuestionIndex = 0;
  score = 0;

  categoryBox.classList.add("hide");
  quizBox.classList.remove("hide");
  resultBox.classList.add("hide");

  showQuestion();
}

// ================= SHOW QUESTION =================
function showQuestion() {
  resetState();
  startTimer();

  const current = questions[currentQuestionIndex];
  questionElement.innerText = `${currentQuestionIndex + 1}. ${current.q}`;

  const shuffledAnswers = shuffle([...current.a]);

  shuffledAnswers.forEach(answer => {
    const btn = document.createElement("button");
    btn.innerText = answer.text;
    btn.classList.add("btn");

    btn.addEventListener("click", () => selectAnswer(answer.c, btn));

    answerButtons.appendChild(btn);
  });
}

// ================= RESET =================
function resetState() {
  clearInterval(timer);
  timeLeft = 15;
  timerElement.innerText = `Time: ${timeLeft}`;
  nextButton.style.display = "none";
  answerButtons.innerHTML = "";
}

// ================= TIMER =================
function startTimer() {
  timer = setInterval(() => {
    timeLeft--;
    timerElement.innerText = `Time: ${timeLeft}`;

    if (timeLeft <= 0) {
      clearInterval(timer);
      autoRevealAnswer();
    }
  }, 1000);
}

// ================= SELECT ANSWER =================
function selectAnswer(correct, button) {
  clearInterval(timer);

  const allBtns = answerButtons.children;

  if (correct) {
    button.classList.add("correct");
    score++;
  } else {
    button.classList.add("wrong");
  }

  // Show correct answer
  Array.from(allBtns).forEach(btn => {
    const q = questions[currentQuestionIndex];
    const ans = q.a.find(a => a.text === btn.innerText);
    if (ans && ans.c) {
      btn.classList.add("correct");
    }
    btn.disabled = true;
  });

  nextButton.style.display = "block";
}

// ================= AUTO REVEAL =================
function autoRevealAnswer() {
  const allBtns = answerButtons.children;

  Array.from(allBtns).forEach(btn => {
    const q = questions[currentQuestionIndex];
    const ans = q.a.find(a => a.text === btn.innerText);

    if (ans && ans.c) {
      btn.classList.add("correct");
    }
    btn.disabled = true;
  });

  nextButton.style.display = "block";
}

// ================= NEXT =================
nextButton.addEventListener("click", () => {
  currentQuestionIndex++;

  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
});

// ================= RESULT =================
function showResult() {
  quizBox.classList.add("hide");
  resultBox.classList.remove("hide");

  scoreText.innerText = `${score} / ${questions.length}`;
}

// ================= OPTIONAL: KEYBOARD SUPPORT =================
document.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && nextButton.style.display === "block") {
    nextButton.click();
  }
});