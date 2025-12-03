import React, { useState } from 'react';
import { ITEM_TYPES, ITEM_CONFIG } from '../utils/GameLogic';

function ItemSelector({ selectedType, onSelectType, disabled }) {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <>
            <style>{`
        @media (max-width: 768px) {
          .item-selector-panel {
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
                    left: '50px',
                    zIndex: 1001,
                    backgroundColor: '#22c55e',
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
                    fontSize: '24px',
                    transition: 'all 0.3s ease',
                }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'scale(1.1)';
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'scale(1)';
                }}
            >
                {isExpanded ? '✕' : '🌱'}
            </button>

            {/* Expandable Panel */}
            {isExpanded && (
                <div
                    className="item-selector-panel"
                    style={{
                        position: 'absolute',
                        top: '70px',
                        left: '10px',
                        zIndex: 1000,
                        backgroundColor: 'rgba(255, 255, 255, 0.98)',
                        backdropFilter: 'blur(10px)',
                        borderRadius: '12px',
                        padding: '12px',
                        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)',
                        border: '1px solid rgba(0, 0, 0, 0.1)',
                        maxWidth: '280px',
                    }}
                >
                    <h3 style={{
                        margin: '0 0 10px 0',
                        fontSize: '14px',
                        fontWeight: 'bold',
                        color: '#1f2937',
                    }}>
                        Select Source
                    </h3>

                    <div style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '6px',
                    }}>
                        {Object.values(ITEM_TYPES).map((type) => {
                            const config = ITEM_CONFIG[type];
                            const isSelected = selectedType === type;

                            return (
                                <button
                                    key={type}
                                    onClick={() => onSelectType(type)}
                                    disabled={disabled}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '8px',
                                        padding: '8px 12px',
                                        backgroundColor: isSelected ? config.color : 'white',
                                        color: isSelected ? 'white' : '#1f2937',
                                        border: `2px solid ${isSelected ? config.color : '#e5e7eb'}`,
                                        borderRadius: '8px',
                                        cursor: disabled ? 'not-allowed' : 'pointer',
                                        fontSize: '13px',
                                        fontWeight: '500',
                                        transition: 'all 0.2s ease',
                                        opacity: disabled ? 0.5 : 1,
                                    }}
                                    onMouseEnter={(e) => {
                                        if (!disabled && !isSelected) {
                                            e.currentTarget.style.backgroundColor = '#f9fafb';
                                        }
                                    }}
                                    onMouseLeave={(e) => {
                                        if (!disabled && !isSelected) {
                                            e.currentTarget.style.backgroundColor = 'white';
                                        }
                                    }}
                                >
                                    <span style={{ fontSize: '20px' }}>{config.icon}</span>
                                    <div style={{ flex: 1, textAlign: 'left' }}>
                                        <div style={{ fontWeight: 'bold', fontSize: '12px' }}>{config.name}</div>
                                        <div style={{
                                            fontSize: '10px',
                                            opacity: 0.8,
                                            marginTop: '2px',
                                        }}>
                                            ${config.cost}
                                        </div>
                                    </div>
                                </button>
                            );
                        })}
                    </div>

                    <div style={{
                        marginTop: '10px',
                        padding: '6px',
                        backgroundColor: '#f0fdf4',
                        borderRadius: '6px',
                        fontSize: '11px',
                        color: '#166534',
                        textAlign: 'center',
                    }}>
                        {selectedType ? '📍 Click map to plant' : '👆 Select item first'}
                    </div>
                </div>
            )}
        </>
    );
}

export default ItemSelector;
