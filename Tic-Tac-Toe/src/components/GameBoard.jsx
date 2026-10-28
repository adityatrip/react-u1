const initialGameBoard = [
    [null, null, null],
    [null, null, null],
    [null, null, null]
]

import {useState} from 'react';

export default function GameBoard({onSelectSquare, activePlayer}) {

    const [gameBoard, SetGameBoard] = useState(initialGameBoard);

    function handleSquareClick(rowIndex, colIndex) {
        SetGameBoard((prevGameBoard) => {
            const updatedBoard = [...prevGameBoard.map(el => [...el] )]
            updatedBoard[rowIndex][colIndex] = activePlayer;
            return updatedBoard;
        });
        onSelectSquare();
    }

    return (
    <ol id='game-board'>
        {gameBoard.map((row, index) => (
            <li key={index}>
                <ol>
                    {row.map((playerSymbol, ind) => (
                        <li key={ind}> 
                            <button onClick={() => handleSquareClick(index, ind)}>
                                {playerSymbol}
                            </button>
                        </li>
                        )
                    )}
                </ol>
            </li>
        ))}
    </ol>
    )
}