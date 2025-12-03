import React, { useState } from 'react';
import { useMapEvents } from 'react-leaflet';
import MapDisplay from './MapDisplay';
import RenewableMarker from './RenewableMarker';
import ItemSelector from './ItemSelector';
import StatsPanel from './StatsPanel';
import TreeVisualization3D from './TreeVisualization3D';
import { ITEM_TYPES, generateItemId } from '../utils/GameLogic';

// Component to handle map click events
function MapClickHandler({ selectedType, onPlantItem }) {
  useMapEvents({
    click(e) {
      if (selectedType) {
        const { lat, lng } = e.latlng;
        onPlantItem([lat, lng]);
      }
    },
  });
  return null;
}

function MapExplorerWithMap({ onProceedToVendors, plantedItems = [], setPlantedItems }) {
  const [selectedType, setSelectedType] = useState(null);
  const [show3DView, setShow3DView] = useState(false);

  const handlePlantItem = (position) => {
    if (!selectedType) return;

    const newItem = {
      id: generateItemId(),
      type: selectedType,
      position: position,
      isNew: true,
      timestamp: Date.now(),
    };

    if (setPlantedItems) {
      setPlantedItems(prev => [...prev, newItem]);
    }

    // Remove the "isNew" flag after animation
    setTimeout(() => {
      if (setPlantedItems) {
        setPlantedItems(prev =>
          prev.map(item =>
            item.id === newItem.id ? { ...item, isNew: false } : item
          )
        );
      }
    }, 500);
  };

  const handleRemoveItem = (itemId) => {
    if (setPlantedItems) {
      setPlantedItems(prev => prev.filter(item => item.id !== itemId));
    }
  };

  // Convert planted items to tree format for 3D view
  const plantedTrees = plantedItems
    .filter(item => item.type === ITEM_TYPES.TREE)
    .map(item => ({
      id: item.id,
      isNew: item.isNew,
      timestamp: item.timestamp,
    }));

  if (show3DView) {
    return (
      <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: 1000 }}>
        <TreeVisualization3D
          plantedTrees={plantedTrees}
          onTreeClick={() => { }}
        />
        <button
          onClick={() => setShow3DView(false)}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            padding: '12px 24px',
            backgroundColor: '#22c55e',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: 'bold',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
            zIndex: 1001,
          }}
        >
          ← Back to Map
        </button>
      </div>
    );
  }

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <MapDisplay>
        <MapClickHandler
          selectedType={selectedType}
          onPlantItem={handlePlantItem}
        />

        {/* Render all planted items as markers */}
        {plantedItems.map(item => (
          <RenewableMarker
            key={item.id}
            item={item}
            onRemove={handleRemoveItem}
          />
        ))}
      </MapDisplay>

      {/* UI Overlays */}
      <ItemSelector
        selectedType={selectedType}
        onSelectType={setSelectedType}
      />

      <StatsPanel plantedItems={plantedItems} />

      {/* 3D View Button */}
      {plantedTrees.length > 0 && (
        <button
          onClick={() => setShow3DView(true)}
          style={{
            position: 'absolute',
            bottom: '20px',
            right: '20px',
            zIndex: 1000,
            padding: '12px 24px',
            backgroundColor: '#22c55e',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: 'bold',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#16a34a';
            e.currentTarget.style.transform = 'scale(1.05)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#22c55e';
            e.currentTarget.style.transform = 'scale(1)';
          }}
        >
          🌲 View 3D Forest ({plantedTrees.length})
        </button>
      )}

      {/* CTA to proceed to Vendors */}
      {plantedItems.length > 0 && onProceedToVendors && (
        <button
          onClick={onProceedToVendors}
          style={{
            position: 'absolute',
            bottom: '20px',
            left: '20px',
            zIndex: 1000,
            padding: '12px 24px',
            backgroundColor: '#3b82f6',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: 'bold',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#2563eb';
            e.currentTarget.style.transform = 'scale(1.05)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#3b82f6';
            e.currentTarget.style.transform = 'scale(1)';
          }}
        >
          💰 Check Budget & Vendors
        </button>
      )}
    </div>
  );
}

export default MapExplorerWithMap;
