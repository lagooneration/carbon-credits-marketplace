import React, { useState } from 'react';
import { calculateTotalStats } from '../utils/GameLogic';

function StatsPanel({ plantedItems }) {
    const [isExpanded, setIsExpanded] = useState(false);
    const stats = calculateTotalStats(plantedItems);

    return (
        <>
            <style>{`
        @media (max-width: 768px) {
          .stats-panel {
            max-width: 90vw !important;
          }
        }
      `}</style>

            {/* Floating Toggle Button */}
            <button
                onClick={() => setIsExpanded(!isExpanded)}
                style={{
                    position: 'absolute',
                    top: '10px',
                    right: '10px',
                    zIndex: 1001,
                    backgroundColor: '#3b82f6',
                    color: 'white',
                    border: 'none',
                    borderRadius: '50%',
                    width: '48px',
                    height: '48px',
                    cursor: 'pointer',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '20px',
                    fontWeight: 'bold',
                    transition: 'all 0.3s ease',
                }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'scale(1.1)';
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'scale(1)';
                }}
            >
                {isExpanded ? '✕' : '📊'}
            </button>

            {/* Expandable Panel */}
            {isExpanded && (
                <div
                    className="stats-panel"
                    style={{
                        position: 'absolute',
                        top: '70px',
                        right: '10px',
                        zIndex: 1000,
                        backgroundColor: 'rgba(255, 255, 255, 0.98)',
                        backdropFilter: 'blur(10px)',
                        borderRadius: '12px',
                        padding: '12px',
                        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)',
                        border: '1px solid rgba(0, 0, 0, 0.1)',
                        minWidth: '220px',
                        maxWidth: '280px',
                    }}
                >
                    <h3 style={{
                        margin: '0 0 10px 0',
                        fontSize: '14px',
                        fontWeight: 'bold',
                        color: '#1f2937',
                    }}>
                        Your Impact
                    </h3>

                    <div style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '8px',
                    }}>
                        {/* Total Items */}
                        <div style={{
                            padding: '8px',
                            backgroundColor: '#f0f9ff',
                            borderRadius: '6px',
                            border: '1px solid #bae6fd',
                        }}>
                            <div style={{
                                fontSize: '10px',
                                color: '#0369a1',
                                fontWeight: '500',
                                marginBottom: '2px',
                            }}>
                                Total Items
                            </div>
                            <div style={{
                                fontSize: '18px',
                                fontWeight: 'bold',
                                color: '#0c4a6e',
                            }}>
                                {plantedItems.length}
                            </div>
                        </div>

                        {/* Carbon Credits */}
                        <div style={{
                            padding: '8px',
                            backgroundColor: '#f0fdf4',
                            borderRadius: '6px',
                            border: '1px solid #bbf7d0',
                        }}>
                            <div style={{
                                fontSize: '10px',
                                color: '#166534',
                                fontWeight: '500',
                                marginBottom: '2px',
                            }}>
                                🌍 CO₂/Year
                            </div>
                            <div style={{
                                fontSize: '18px',
                                fontWeight: 'bold',
                                color: '#14532d',
                            }}>
                                {stats.totalCarbonCredits} kg
                            </div>
                        </div>

                        {/* Revenue */}
                        <div style={{
                            padding: '8px',
                            backgroundColor: '#fef3c7',
                            borderRadius: '6px',
                            border: '1px solid #fde68a',
                        }}>
                            <div style={{
                                fontSize: '10px',
                                color: '#92400e',
                                fontWeight: '500',
                                marginBottom: '2px',
                            }}>
                                💵 Revenue/Year
                            </div>
                            <div style={{
                                fontSize: '18px',
                                fontWeight: 'bold',
                                color: '#78350f',
                            }}>
                                ${stats.totalCurrency}
                            </div>
                        </div>

                        {/* Item Breakdown */}
                        {plantedItems.length > 0 && (
                            <div style={{
                                padding: '8px',
                                backgroundColor: '#faf5ff',
                                borderRadius: '6px',
                                border: '1px solid #e9d5ff',
                            }}>
                                <div style={{
                                    fontSize: '10px',
                                    color: '#6b21a8',
                                    fontWeight: '500',
                                    marginBottom: '4px',
                                }}>
                                    Breakdown
                                </div>
                                <div style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '2px',
                                    fontSize: '11px',
                                    color: '#581c87',
                                }}>
                                    {stats.itemCounts.tree > 0 && (
                                        <div>🌳 {stats.itemCounts.tree}</div>
                                    )}
                                    {stats.itemCounts.solar > 0 && (
                                        <div>☀️ {stats.itemCounts.solar}</div>
                                    )}
                                    {stats.itemCounts.wind > 0 && (
                                        <div>💨 {stats.itemCounts.wind}</div>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* Total Investment */}
                        <div style={{
                            padding: '8px',
                            backgroundColor: '#fef2f2',
                            borderRadius: '6px',
                            border: '1px solid #fecaca',
                        }}>
                            <div style={{
                                fontSize: '10px',
                                color: '#991b1b',
                                fontWeight: '500',
                                marginBottom: '2px',
                            }}>
                                💰 Investment
                            </div>
                            <div style={{
                                fontSize: '16px',
                                fontWeight: 'bold',
                                color: '#7f1d1d',
                            }}>
                                ${stats.totalCost}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

export default StatsPanel;
