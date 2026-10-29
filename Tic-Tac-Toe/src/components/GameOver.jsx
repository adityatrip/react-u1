export default function GameOver({winner, btnHandler}) {
    return (<div id='game-over'>
        <h2>Game Over!</h2>
        {!winner ? <p>Game drawn</p> : <p>{winner} won</p>}
        <button onClick={btnHandler}>Rematch</button>
    </div>)
}