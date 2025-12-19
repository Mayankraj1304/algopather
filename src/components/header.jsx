import React from "react";
import "../styles/header.css";


const Header = ({ algorithm, setAlgorithm }) => {
  return (
    <div className="header-container">
        
        <div className="header-dropdown">
          <select className="algo-dropdown" value={algorithm} onChange={(e) => setAlgorithm(e.target.value)}>
        <option value="Dijkstra">Dijkstra</option>
        <option value="A*">A*</option>
        <option value="BFS">BFS</option>
        <option value="DFS">DFS</option>
      </select>
      </div>
      <h1 className="header-title">Algorithm Visualizer</h1>
    </div>
  );
};
export default Header;