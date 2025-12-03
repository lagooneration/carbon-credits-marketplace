import React from 'react';

function Stats({ treeCount }) {
  // Each tree generates $1.5 in simulated credits
  const simulatedCredits = (treeCount * 1.5).toFixed(2);

  return (
    <div className="stats-display">
      <h3>Virtual Forest Stats</h3>
      <p>Trees Planted: {treeCount}</p>
      <p>Simulated Carbon Credits Value: ${simulatedCredits}</p>
    </div>
  );
}

export default Stats;
