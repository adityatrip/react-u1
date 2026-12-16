import { useState, useRef } from 'react';

export default function Player() {
  const playerName = useRef(null); // this is used to connect playerName with jsx elements. Done with help of special prop "ref"
  const [enteredPlayerName, setEnteredPlayerName] = useState('');

  function handleClick() {
    setEnteredPlayerName(playerName.current.value);
    playerName.current.value = '';
  }

  return (
    <section id="player">
      <h2>Welcome {enteredPlayerName ? enteredPlayerName : 'Unknown entity'}.</h2>
      <p>
        <input ref={playerName} type="text"/>
        <button onClick={handleClick}>Set Name</button>
      </p>
    </section>
  );
}

// just to have an input value and submit the value using a button, and then displaying it some other place, we have to use usestate 2 pleaces, and write a lot of code.
// Refs can make this a leaner approach.
// Now using useRef, we have removed a state, and reduced the code.