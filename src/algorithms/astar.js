export function astar({ start, end, walls, rows, cols, getNeighbors }) {
  const openSet = [[0, start]];
  const gScore = { [start]: 0 };
  const prev = {};

  while (openSet.length) {
    openSet.sort((a, b) => a[0] - b[0]);
    const [, current] = openSet.shift();

    if (current === end) break;

    for (const next of getNeighbors(current, rows, cols)) {
      if (walls.has(next)) continue;

      const tentativeG = gScore[current] + 1;

      if (tentativeG < (gScore[next] ?? Infinity)) {
        gScore[next] = tentativeG;
        prev[next] = current;

        const fScore = tentativeG + heuristic(next, end);
        openSet.push([fScore, next]);
      }
    }
  }

  return buildPath(prev, start, end);
}

function heuristic(a, b) {
  const [ar, ac] = a.split("-").map(Number);
  const [br, bc] = b.split("-").map(Number);
  return Math.abs(ar - br) + Math.abs(ac - bc);
}

function buildPath(prev, start, end) {
  const path = [];
  let curr = end;

  while (curr && curr !== start) {
    path.push(curr);
    curr = prev[curr];
  }

  return path.reverse();
}
