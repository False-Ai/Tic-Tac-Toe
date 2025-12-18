// ================= GAMEBOARD MODULE =================
const Gameboard = (() => {
    let board = Array(9).fill("");

    const getBoard = () => board;

    const setCell = (index, symbol) => {
        if (board[index] === "") {
            board[index] = symbol;
            return true;
        }
        return false;
    };

    const resetBoard = () => {
        board = Array(9).fill("");
    };

    return { getBoard, setCell, resetBoard };
})();


// ================= PLAYER FACTORY =================
const Player = (name, symbol) => {
    let score = 0;

    const getName = () => name;
    const getSymbol = () => symbol;
    const getScore = () => score;
    const addScore = () => score++;

    return { getName, getSymbol, getScore, addScore };
};


// ================= GAME CONTROLLER =================
const GameController = (() => {
    let a="";
    let b="";
    while(!(a!==b && a!=="" && b!=="")){
        a=prompt("Enter a symbol");
        b=prompt("Enter a symbol");
        
        if (a === b) {
            alert("Symbols must be different!");
        }
        if (!a || !b) {
            alert("Symbols cannot be empty!");
        }
    }
    const player1 = Player("Kev", a);
    const player2 = Player("Anu", b);

    let currentPlayer = player1;
    let gameOver = false;

    const winPatterns = [
        [0,1,2], [3,4,5], [6,7,8], // rows
        [0,3,6], [1,4,7], [2,5,8], // columns
        [0,4,8], [2,4,6]           // diagonals
    ];

    const switchPlayer = () => {
        currentPlayer = currentPlayer === player1 ? player2 : player1;
    };

    const checkWinner = () => {
        const board = Gameboard.getBoard();

        return winPatterns.some(pattern =>
            pattern.every(index => board[index] === currentPlayer.getSymbol())
        );
    };

    const checkDraw = () => {
        return Gameboard.getBoard().every(cell => cell !== "");
    };

    const playTurn = (index) => {
        if (gameOver) return;

        if (!Gameboard.setCell(index, currentPlayer.getSymbol())) return;

        DisplayController.render();

        if (checkWinner()) {
            currentPlayer.addScore();
            DisplayController.updateScores(player1, player2);
            gameOver = true;

            setTimeout(() => {
                alert(`${currentPlayer.getName()} wins!`);
                resetGame();
            }, 100);
            return;
        }

        if (checkDraw()) {
            gameOver = true;
            setTimeout(() => {
                alert("Draw!");
                resetGame();
            }, 100);
            return;
        }

        switchPlayer();
    };

    const resetGame = () => {
        Gameboard.resetBoard();
        gameOver = false;
        currentPlayer = player1;
        DisplayController.render();
    };

    return { playTurn, resetGame };
})();


// ================= DISPLAY CONTROLLER =================
const DisplayController = (() => {
    const gameSpace = document.querySelector(".gameSpace");
    const p1Score = document.querySelector(".P1score");
    const p2Score = document.querySelector(".P2score");

    const render = () => {
        gameSpace.innerHTML = "";
        gameSpace.style.display = "grid";
        gameSpace.style.gridTemplateColumns = "repeat(3, 1fr)";
        gameSpace.style.gridTemplateRows = "repeat(3, 1fr)";
        gameSpace.style.gap = "5px";

        Gameboard.getBoard().forEach((cell, index) => {
            const cellDiv = document.createElement("div");
            cellDiv.textContent = cell;
            cellDiv.classList.add("cell");

            cellDiv.style.border = "2px solid black";
            cellDiv.style.display = "flex";
            cellDiv.style.alignItems = "center";
            cellDiv.style.justifyContent = "center";
            cellDiv.style.fontSize = "2rem";
            cellDiv.style.cursor = "pointer";
            cellDiv.style.height = "100px";

            cellDiv.addEventListener("click", () => {
                GameController.playTurn(index);
            });

            gameSpace.appendChild(cellDiv);
        });
    };

    const updateScores = (p1, p2) => {
        p1Score.textContent = p1.getScore();
        p2Score.textContent = p2.getScore();
    };

    render();

    return { render, updateScores };
})();
