import Player from "./components/Player";
import GameBoard from "./components/GameBoard";
import Logs from './components/Logs';
import {useState} from 'react';
import {WINNING_COMBINATIONS} from './components/winningCombinations';
import GameOver from "./components/GameOver";

const initialGameBoard = [
    [null, null, null],
    [null, null, null],
    [null, null, null]
]

function deriveActivePlayer(gameTurns) {
	let currentPlayer = 'X';
	if (gameTurns.length > 0 && gameTurns[0].player === 'X') {
		currentPlayer = 'O';
	}
	return currentPlayer;
}

function App() {

	const [gameTurns, setGameTurn] = useState([]);
	const activePlayer = deriveActivePlayer(gameTurns);

	let gameBoard = initialGameBoard;

	for (const turns of gameTurns) {
		const { square, player } = turns;
		const { row, col } = square;

		gameBoard[row][col] = player;
	}

	let winner;
	for(const combo of WINNING_COMBINATIONS) {
		const firstSqrSymbol = gameBoard[combo[0].row][combo[0].col];
		const secondSqrSymbol = gameBoard[combo[1].row][combo[1].col];
		const thirdSqrSymbol = gameBoard[combo[2].row][combo[2].col];

		if (firstSqrSymbol && firstSqrSymbol === secondSqrSymbol && secondSqrSymbol === thirdSqrSymbol) {
			winner = firstSqrSymbol;
		}
	}

	const hasDraw = gameTurns.length === 9 && !winner;

	function handleSelectSquare(rowIndex, colIndex) {
		setGameTurn((prevTurn) => { // got this automatically from react.
			 
			// assigning value of current player here, as we can not use activePlayer, it will pick stale value from closure.
			const currentPlayer = deriveActivePlayer(prevTurn);

			const updatedTurns = [
				{
					square: {
						row: rowIndex, 
						col: colIndex
					},
					player: currentPlayer
				}, // structure of the turn data. We chose to store turn information in an object
				...prevTurn
			];
			return updatedTurns;
		});
	}

	return (
		<main>
			<div id='game-container'>
				<ol id='players' className='highlight-player'>
					<Player initialName='Player 1' symbol='X' isActive={activePlayer === 'X'}></Player>
					<Player initialName='Player 2' symbol='O' isActive={activePlayer === 'O'}></Player>
				</ol>
				{(winner || hasDraw) && <GameOver winner={winner}></GameOver>}
				<GameBoard onSelectSquare={handleSelectSquare} board={gameBoard}></GameBoard>
			</div>
			<Logs turns={gameTurns} />
		</main>
	)
}

export default App
