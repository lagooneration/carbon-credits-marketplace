import React, { useState } from 'react';
import MapGrid from './MapGrid';
import Stats from './Stats';

// Create a 10x10 grid (100 tiles)
const initialGrid = Array(100).fill(false);

function MapExplorer() {
  const [grid, setGrid] = useState(initialGrid);
  const [treeCount, setTreeCount] = useState(0);

  const handleTileClick = (index) => {
    // Only plant a tree if the tile is empty
    if (!grid[index]) {
      const newGrid = [...grid];
      newGrid[index] = true;
      setGrid(newGrid);
      setTreeCount(prevCount => prevCount + 1);
    }
  };

  return (
    <div className="map-explorer">
      <MapGrid grid={grid} onTileClick={handleTileClick} />
      <Stats treeCount={treeCount} />
    </div>
  );
}

export default MapExplorer;
