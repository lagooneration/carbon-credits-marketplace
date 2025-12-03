import React, { useEffect, useRef } from 'react';
import { Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { ITEM_CONFIG } from '../utils/GameLogic';

function RenewableMarker({ item, onRemove }) {
    const markerRef = useRef(null);
    const config = ITEM_CONFIG[item.type];

    useEffect(() => {
        // Animate marker on mount
        if (markerRef.current && item.isNew) {
            const marker = markerRef.current;
            const icon = marker._icon;

            if (icon) {
                // Start small and scale up
                icon.style.transform = 'scale(0)';
                icon.style.transition = 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';

                // Trigger animation
                setTimeout(() => {
                    icon.style.transform = 'scale(1)';
                }, 50);
            }
        }
    }, [item.isNew]);

    // Create custom icon using emoji
    const customIcon = L.divIcon({
        html: `<div style="
      font-size: 32px;
      text-align: center;
      line-height: 1;
      filter: drop-shadow(0 2px 4px rgba(0,0,0,0.3));
    ">${config.icon}</div>`,
        className: 'custom-renewable-icon',
        iconSize: [40, 40],
        iconAnchor: [20, 20],
        popupAnchor: [0, -20],
    });

    return (
        <Marker
            position={item.position}
            icon={customIcon}
            ref={markerRef}
        >
            <Popup>
                <div style={{
                    padding: '8px',
                    minWidth: '200px',
                    fontFamily: 'system-ui, -apple-system, sans-serif',
                }}>
                    <h3 style={{
                        margin: '0 0 8px 0',
                        fontSize: '16px',
                        fontWeight: 'bold',
                        color: config.color,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                    }}>
                        <span style={{ fontSize: '24px' }}>{config.icon}</span>
                        {config.name}
                    </h3>

                    <p style={{
                        margin: '0 0 12px 0',
                        fontSize: '13px',
                        color: '#666',
                    }}>
                        {config.description}
                    </p>

                    <div style={{
                        backgroundColor: '#f8f9fa',
                        padding: '8px',
                        borderRadius: '6px',
                        fontSize: '13px',
                        marginBottom: '8px',
                    }}>
                        <div style={{ marginBottom: '4px' }}>
                            <strong>💰 Cost:</strong> ${config.cost}
                        </div>
                        <div style={{ marginBottom: '4px' }}>
                            <strong>🌍 Carbon Credits/Year:</strong> {config.carbonCreditsPerYear} kg CO₂
                        </div>
                        <div>
                            <strong>💵 Revenue/Year:</strong> ${config.currencyPerYear}
                        </div>
                    </div>

                    {onRemove && (
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                onRemove(item.id);
                            }}
                            style={{
                                width: '100%',
                                padding: '6px',
                                backgroundColor: '#ef4444',
                                color: 'white',
                                border: 'none',
                                borderRadius: '4px',
                                cursor: 'pointer',
                                fontSize: '12px',
                                fontWeight: '500',
                            }}
                        >
                            Remove
                        </button>
                    )}
                </div>
            </Popup>
        </Marker>
    );
}

export default RenewableMarker;
