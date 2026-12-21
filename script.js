
let currentPlayer = "X";
let gameActive = true;

let gameBoard = ["", "", "", "", "", "", "", "", ""];

const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartButton = document.getElementById("restart");

const scoreX = document.getElementById("scoreX");
const scoreO = document.getElementById("scoreO");
const draws = document.getElementById("draws");

let scores = {
    X: 0,
    O: 0,
    draws: 0
};

const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

function handleCellClick(event) {
    const cell = event.target;
    const index = cell.dataset.index;

    if (gameBoard[index] !== "" || !gameActive) {
        return;
    }

    gameBoard[index] = currentPlayer;
    cell.textContent = currentPlayer;

    if (checkWinner()) {
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";

    statusText.textContent = `Player ${currentPlayer}'s Turn`;
}

function checkWinner() {
    for (let combination of winningCombinations) {
        const [a, b, c] = combination;

        if (
            gameBoard[a] !== "" &&
            gameBoard[a] === gameBoard[b] &&
            gameBoard[b] === gameBoard[c]
        ) {
            gameActive = false;

            const winner = gameBoard[a];

            statusText.textContent = `Player ${winner} Wins!`;

            if (winner === "X") {
                scores.X++;
                scoreX.textContent = scores.X;
            } else {
                scores.O++;
                scoreO.textContent = scores.O;
            }

            combination.forEach(index => {
                cells[index].style.background = "#86efac";
            });

            return true;
        }
    }

    if (!gameBoard.includes("")) {
        gameActive = false;

        statusText.textContent = "It's a Draw!";

        scores.draws++;
        draws.textContent = scores.draws;

        return true;
    }

    return false;
}

function restartGame() {
    currentPlayer = "X";
    gameActive = true;

    gameBoard = ["", "", "", "", "", "", "", "", ""];

    cells.forEach(cell => {
        cell.textContent = "";
        cell.style.background = "white";
    });

    statusText.textContent = "Player X's Turn";
}

cells.forEach(cell => {
    cell.addEventListener("click", handleCellClick);
});

restartButton.addEventListener("click", restartGame);
