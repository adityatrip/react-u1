
function App() {
  
  return (
    <main>
      <div id='game-container'>
        <ol id='players'> 
          <li>
            <span className="player">
              <span className="player-name">Player 1</span>
              <span className="player-symbol">X</span>
            </span>
            <button>Edit</button>
          </li>
          <li>
            <span className="player">
              <span className="player-name">Player 2</span>
              <span className="player-symbol">O</span>
            </span>
            <button className='' id=''>Edit</button>
          </li>
        </ol>
      </div>
      Logs
    </main>
  )
}

export default App
