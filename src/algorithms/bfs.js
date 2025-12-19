export function bfs({ start, end, walls, rows, cols, getNeighbors }) {
  const queue = [start];
  const visited = new Set([start]);
  const prev = {};

  while (queue.length) {
    const current = queue.shift();

    if (current === end) break;

    for (const next of getNeighbors(current, rows, cols)) {
      if (visited.has(next) || walls.has(next)) continue;

      visited.add(next);
      prev[next] = current;
      queue.push(next);
    }
  }

  return buildPath(prev, start, end);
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
