const cells = document.querySelectorAll(".cell");
const resetBtn = document.querySelector(".reset-btn");
const resultDisplay = document.querySelector(".result");
const turnIndicator = document.querySelector(".turn-indicator");
const winLine = document.querySelector(".win-line");

let currentPlayer = "X";
let gameActive = true;

const winningCombinations = [
  [0,1,2],
  [3,4,5],
  [6,7,8],
  [0,3,6],
  [1,4,7],
  [2,5,8],
  [0,4,8],
  [2,4,6]
];

function updateTurnDisplay() {
  turnIndicator.textContent = `Player ${currentPlayer}'s Turn`;

  if (currentPlayer === "X") {
    turnIndicator.style.color = "#00f5ff";
    turnIndicator.style.textShadow = "0 0 15px #00f5ff";
  } else {
    turnIndicator.style.color = "#ff00aa";
    turnIndicator.style.textShadow = "0 0 15px #ff00aa";
  }
}

updateTurnDisplay();

cells.forEach(cell => {
  cell.addEventListener("click", () => {

    if (!gameActive || cell.textContent !== "") return;

    cell.textContent = currentPlayer;

    if (currentPlayer === "X") {
      cell.classList.add("x-mark");
    } else {
      cell.classList.add("o-mark");
    }

    checkWinner();

    if (gameActive) {
      currentPlayer = currentPlayer === "X" ? "O" : "X";
      updateTurnDisplay();
    }

  });
});

function checkWinner() {

  for (let combo of winningCombinations) {

    const [a, b, c] = combo;

    if (
      cells[a].textContent &&
      cells[a].textContent === cells[b].textContent &&
      cells[a].textContent === cells[c].textContent
    ) {

      showWinLine(combo);

      resultDisplay.textContent = `${cells[a].textContent} Wins!`;

      if (cells[a].textContent === "X") {
        resultDisplay.style.color = "#00f5ff";
        resultDisplay.style.textShadow = "0 0 15px #00f5ff";
      } else {
        resultDisplay.style.color = "#ff00aa";
        resultDisplay.style.textShadow = "0 0 15px #ff00aa";
      }

      gameActive = false;
      return;
    }
  }

  const isDraw = [...cells].every(cell => cell.textContent !== "");

  if (isDraw) {
    resultDisplay.textContent = "It's a Draw!";
    resultDisplay.style.color = "white";
    resultDisplay.style.textShadow = "0 0 10px white";
    gameActive = false;
  }
}

function showWinLine(combo) {

  const cellSize = 120; 
  const gap = 15;
  const lineThickness = 6;

  const boardSize = (cellSize * 3) + (gap * 2);

  winLine.style.width = boardSize + "px";
  winLine.style.height = lineThickness + "px";

  const map = {
    "0,1,2": { top: 60, left: 0, rotate: 0 },
    "3,4,5": { top: 195, left: 0, rotate: 0 },
    "6,7,8": { top: 330, left: 0, rotate: 0 },

    "0,3,6": { top: 0, left: 60, rotate: 90 },
    "1,4,7": { top: 0, left: 195, rotate: 90 },
    "2,5,8": { top: 0, left: 330, rotate: 90 },

    "0,4,8": { top: 0, left: 0, rotate: 45 },
    "2,4,6": { top: 0, left: boardSize, rotate: -45 }
  };

  const key = combo.join(",");
  const position = map[key];

  winLine.style.top = position.top + "px";
  winLine.style.left = position.left + "px";
  winLine.style.transform = `rotate(${position.rotate}deg)`;
}

resetBtn.addEventListener("click", () => {
  cells.forEach(cell => {
    cell.textContent = "";
    cell.classList.remove("x-mark", "o-mark");
  });

  currentPlayer = "X";
  gameActive = true;
  resultDisplay.textContent = "";
  winLine.style.width = "0";
  updateTurnDisplay();
});
