import { useState } from "react";
import { dijkstra } from "./algorithms/dijkstra";
import { bfs } from "./algorithms/bfs";
import { dfs } from "./algorithms/dfs";
import { astar } from "./algorithms/astar";
import Buttons from "./components/buttons";
import Header from "./components/header";
import HexGridGlow from "./components/hexagon";
import "./styles/App.css";

function App() {
  const [run, setRun] = useState(false);
  const [algorithm, setAlgorithm] = useState("dijkstra");

  return (
    <div className="parent-container">
      <div className="header-container">
        <Header algorithm={algorithm} setAlgorithm={setAlgorithm} />
      </div>

      <div className="app-container">
        <Buttons
          onStart={() => setRun(r => !r)}
          onReset={() => window.location.reload()}
        />

        <HexGridGlow run={run} algorithm={algorithm} />
      </div>
    </div>
  );
}

export default App;
