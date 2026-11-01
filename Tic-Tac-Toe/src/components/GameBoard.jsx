export default function GameBoard({onSelectSquare, board}) {
    return (
    <ol id='game-board'>
        {board.map((row, index) => (
            <li key={index}>
                <ol>
                    {row.map((playerSymbol, ind) => (
                        <li key={ind}> 
                            <button onClick={() => onSelectSquare(index, ind)} disabled={playerSymbol === 'X' || playerSymbol === 'O'}>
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