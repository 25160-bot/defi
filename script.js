// تحدي الحساب - لعبة بسيطة
const GAME_SECONDS = 60;

const timeEl = document.getElementById("time");
const scoreEl = document.getElementById("score");
const bestEl = document.getElementById("best");
const questionEl = document.getElementById("question");
const form = document.getElementById("answer-form");
const answerInput = document.getElementById("answer");
const submitBtn = document.getElementById("submit");
const feedbackEl = document.getElementById("feedback");
const startBtn = document.getElementById("start");

let score = 0;
let timeLeft = GAME_SECONDS;
let correctAnswer = 0;
let timer = null;

// قراءة أفضل نتيجة محفوظة في المتصفح
let best = 0;
try {
  best = Number(localStorage.getItem("defi-best")) || 0;
} catch (e) {}
bestEl.textContent = best;

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// إنشاء سؤال جديد عشوائي
function newQuestion() {
  const ops = ["+", "-", "×"];
  const op = ops[randomInt(0, ops.length - 1)];
  let a = randomInt(1, 20);
  let b = randomInt(1, 20);

  if (op === "-" && b > a) [a, b] = [b, a]; // تجنب النتائج السالبة
  if (op === "×") {
    a = randomInt(2, 12);
    b = randomInt(2, 12);
  }

  correctAnswer = op === "+" ? a + b : op === "-" ? a - b : a * b;
  questionEl.textContent = `${a} ${op} ${b} = ?`;
  answerInput.value = "";
  answerInput.focus();
}

function startGame() {
  score = 0;
  timeLeft = GAME_SECONDS;
  scoreEl.textContent = score;
  timeEl.textContent = timeLeft;
  feedbackEl.textContent = "";
  answerInput.disabled = false;
  submitBtn.disabled = false;
  startBtn.disabled = true;
  newQuestion();

  timer = setInterval(() => {
    timeLeft--;
    timeEl.textContent = timeLeft;
    if (timeLeft <= 0) endGame();
  }, 1000);
}

function endGame() {
  clearInterval(timer);
  answerInput.disabled = true;
  submitBtn.disabled = true;
  startBtn.disabled = false;
  startBtn.textContent = "العب مرة أخرى";
  questionEl.textContent = `انتهى الوقت! نتيجتك: ${score}`;

  if (score > best) {
    best = score;
    bestEl.textContent = best;
    feedbackEl.textContent = "🎉 رقم قياسي جديد!";
    feedbackEl.className = "feedback correct";
    try {
      localStorage.setItem("defi-best", best);
    } catch (e) {}
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (answerInput.value === "") return;

  if (Number(answerInput.value) === correctAnswer) {
    score++;
    scoreEl.textContent = score;
    feedbackEl.textContent = "✅ صحيح!";
    feedbackEl.className = "feedback correct";
  } else {
    feedbackEl.textContent = `❌ خطأ، الجواب: ${correctAnswer}`;
    feedbackEl.className = "feedback wrong";
  }
  newQuestion();
});

startBtn.addEventListener("click", startGame);
