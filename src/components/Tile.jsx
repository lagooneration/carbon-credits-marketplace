import React from 'react';

function Tile({ hasTree, onClick }) {
  return (
    <div 
      className={`tile ${hasTree ? 'tree' : ''}`}
      onClick={onClick}
    >
      {hasTree ? '🌳' : ''}
    </div>
  );
}

export default Tile;
