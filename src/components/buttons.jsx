import React from "react";
import "../styles/buttons.css";

export default function Buttons({ onStart, onReset }) {
  return (
    <div className="button-container">
      <button className="btn play" onClick={onStart}>
        PLAY
      </button>

      <button className="btn reset" onClick={onReset}>
        RESET
      </button>

      <button className="btn random">
        RANDOM
      </button>
    </div>
  );
}
