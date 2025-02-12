const board = document.getElementById("board");
const message = document.getElementById("message");
const gameContainer = document.getElementById("gameContainer");
const resultScreen = document.getElementById("resultScreen");
const resultMessage = document.getElementById("resultMessage");
let currentPlayer = "X";
let cells = Array(9).fill(null);

function createBoard() {
    board.innerHTML = "";
    cells.forEach((_, index) => {
        const cell = document.createElement("div");
        cell.classList.add("cell");
        cell.setAttribute("data-index", index);
        cell.addEventListener("click", handleClick, { once: true });
        board.appendChild(cell);
    });
}

function handleClick(event) {
    const index = event.target.getAttribute("data-index");
    cells[index] = currentPlayer;
    event.target.textContent = currentPlayer;
    
    if (checkWinner()) {
        showResult(`Player ${currentPlayer} Wins!`);
        return;
    }
    
    if (cells.every(cell => cell)) {
        showResult("It's a Draw!");
        return;
    }
    
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    message.textContent = `Player ${currentPlayer}'s Turn`;
}

function checkWinner() {
    const winningCombos = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6]
    ];
    return winningCombos.some(combination => {
        const [a, b, c] = combination;
        return cells[a] && cells[a] === cells[b] && cells[a] === cells[c];
    });
}

function showResult(resultText) {
    gameContainer.style.display = "none";
    resultScreen.style.display = "block";
    resultMessage.textContent = resultText;
}

function resetGame() {
    cells = Array(9).fill(null);
    currentPlayer = "X";
    message.textContent = "Player X's Turn";
    createBoard();
}

function startNewGame() {
    resetGame();
    gameContainer.style.display = "block";
    resultScreen.style.display = "none";
}

createBoard();