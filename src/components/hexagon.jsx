import React, { useState , useEffect } from "react";
import "../styles/hexagon.css";


const HEX_SIZE = 36;
const COLS = 18;
const ROWS = 13;


const hexWidth = Math.sqrt(3) * HEX_SIZE;
const vertSpacing = HEX_SIZE * 1.5;


const HexGridGlow = ({ run }) => {
const [start, setStart] = useState(null);
const [end, setEnd] = useState(null);
const [walls, setWalls] = useState(new Set());
const [path, setPath] = useState([]);

const getKey = (r, c) => `${r}-${c}`;


const handleClick = (r, c) => {
  const key = getKey(r, c);
  setPath([]); // 🔥 clear old path

  if (!start) setStart(key);
  else if (!end && key !== start) setEnd(key);
  else if (key !== start && key !== end) {
    setWalls(prev => {
      const newSet = new Set(prev);
      newSet.has(key) ? newSet.delete(key) : newSet.add(key);
      return newSet;
    });
  }
};

const neighbors = (r, c) => {
const dirs = r % 2
? [[0,1],[0,-1],[1,0],[1,1],[-1,0],[-1,1]]
: [[0,1],[0,-1],[1,0],[1,-1],[-1,0],[-1,-1]];


return dirs
.map(([dr, dc]) => [r + dr, c + dc])
.filter(([nr, nc]) => nr >= 0 && nc >= 0 && nr < ROWS && nc < COLS);
};


const runDijkstra = () => {
if (!start || !end) return;


const dist = {};
const prev = {};
const pq = [[0, start]];


dist[start] = 0;
while (pq.length) {
pq.sort((a,b) => a[0] - b[0]);
const [d, curr] = pq.shift();


if (curr === end) break;


const [r, c] = curr.split("-").map(Number);


for (const [nr, nc] of neighbors(r, c)) {
const next = getKey(nr, nc);
if (walls.has(next)) continue;


const nd = d + 1;
if (nd < (dist[next] ?? Infinity)) {
dist[next] = nd;
prev[next] = curr;
pq.push([nd, next]);
}
}
}


const res = [];
let cur = end;
while (cur && cur !== start) {
res.push(cur);
cur = prev[cur];
}
setPath(res);
};


useEffect(() => {
  if (run) runDijkstra();
}, [run]);

return (
<svg width="100%" viewBox="0 0 1200 800">
{[...Array(ROWS)].map((_, r) =>
[...Array(COLS)].map((_, c) => {
const x = c * hexWidth + (r % 2 ? hexWidth / 2 : 0);
const y = r * vertSpacing;
const key = getKey(r, c);


let cls = "hex";
if (key === start) cls += " start";
else if (key === end) cls += " end";
else if (walls.has(key)) cls += " wall";
else if (path.includes(key)) cls += " path";

return (
<g key={key} transform={`translate(${x},${y})`} onClick={() => handleClick(r,c)}>
<polygon points={getHexPoints(HEX_SIZE)} className={cls} />
</g>
);
})
)}
</svg>
);
};


function getHexPoints(size) {
return Array.from({ length: 6 }, (_, i) => {
const a = Math.PI / 3 * i - Math.PI / 6;
return `${Math.cos(a)*size},${Math.sin(a)*size}`;
}).join(" ");
}

export default HexGridGlow;