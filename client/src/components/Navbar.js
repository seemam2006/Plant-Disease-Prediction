import React from "react";

function Navbar({ setPage }) {
  return (
    <div className="sidebar">
      <div className="logo">🌱 Agro AI</div>

      <button
        className="side-btn"
        onClick={() => setPage("chatbot")}
      >
        🤖 Chatbot
      </button>

      <button
        className="side-btn"
        onClick={() => setPage("weather")}
      >
        🌦 Weather
      </button>

      <button
        className="side-btn"
        onClick={() => setPage("shops")}
      >
        📍 Nearby Shops
      </button>

      <button
        className="side-btn"
        onClick={() => setPage("crop")}
      >
        🌱 Crop Recommendation
      </button>

      <button
        className="side-btn"
        onClick={() => setPage("risk")}
      >
        ⚠ Risk Alert
      </button>

      <button
        className="side-btn"
        onClick={() => setPage("calendar")}
      >
        📅 Farming Calendar
      </button>

      <button
        className="side-btn"
        onClick={() => setPage("organic")}
      >
        🧪 Organic Treatment
      </button>
      <button className="side-btn" onClick={() => setPage("profit")}>
        💰 Profit Tracker
      </button>
      <button className="side-btn" onClick={() => setPage("predict")}>
        📷 Disease Predictor
      </button>
    </div>
  );
}

export default Navbar;