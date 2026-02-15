const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const modeSelect = document.getElementById("mode");

let currentPlayer = "X";
let gameActive = true;
let gameState = ["", "", "", "", "", "", "", "", ""];
let gameMode = "pvp";

const winningConditions = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

cells.forEach(cell => {
    cell.addEventListener("click", handleCellClick);
});

function handleCellClick() {
    const index = this.getAttribute("data-index");
    if (gameState[index] !== "" || !gameActive) return;
    if (gameMode === "ai" && currentPlayer === "O") return;
    makeMove(index, currentPlayer);
    if (checkResult()) return;
    if (gameMode === "ai" && gameActive) {
        setTimeout(aiMove, 500); 
    }
}

function makeMove(index, player) {
    gameState[index] = player;
    cells[index].textContent = player;
}

function aiMove() {
    if (!gameActive) return;
    let move = findBestMove("O");
    if (move === -1) {
        move = findBestMove("X");
    }
    if (move === -1) {
        let emptyCells = [];
        gameState.forEach((cell, index) => {
            if (cell === "") emptyCells.push(index);
        });
        move = emptyCells[Math.floor(Math.random() * emptyCells.length)];
    }
    makeMove(move, "O");
    checkResult();
}

function findBestMove(player) {
    for (let condition of winningConditions) {
        const [a, b, c] = condition;
        let values = [gameState[a], gameState[b], gameState[c]];
        if (values.filter(v => v === player).length === 2 &&
            values.includes("")) {
            return condition[values.indexOf("")];
        }
    }
    return -1;
}

function getWinnerName(player) {
    if (player === "X") return "Player 1";
    if (gameMode === "ai") {
        return "AI";
    } else {
        return "Player 2";
    }
}

function checkResult() {
    for (let condition of winningConditions) {
        const [a, b, c] = condition;
        if (
            gameState[a] &&
            gameState[a] === gameState[b] &&
            gameState[a] === gameState[c]
        ) {statusText.textContent = `${getWinnerName(currentPlayer)} Wins! `;
            
            gameActive = false;
            return true;
        }
    }
    if (!gameState.includes("")) {
        statusText.textContent = "Game Draw! ";
        gameActive = false;
        return true;
    }
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    if (currentPlayer === "X") {
        statusText.textContent = "";
    } else {
        statusText.textContent =
            gameMode === "ai" ? "" : "";
    }
    return false;
}

function restartGame() {
    currentPlayer = "X";
    gameActive = true;
    gameState = ["", "", "", "", "", "", "", "", ""];
    statusText.textContent = "";
    cells.forEach(cell => cell.textContent = "");
}

function changeMode() {
    gameMode = modeSelect.value;
    restartGame();
}