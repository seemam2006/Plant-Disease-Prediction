import React, { useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

function Shops() {
  const [position, setPosition] = useState([13.0827, 80.2707]); // Chennai default
  const [query, setQuery] = useState("pesticide shop");

  const useCurrentLocation = () => {
    navigator.geolocation.getCurrentPosition((pos) => {
      setPosition([pos.coords.latitude, pos.coords.longitude]);
    });
  };

  const openSearch = () => {
    const url = `https://www.google.com/maps/search/${query}/@${position[0]},${position[1]},15z`;
    window.open(url, "_blank");
  };

  return (
    <div>
      <h2>📍 Nearby Agro Shops</h2>

      <button className="action-btn" onClick={useCurrentLocation}>
        Use My Location
      </button>

      <br /><br />

      <select
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      >
        <option value="pesticide shop">Pesticide Shops</option>
        <option value="fertilizer shop">Fertilizer Shops</option>
        <option value="seed shop">Seed Shops</option>
        <option value="agriculture store">Agro Stores</option>
      </select>

      <br /><br />

      <button className="action-btn" onClick={openSearch}>
        Find Nearby
      </button>

      <br /><br />

      <MapContainer
        center={position}
        zoom={13}
        style={{
          height: "400px",
          width: "100%",
          borderRadius: "15px",
        }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <Marker position={position}>
          <Popup>Your Location</Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}

export default Shops;