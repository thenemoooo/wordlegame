const boardEl = document.querySelector(".board");
const keyboardEl = document.querySelector(".keyboard");

const keys = [
  ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
  ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
  ["Backspace", "Z", "X", "C", "V", "B", "N", "M", "Enter"],
];

const board = [
  ["", "", "", "", ""],
  ["", "", "", "", ""],
  ["", "", "", "", ""],
  ["", "", "", "", ""],
  ["", "", "", "", ""],
  ["", "", "", "", ""],
];

const targetWord = "APPLE";

const message = document.getElementById("message");

function showMessage(text){
    message.textContent = text;
    message.style.display = "block";
}

const usedKeys = new Set();

let gameOver = false;

let currentRow = 0,
  currentColumn = 0;

const renderBoard = () => {
  boardEl.innerHTML = "";

  for (let i = 0; i < board.length; i++) {
    const row = document.createElement("div");
    row.classList.add("row");

    for (let j = 0; j < board[0].length; j++) {
      const cell = document.createElement("div");
      cell.classList.add("cell");
      cell.textContent = board[i][j];

      if (i < currentRow) {
        if (targetWord[j] === board[i][j]) {
          cell.classList.add("correct");
        } else if (targetWord.includes(board[i][j])) {
          cell.classList.add("present");
        } else {
          cell.classList.add("absent");
        }
      }

      row.appendChild(cell);
    }

    boardEl.appendChild(row);
  }
};

const buildKeyboard = () => {
  for (let i = 0; i < keys.length; i++) {
    const row = document.createElement("div");
    row.classList.add("keyboard-row");

    for (let j = 0; j < keys[i].length; j++) {
      const key = document.createElement("div");
      key.classList.add("key");
      key.textContent = keys[i][j];

      key.addEventListener("click", () => {
        handleClick(keys[i][j]);
      });

      row.appendChild(key);
    }

    keyboardEl.appendChild(row);
  }
};

const handleClick = (key) => {
  if (key === "Backspace") {
    
    board[currentRow][currentColumn - 1] = "";
    currentColumn--;

    renderBoard();
  } else if (key === "Enter") {

  if (currentColumn !== 5) return;

  for (let i = 0; i < 5; i++) {
    usedKeys.add(board[currentRow][i]);
  }

  const guess = board[currentRow].join("");

  if (guess === targetWord) {
    gameOver = true;
    renderBoard();

    showMessage(" Win!");

    setTimeout(() => {
        location.reload();
    },2000);

    return;
}

  currentRow++;
  currentColumn = 0;

  renderBoard();

  if (currentRow === 6) {
    gameOver = true;

    showMessage(" Lost! Correct answer: " + targetWord);

    setTimeout(() => {
        location.reload();
    },5000);

    return;
}

  document.querySelectorAll(".key").forEach((key) => {
  if (usedKeys.has(key.textContent)) {
    key.classList.add("used");
  }
});
} else {
    if (currentColumn > 4) return;

    board[currentRow][currentColumn] = key;
    currentColumn++;

    renderBoard();
  }
  
};

renderBoard();
buildKeyboard();
 