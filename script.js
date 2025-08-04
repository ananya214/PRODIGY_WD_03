const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("statusText");
const restartBtn = document.getElementById("restartBtn");
const vsPlayerBtn = document.getElementById("vsPlayer");
const vsAIBtn = document.getElementById("vsAI");
const themeToggle = document.getElementById("themeToggle");
const modeStatus = document.getElementById("modeStatus");

let options = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "🐱";
let running = false;
let vsAI = false;

const winConditions = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

// Start Game
function initializeGame() {
  cells.forEach((cell) => cell.addEventListener("click", cellClicked));
  restartBtn.addEventListener("click", restartGame);
  themeToggle.addEventListener("click", toggleTheme);

  vsPlayerBtn.addEventListener("click", () => {
    vsAI = false;
    updateModeStatus(" Player vs Player mode selected!");
    restartGame();
  });

  vsAIBtn.addEventListener("click", () => {
    vsAI = true;
    updateModeStatus(" Player vs Bot mode selected!");
    restartGame();
  });

  statusText.textContent = `${currentPlayer}’s Turn`;
  running = true;
}

// Mode status animation
function updateModeStatus(message) {
  modeStatus.textContent = message;
  modeStatus.classList.remove("bounce");
  void modeStatus.offsetWidth; // trigger reflow
  modeStatus.classList.add("bounce");
}

// Handle click
function cellClicked() {
  const index = this.getAttribute("data-index");

  if (options[index] !== "" || !running) return;

  updateCell(this, index);
  checkWinner();

  if (vsAI && running && currentPlayer === "🐶") {
    setTimeout(() => {
      aiMove();
    }, 500);
  }
}

// Update UI
function updateCell(cell, index) {
  options[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.classList.add(currentPlayer === "🐱" ? "cat" : "dog", "bounce");
  setTimeout(() => cell.classList.remove("bounce"), 300);
}

// Switch player
function changePlayer() {
  currentPlayer = currentPlayer === "🐱" ? "🐶" : "🐱";
  statusText.textContent = `${currentPlayer}’s Turn`;
}

// Win check
function checkWinner() {
  let roundWon = false;

  for (let i = 0; i < winConditions.length; i++) {
    const [a, b, c] = winConditions[i];
    if (options[a] && options[a] === options[b] && options[a] === options[c]) {
      roundWon = true;
      break;
    }
  }

  if (roundWon) {
    statusText.textContent = `${currentPlayer} Wins! 🎉`;
    running = false;
  } else if (!options.includes("")) {
    statusText.textContent = "It's a Draw! 😺🐶";
    running = false;
  } else {
    changePlayer();
  }
}

// AI Move (random)
function aiMove() {
  let emptyIndices = options
    .map((val, idx) => (val === "" ? idx : null))
    .filter((v) => v !== null);
  if (emptyIndices.length === 0) return;
  const randomIndex =
    emptyIndices[Math.floor(Math.random() * emptyIndices.length)];

  const cell = document.querySelector(`.cell[data-index="${randomIndex}"]`);
  updateCell(cell, randomIndex);
  checkWinner();
}

// Restart Game
function restartGame() {
  currentPlayer = "🐱";
  options = ["", "", "", "", "", "", "", "", ""];
  statusText.textContent = `${currentPlayer}’s Turn`;
  cells.forEach((cell) => {
    cell.textContent = "";
    cell.classList.remove("cat", "dog");
  });
  running = true;
}

// Toggle Light/Dark
function toggleTheme() {
  document.body.classList.toggle("dark-mode");
  themeToggle.textContent = document.body.classList.contains("dark-mode")
    ? "☀️ Light Mode"
    : "🌙 Dark Mode";
}

initializeGame();
