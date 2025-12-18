const Gameboard=(()=>{
    let board=Array(9).fill("");
    const getBoard=()=> board;
    const setCell=(index,symbol)=>{
        if(board[index]===""){
            board[index]=symbol;
            return true;
        }
        return false;
    }
    const resetBoard=()=>
        board=Array(9).fill("");

    return{getBoard,setCell,resetBoard};
})();

const Player=(name,symbol)=>{
    let score=0;
    const getName=()=>name;
    const setName=(newName)=>name=newName;
    const getSymbol = () => symbol;
    const getScore = () => score;
    const addScore = () => score++;

    return {getName,setName,getSymbol,getScore,addScore};
};

const warning = document.querySelector(".name-warning");

const GameController=(()=>{
    const input1=document.querySelector("#name1");
    const input2=document.querySelector("#name2");
    
    const player1 = Player("Player 1", "X");
    const player2 = Player("Player 2", "O");

    const validateNames = () => {
        const name1 = input1.value.trim();
        const name2 = input2.value.trim();

        if (name1 && name2 && name1 === name2) {
            warning.textContent = "Player names must be different!";
            warning.style.color = "red";
            return false;
        }

        warning.textContent = "";
        return true;
    };

    const areNamesValid = () => {
        const name1 = input1.value.trim();
        const name2 = input2.value.trim();

        return name1 !== "" && name2 !== "" && name1 !== name2;
    };


    input1.addEventListener("input", () => {
        player1.setName(input1.value);
        validateNames();
    });

    input2.addEventListener("input", () => {
        player2.setName(input2.value);
        validateNames();
    });


    let currentPlayer=player1;
    let gameOver=false;

    const winPatterns=[
        [0,1,2], [3,4,5], [6,7,8], // rows
        [0,3,6], [1,4,7], [2,5,8], // columns
        [0,4,8], [2,4,6]
    ];

    const switchPlayer=()=>{
        currentPlayer=currentPlayer===player1?player2:player1;
    };

    const checkWinner=()=>{
        const board=Gameboard.getBoard();

        return winPatterns.some(pattern=>
            pattern.every(index=>board[index]===currentPlayer.getSymbol())
        );
    };    

    const checkDraw=()=>{
        return Gameboard.getBoard().every(cell=>cell!=="");
    };

    const playTurn=(index)=>{
        if (!areNamesValid()) {
        warning.textContent = "Enter two different player names to start!";
        warning.style.color = "red";
        return;
    }
        if (gameOver)
            return;
        if(!Gameboard.setCell(index,currentPlayer.getSymbol())) return;

        DisplayController.render();

        if (checkWinner()){
            currentPlayer.addScore();
            alert(`${currentPlayer.getName()} has won`)
            DisplayController.updateScores(player1,player2);
            gameOver=true;

            resetGame();
            return;
        }

        if (checkDraw()){
            gameOver=true;
            resetGame();
            return;
        }

        switchPlayer();
    };

    const resetGame=()=>{
        Gameboard.resetBoard();
        gameOver=false;
        switchPlayer();
        DisplayController.render();
    };

    return {
    playTurn,
    resetGame,
    getPlayers: () => [player1, player2]
};

})();

const DisplayController=(()=>{
    const gameSpace =document.querySelector(".gameSpace");
    const p1Score = document.querySelector(".P1score");
    const p2Score = document.querySelector(".P2score");

    const render=()=>{
        gameSpace.innerHTML="";
        gameSpace.style.display="grid";
        gameSpace.style.gridTemplateColumns = "repeat(3, 1fr)";
        gameSpace.style.gridTemplateRows = "repeat(3, 1fr)";
        gameSpace.style.gap = "5px";

        Gameboard.getBoard().forEach((cell,index) => {
            const cellDiv=document.createElement("div");
            cellDiv.textContent=cell;
            cellDiv.classList.add("cell");

            cellDiv.addEventListener("click",()=>{
                GameController.playTurn(index);
            });

            gameSpace.appendChild(cellDiv);
        });
    }

    const [p1, p2] = GameController.getPlayers();

    const updateScores=(p1,p2)=>{
        p1Score.textContent=p1.getScore();
        p2Score.textContent=p2.getScore();
    };

    render();
    updateScores(p1, p2);


    return {render,updateScores};
})();