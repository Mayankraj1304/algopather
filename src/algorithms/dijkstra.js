export function dijkstra(grid, startId, endId) {
  const nodes = [...grid];
  const startNode = nodes.find((n) => n.id === startId);
  startNode.distance = 0;

  const unvisited = new Set(nodes);

  while (unvisited.size) {
    const current = [...unvisited].reduce((a, b) =>
      a.distance < b.distance ? a : b
    );

    unvisited.delete(current);

    if (current.isWall) continue;
    if (current.id === endId) break;

    const neighbors = getNeighbors(current, nodes);

    for (let neighbor of neighbors) {
      if (!unvisited.has(neighbor) || neighbor.isWall) continue;

      const newDist = current.distance + 1;
      if (newDist < neighbor.distance) {
        neighbor.distance = newDist;
        neighbor.previous = current;
      }
    }
  }

  return buildPath(nodes.find((n) => n.id === endId));
}

function buildPath(endNode) {
  const path = [];
  let curr = endNode;

  while (curr) {
    path.unshift(curr.id);
    curr = curr.previous;
  }
  return path;
}
