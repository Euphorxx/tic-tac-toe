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
        console.log(getBoard())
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
    const switchPlayerTurn = () => {
        activePlayer = activePlayer === players[0] ? players[1] : players[0];
        console.log(activePlayer)
    }

    const playRound = () => {
        console.log('Goodluck with the Tic Tac Toe!')
        console.log(`${players[0].name} vs ${players[1].name}`);
        console.log(`${activePlayer.name}'s turn:`)
        board.placeMarker(prompt(`Choose a cell: a0,a1,a2,b0,b1,b2,c0,c1,c2`), activePlayer.marker);
        board.printBoard();
        switchPlayerTurn();
    }

    return {playRound}
}
