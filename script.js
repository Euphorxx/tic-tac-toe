function GameBoard() {
    const board = {
        a: ['','',''],
        b: ['','',''],
        c: ['','','']
    };
                
    const getBoard = () => board;

    const placeMarker = (cell, marker) => {
        const board = getBoard();
        const arr = cell.split('');
        [row, col] = arr;
        if (board[row][col] === '') {
            return board[row][col] = marker;
        } else return;
    };

    const printBoard = () => {
        const boardWithValues = [board.a,board.b,board.c].map((row) => [...row]);
        console.log(boardWithValues);
    }

    return { getBoard, placeMarker, printBoard }
}

function GameController() {
    const board = GameBoard();

    const getPlayers = () => {
        const playerNames = [playerOneInput.value, playerTwoInput.value]
        playerOne = playerNames[0];
        playerTwo = playerNames[1];
        if (playerOne === '' || !playerOne) {
            playerOne = 'Player One'; 
        } else playerOne.trim();
        if (playerTwo === '' || !playerTwo) {
            playerTwo = 'Player Two'; 
        } else playerTwo.trim();

        const players = [
            {
                name: playerOne,
                marker: 'X'
            },
            {
                name: playerTwo,
                marker: 'O'
            }
        ];

        return players;
    }
    const players = getPlayers();

    let activePlayer = players[0];

    const getActivePlayer = () => activePlayer;

    const switchPlayerTurn = () => {
        activePlayer = activePlayer === players[0] ? players[1] : players[0];
    }

    let draw = false;
    let win = false;

    const checkWinner = () => {

        [a0,a1,a2] = board.getBoard().a;
        [b0,b1,b2] = board.getBoard().b;
        [c0,c1,c2] = board.getBoard().c;

        const checkRowA = board.getBoard().a.every(val => val === a0 && val !== '');
        const checkRowB = board.getBoard().b.every(val => val === b0 && val !== '');
        const checkRowC = board.getBoard().c.every(val => val === c0 && val !== '');
        const checkDiagonalA = (a0 === b1 && b1 === c2 && a0 !== '');
        const checkDiagonalC = (c0 === b1 && b1 === a2 && c0 !== '');
        const checkColOne = (a0 == b0 && b0 == c0 && c0 !== '');
        const checkColTwo = (a1 == b1 && b1 == c1 && c1 !== '');
        const checkColThree = (a2 == b2 && b2 == c2 && c2 !== '');

        if (checkRowA || checkRowB || checkRowC || checkDiagonalA || checkDiagonalC || checkColOne || checkColTwo || checkColThree) {
            return win = true;
        } else if (!checkRowA && !checkRowB && !checkRowC && !checkDiagonalA && !checkDiagonalC && !checkColOne && !checkColTwo && !checkColThree 
            && board.getBoard().a.every(val => val !== '')
            && board.getBoard().b.every(val => val !== '')
            && board.getBoard().c.every(val => val !== '')
        ) { 
            return draw = true;
        }

        return { win, draw }
    }

    const getWinStatus = () => win;
    const getDrawStatus = () => draw;

    const playRound = (cell) => {
        console.log(`${activePlayer.name}'s turn:`)
        board.placeMarker(cell, activePlayer.marker);
        board.printBoard();
        checkWinner();
        if (win) {
            console.log(`${activePlayer.name} Wins!`)
        } else if (draw) {
            console.log(`It's a draw!`)
        } else if (!win && !draw) {
            switchPlayerTurn()
        };
    };

    console.log('Goodluck with the Tic Tac Toe!');
    console.log(`${players[0].name} vs ${players[1].name}`);

    return { playRound, getActivePlayer, getBoard: board.getBoard, getWinStatus, getDrawStatus }
}

function ScreenController() {
    let game = GameController();
    const playerTurnStatement = document.querySelector('.turn-statement');
    const boardDisplay = document.querySelector('.board');

    const updateScreen = () => {
        boardDisplay.textContent = '';
        
        const board = game.getBoard();
        const activePlayer = game.getActivePlayer();

        playerTurnStatement.textContent = `${activePlayer.name}'s turn...`;

        const cells = [];

        for(let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {
                const keys = Object.keys(board);
                cells.push(`${keys[i]}${j}`);
            }
        };

        Object.values(board).flat().forEach((cell,index) => {
            const cellButton = document.createElement("button");
            cellButton.classList.add("cell");
            cellButton.dataset.cell = cells[index];
            cellButton.textContent = ``;
            if(cell === 'X' || cell === 'O') {cellButton.setAttribute('disabled', 'true')}
            if (cell === 'X') {cellButton.classList.add('X')} 
            else if (cell === 'O') {cellButton.classList.add('O')}
            boardDisplay.appendChild(cellButton);
        });

        const win = game.getWinStatus();
        const draw = game.getDrawStatus();

        function disableBtns() {
            const cellButtons = document.querySelectorAll('.cell');
            cellButtons.forEach((cell) => { cell.setAttribute('disabled', 'true')})
        };

        if (win) {
            playerTurnStatement.textContent = `${activePlayer.name} wins!`,
            disableBtns(),
            playAgainBtnDialog.showModal(),
            addResultStatement(`${activePlayer.name} won that game!`)
        } else if (draw) {
            playerTurnStatement.textContent = `It's a draw!`,
            disableBtns(),
            playAgainBtnDialog.showModal(),
            addResultStatement(`It's a draw!`);
        };

    };

    const resetGame = () => {
        document.querySelectorAll(".cell").forEach((cell) => {
            cell.textContent = ``;
            cell.setAttribute('disabled', 'false')
            if (cell.classList.contains('X')) {cell.classList.remove('X')};
            if ((cell.classList.contains('O'))) {cell.classList.remove('O')}
        });
        game = GameController();
        updateScreen();
    };

    const addResultStatement = (statement)  => {
        const result = document.querySelector('#result');
        result.textContent = statement;
    }

    playAgainBtn.addEventListener('click',resetGame);

    function clickHandlerBoard(e) {
        const selectedCell = e.target.dataset.cell;
        if (!selectedCell) return;
        game.playRound(selectedCell);
        updateScreen();
    }

    boardDisplay.addEventListener('click',clickHandlerBoard);
    updateScreen();
}

const startBtnDialog = document.querySelector('#startBtnDialog');
const startBtn = document.querySelector('#startBtn')

const playerNamesDialog = document.querySelector('#playerNamesDialog');
const closePlayerNamesBtn = document.querySelector('#closePlayerNamesBtn');
const playerOneInput = document.querySelector('#playerOneName');
const playerTwoInput = document.querySelector('#playerTwoName');
const playAgainBtnDialog = document.querySelector('#playAgainBtnDialog')
const playAgainBtn = document.querySelector('#playAgainBtn');

function DialogController() {
    window.addEventListener('click', (e) => {
        if (e.target === startBtn) {
            startBtnDialog.close();
            playerNamesDialog.showModal()
        }
        if (e.target === closePlayerNamesBtn) {
            e.preventDefault();
            playerNamesDialog.close(playerOneInput.value,playerTwoInput.value);
            ScreenController();
        }
        if (e.target === playAgainBtn) {
            playAgainBtnDialog.close()
        }
    })
};

startBtnDialog.showModal();
DialogController()
