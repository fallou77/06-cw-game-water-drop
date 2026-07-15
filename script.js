let gameRunning = false;
let dropMaker;
let timer;
let score = 0;
let timeLeft = 30;

const startBtn = document.getElementById("start-btn");
const resetBtn = document.getElementById("reset-btn");
const scoreDisplay = document.getElementById("score");
const timeDisplay = document.getElementById("time");
const gameContainer = document.getElementById("game-container");

const winningMessages = [
  "You did it! You collected enough clean water drops!",
  "Amazing work! You helped bring clean water closer!",
  "Great job! Your water mission was successful!"
];

const losingMessages = [
  "Nice try! Collect 20 drops to win next time.",
  "Almost there! Try again and catch more drops.",
  "Keep going! Every drop counts."
];

startBtn.addEventListener("click", startGame);
resetBtn.addEventListener("click", resetGame);

function startGame() {
  if (gameRunning) return;

  gameRunning = true;
  score = 0;
  timeLeft = 30;

  scoreDisplay.textContent = score;
  timeDisplay.textContent = timeLeft;
  startBtn.textContent = "Game Running...";
  gameContainer.innerHTML = "";

  dropMaker = setInterval(createDrop, 700);

  timer = setInterval(() => {
    timeLeft--;
    timeDisplay.textContent = timeLeft;

    if (timeLeft <= 0) {
      endGame();
    }
  }, 1000);
}

function createDrop() {
  const drop = document.createElement("div");

  const isBadDrop = Math.random() < 0.3;
  drop.className = isBadDrop ? "water-drop bad-drop" : "water-drop";

  const size = Math.random() * 30 + 40;
  drop.style.width = `${size}px`;
  drop.style.height = `${size}px`;

  const gameWidth = gameContainer.offsetWidth;
  const xPosition = Math.random() * (gameWidth - size);
  drop.style.left = `${xPosition}px`;

  drop.style.animationDuration = "4s";

  drop.addEventListener("click", () => {
    if (!gameRunning) return;

    if (isBadDrop) {
      score = Math.max(0, score - 2);
    } else {
      score++;
    }

    scoreDisplay.textContent = score;
    drop.remove();
  });

  gameContainer.appendChild(drop);

  drop.addEventListener("animationend", () => {
    drop.remove();
  });
}

function endGame() {
  gameRunning = false;

  clearInterval(dropMaker);
  clearInterval(timer);

  gameContainer.innerHTML = "";

  const message = document.createElement("div");
  message.className = "game-message";

  if (score >= 20) {
    const randomMessage = winningMessages[Math.floor(Math.random() * winningMessages.length)];
    message.textContent = randomMessage;
    createConfetti();
  } else {
    const randomMessage = losingMessages[Math.floor(Math.random() * losingMessages.length)];
    message.textContent = randomMessage;
  }

  gameContainer.appendChild(message);

  startBtn.textContent = "Play Again";
}

function resetGame() {
  gameRunning = false;

  clearInterval(dropMaker);
  clearInterval(timer);

  score = 0;
  timeLeft = 30;

  scoreDisplay.textContent = score;
  timeDisplay.textContent = timeLeft;
  startBtn.textContent = "Start Game";
  gameContainer.innerHTML = "";
}

function createConfetti() {
  for (let i = 0; i < 40; i++) {
    const confetti = document.createElement("div");
    confetti.className = "confetti";

    confetti.style.left = Math.random() * 100 + "%";
    confetti.style.animationDelay = Math.random() * 1.5 + "s";

    gameContainer.appendChild(confetti);

    setTimeout(() => {
      confetti.remove();
    }, 3000);
  }
}
