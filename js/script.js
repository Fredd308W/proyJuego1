/* ============================
   MENÚ PRINCIPAL
============================ */
function mostrarTotito() {
    document.getElementById("menu").style.display = "none";
    document.getElementById("serpiente").style.display = "none";
    document.getElementById("totito").style.display = "block";
}

function mostrarSerpiente() {
    document.getElementById("menu").style.display = "none";
    document.getElementById("totito").style.display = "none";
    document.getElementById("serpiente").style.display = "block";
}

function volverMenu() {
    document.getElementById("totito").style.display = "none";
    document.getElementById("serpiente").style.display = "none";
    document.getElementById("menu").style.display = "block";
}



/* ============================
   TOTITO
============================ */
const boardElement = document.getElementById("board");
let currentPlayer = "X";
let gameActive = true;
let cells = ["", "", "", "", "", "", "", "", ""];

function renderBoard() {
    if (!boardElement) return;

    boardElement.innerHTML = "";
    cells.forEach((value, index) => {
        const cell = document.createElement("div");
        cell.classList.add("cell");
        cell.textContent = value;
        cell.addEventListener("click", () => playMove(index));
        boardElement.appendChild(cell);
    });
}

function playMove(index) {
    if (cells[index] !== "" || !gameActive) return;

    cells[index] = currentPlayer;
    if (checkWinner()) {
        alert("Jugador " + currentPlayer + " ha ganado!");
        gameActive = false;
        return;
    }

    if (!cells.includes("")) {
        alert("Empate!");
        gameActive = false;
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    renderBoard();
}

function checkWinner() {
    const w = [
        [0,1,2],[3,4,5],[6,7,8],
        [0,3,6],[1,4,7],[2,5,8],
        [0,4,8],[2,4,6]
    ];

    return w.some(comb => 
        cells[comb[0]] &&
        cells[comb[0]] === cells[comb[1]] &&
        cells[comb[1]] === cells[comb[2]]
    );
}

renderBoard();



/* ============================
   JUEGO DE LA SERPIENTE
============================ */
const canvas = document.getElementById("snakeCanvas");
const ctx = canvas ? canvas.getContext("2d") : null;
const startBtn = document.getElementById("startSnake");

let snake, dx, dy, foodX, foodY, gameInterval;

function resetGame() {
    snake = [{ x: 200, y: 200 }];
    dx = 20;
    dy = 0;
    generateFood();
}

function generateFood() {
    foodX = Math.floor(Math.random() * 20) * 20;
    foodY = Math.floor(Math.random() * 20) * 20;
}

function drawSnake() {
    ctx.fillStyle = "lime";
    snake.forEach(part => ctx.fillRect(part.x, part.y, 20, 20));
}

function drawFood() {
    ctx.fillStyle = "red";
    ctx.fillRect(foodX, foodY, 20, 20);
}

function moveSnake() {
    const head = { x: snake[0].x + dx, y: snake[0].y + dy };

    snake.unshift(head);

    if (head.x === foodX && head.y === foodY) {
        generateFood();
    } else {
        snake.pop();
    }
}

function checkCollision() {
    const head = snake[0];

    if (head.x < 0 || head.x >= 400 || head.y < 0 || head.y >= 400)
        return true;

    for (let i = 1; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y)
            return true;
    }

    return false;
}

function gameLoop() {
    if (checkCollision()) {
        alert("Perdiste!");
        clearInterval(gameInterval);
        return;
    }

    ctx.clearRect(0, 0, 400, 400);
    moveSnake();
    drawSnake();
    drawFood();
}

document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp" && dy === 0) { dx = 0; dy = -20; }
    if (e.key === "ArrowDown" && dy === 0) { dx = 0; dy = 20; }
    if (e.key === "ArrowLeft" && dx === 0) { dx = -20; dy = 0; }
    if (e.key === "ArrowRight" && dx === 0) { dx = 20; dy = 0; }
});

if (startBtn) {
    startBtn.addEventListener("click", () => {
        clearInterval(gameInterval);
        resetGame();
        gameInterval = setInterval(gameLoop, 120);
    });
}
