import { useState } from "react";

export default function Player({ initialName, symbol }) {
  const [playerName, setPlayerName] = useState(initialName);
  const [isEditing, setIsEditing] = useState(false);

  function handleEditingButton() {
    setIsEditing((prev) => !prev);
  }

  function handleChange(event) {
    setPlayerName(event.target.value);
  }

  return (
    <li>
      <span className="player">
        {isEditing ? (
          <input
            type="text"
            required
            value={playerName}
            onChange={handleChange}
          />
        ) : (
          <span className="Player-name">{playerName}</span>
        )}
      </span>
      <span className="player-symbol">{symbol}</span>
      <button onClick={handleEditingButton}>
        {isEditing ? "Save" : "Edit"}
      </button>
    </li>
  );
}

//
// <span className="player-symbol">{symbol}</span>
