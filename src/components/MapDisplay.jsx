import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default markers in Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

// Custom hook to handle map centering
function MapCenterHandler({ position }) {
  const map = useMap();
  
  useEffect(() => {
    if (position) {
      map.setView(position, 15);
    }
  }, [position, map]);

  return null;
}

function MapDisplay({ children }) {
  const [userPosition, setUserPosition] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Get user's geolocation
    const handleLocationError = () => {
      setError('Unable to get your location. Using default location.');
      setUserPosition([37.7749, -122.4194]);
      setLoading(false);
    };

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setUserPosition([latitude, longitude]);
          setLoading(false);
        },
        (err) => {
          console.error('Error getting location:', err);
          handleLocationError();
        },
        {
          timeout: 10000,
          enableHighAccuracy: true,
        }
      );
    } else {
      handleLocationError();
    }
  }, []);

  if (loading) {
    return (
      <div className="map-loading">
        <p>📍 Getting your location...</p>
      </div>
    );
  }

  return (
    <div className="map-container">
      {error && <div className="map-error">{error}</div>}
      
      <MapContainer
        center={userPosition || [37.7749, -122.4194]}
        zoom={15}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {userPosition && (
          <>
            <Marker position={userPosition}>
              <Popup>📍 Your Location</Popup>
            </Marker>
            <MapCenterHandler position={userPosition} />
          </>
        )}
        
        {children}
      </MapContainer>
    </div>
  );
}

export default MapDisplay;
