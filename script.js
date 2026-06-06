let cells = document.querySelectorAll(".cell");

let currentPlayer = "X";

let board = ["", "", "", "", "", "", "", "", ""];

let computerEnabled = false;

let humanPlayer = "X";
let computerPlayer = "O";
document.getElementById("playFirst").addEventListener("click", () => {

    if (board.some(cell => cell !== "")) {
        alert("Finish the current game first!");
        return;
    }

    computerEnabled = true;

    humanPlayer = "X";
    computerPlayer = "O";

    currentPlayer = "X";
});

document.getElementById("playSecond").addEventListener("click", () => {

    if (board.some(cell => cell !== "")) {
        alert("Finish the current game first!");
        return;
    }

    computerEnabled = true;

    humanPlayer = "O";
    computerPlayer = "X";

    currentPlayer = "X";

    computerMove();
});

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
function evaluateBoard() {

    for (let combo of winningCombinations) {

        let [a, b, c] = combo;

        if (
            board[a] &&
            board[a] === board[b] &&
            board[b] === board[c]
        ) {

            if (board[a] === computerPlayer) {
                return 10;
            }

            if (board[a] === humanPlayer) {
                return -10;
            }
        }
    }

    if (!board.includes("")) {
        return 0;
    }

    return null;
}
function minimax(board, depth, isMaximizing) {

    let result = evaluateBoard();

    if (result !== null) {
        return result;
    }

    if (isMaximizing) {

        let bestScore = -Infinity;

        for (let i = 0; i < 9; i++) {

            if (board[i] === "") {

                board[i] = computerPlayer;

                let score = minimax(board, depth + 1, false);

                board[i] = "";

                bestScore = Math.max(score, bestScore);
            }
        }

        return bestScore;
    }

    else {

        let bestScore = Infinity;

        for (let i = 0; i < 9; i++) {

            if (board[i] === "") {

                board[i] = humanPlayer;

                let score = minimax(board, depth + 1, true);

                board[i] = "";

                bestScore = Math.min(score, bestScore);
            }
        }

        return bestScore;
    }
}
function computerMove() {

    let bestScore = -Infinity;
    let move = -1;

    for (let i = 0; i < 9; i++) {

        if (board[i] === "") {

            board[i] = computerPlayer;

            let score = minimax(board, 0, false);

            board[i] = "";

            if (score > bestScore) {

                bestScore = score;
                move = i;
            }
        }
    }

    board[move] = computerPlayer;

    cells[move].innerText = computerPlayer;
    cells[move].classList.add("pop");

    setTimeout(() => {
        cells[move].classList.remove("pop");
    }, 200);

    cells[move].style.fontSize = "100px";
    cells[move].style.display = "flex";
    cells[move].style.justifyContent = "center";
    cells[move].style.alignItems = "center";

    checkWinner();

    currentPlayer = humanPlayer;
}
cells.forEach((cell, index) => {

    cell.addEventListener("click", () => {
        if (computerEnabled && currentPlayer !== humanPlayer) {
            return;
        }
        if (board[index] !== "") {
            return;
        }

        board[index] = currentPlayer;

        cell.innerText = currentPlayer;
        cell.classList.add("pop");

        setTimeout(() => {
            cell.classList.remove("pop");
        }, 200);

        cell.style.fontSize = "100px";
        cell.style.display = "flex";
        cell.style.justifyContent = "center";
        cell.style.alignItems = "center";

        checkWinner();

        if (computerEnabled) {
            currentPlayer = computerPlayer;

            setTimeout(() => {

                if (currentPlayer === computerPlayer) {
                    computerMove();
                }

            }, 500);
        }
        else {
            currentPlayer = currentPlayer === "X" ? "O" : "X";
        }

    });

});

function checkWinner() {

    for (let combo of winningCombinations) {

        let [a, b, c] = combo;

        if (
            board[a] &&
            board[a] === board[b] &&
            board[b] === board[c]
        ) {

            alert(board[a] + " wins!");
            resetGame();

            return;
        }
    }

    if (!board.includes("")) {
        alert("Draw!");
        resetGame();
    }
}
function resetGame() {

    board = ["", "", "", "", "", "", "", "", ""];

    currentPlayer = "X";

    cells.forEach(cell => {
        cell.innerText = "";
    });

}