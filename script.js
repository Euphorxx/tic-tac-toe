function GameBoard() {
    const board = {
        a: ['-','-','-'],
        b: ['-','-','-'],
        c: ['-','-','-']
    };
                
    const getBoard = () => board;

    const placeMarker = (cell, marker) => {
        const board = getBoard();
        let arr = cell.split('');
        [row, col] = arr;
        if (board[row][col] === '-') {
            board[row][col] = marker;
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
        playerOne = prompt('Enter Player One\'s name', 'Player One');
        playerTwo = prompt('Enter Player Two\'s name', 'Player Two');
        if (playerOne === '' || !playerOne) {
            return playerOne = 'Player One'; 
        } else playerOne;
        if (playerTwo === '' || !playerTwo) {
            return playerTwo = 'Player Two'; 
        } else playerTwo;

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

    const checkWinner = () => {
        [a0,a1,a2] = board.getBoard().a;
        [b0,b1,b2] = board.getBoard().b;
        [c0,c1,c2] = board.getBoard().c;

        const checkRowA = board.getBoard().a.every(val => val === a0 && val !== '-');
        const checkRowB = board.getBoard().b.every(val => val === b0 && val !== '-');
        const checkRowC = board.getBoard().c.every(val => val === c0 && val !== '-');
        const checkDiagonalA = (a0 === b1 && b1 === c2 && a0 !== '-');
        const checkDiagonalC = (c0 === b1 && b1 === a2 && c0 !== '-');
        const checkColOne = (a0 == b0 && b0 == c0 && c0 !== '-');
        const checkColTwo = (a1 == b1 && b1 == c1 && c1 !== '-');
        const checkColThree = (a2 == b2 && b2 == c2 && c2 !== '-');

        if (checkRowA || checkRowB || checkRowC || checkDiagonalA || checkDiagonalC || checkColOne || checkColTwo || checkColThree) {
            console.log(`${activePlayer.name} Wins!`)
        } else if (!checkRowA && !checkRowB && !checkRowC && !checkDiagonalA && !checkDiagonalC && !checkColOne && !checkColTwo && !checkColThree 
            && board.getBoard().a.every(val => val !== '-')
            && board.getBoard().b.every(val => val !== '-')
            && board.getBoard().c.every(val => val !== '-')
        ) { 
            console.log(`It's a draw!`)
        } else newRound();
    }

    const newRound = () => {
        switchPlayerTurn();
        playRound();
    }

    const playRound = () => {
        console.log(`${activePlayer.name}'s turn:`)
        board.placeMarker(prompt(`Choose a cell:\n a0  |  a1  |  a2\n_____   _____   _____\n b0  |  b1  |  b2\n_____   _____   _____\n c0  |  c1   |  c2`), activePlayer.marker);
        board.printBoard();
        checkWinner();
    }

    const playGame = () => {
        console.log('Goodluck with the Tic Tac Toe!');
        console.log(`${players[0].name} vs ${players[1].name}`);
        playRound();
    }
    return { playGame, getActivePlayer }
}
    
GameController().playGame();