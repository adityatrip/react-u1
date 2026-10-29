import { useState } from "react";

export default function Player({initialName, symbol, isActive, onChangeName}) {
    const [isEditing, setIsEditing] = useState(false);
    const [playerName, setPlayerName] = useState(initialName);

    let playerNameEl = <span className="player-name">{playerName}</span>;
    let buttonCaption = 'Edit';

    function handleEditClick() {
        setIsEditing(a1 => !a1); // here a1 refers to isEditing.
        console.log(isEditing);
        if (isEditing) {
            onChangeName(symbol,playerName);
        }
    }

    function handleChange(event) { // here, event is automatically passed by react, when we change or edit the value of input field.
        setPlayerName(event.target.value)
    }

    if (isEditing) {
        playerNameEl = <input type='text' required value={playerName} onChange={handleChange}></input>
        buttonCaption = 'Save';
    }

    return (
    <li className={isActive ? 'active' : null }>
        <span className="player">
            {playerNameEl}
            <span className="player-symbol">{symbol}</span>
        </span>
        <button onClick={handleEditClick}>{buttonCaption}</button>
    </li>
    );
}