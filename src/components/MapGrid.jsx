import React from 'react';
import Tile from './Tile';

function MapGrid({ grid, onTileClick }) {
  return (
    <div className="map-grid">
      {grid.map((hasTree, index) => (
        <Tile 
          key={index} 
          hasTree={hasTree} 
          onClick={() => onTileClick(index)} 
        />
      ))}
    </div>
  );
}

export default MapGrid;
