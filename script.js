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
