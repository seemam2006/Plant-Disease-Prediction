import React, { useState } from "react";

function FarmingCalendar() {
  const [month, setMonth] = useState("");
  const [result, setResult] = useState("");

  const showPlan = () => {
    if (month === "January") {
      setResult("🍅 Tomato sowing | 🌿 Add compost | 💧 Moderate watering");
    } else if (month === "April") {
      setResult("☀ Summer season | 🌶 Chilli planting | 💧 Daily irrigation");
    } else if (month === "June") {
      setResult("🌾 Paddy season | 🌧 Prepare drainage | 🧪 Organic manure");
    } else if (month === "September") {
      setResult("🌽 Maize season | 🌿 Weed control | 💧 Regular watering");
    } else if (month === "December") {
      setResult("🥕 Carrot / Onion sowing | 🌱 Cool season crops");
    } else {
      setResult("🌿 General farming month: Maintain soil health and irrigation.");
    }
  };

  return (
    <div>
      <h2>📅 Smart Farming Calendar</h2>

      <select
        value={month}
        onChange={(e) => setMonth(e.target.value)}
      >
        <option value="">Select Month</option>
        <option>January</option>
        <option>February</option>
        <option>March</option>
        <option>April</option>
        <option>May</option>
        <option>June</option>
        <option>July</option>
        <option>August</option>
        <option>September</option>
        <option>October</option>
        <option>November</option>
        <option>December</option>
      </select>

      <br /><br />

      <button
        className="action-btn"
        onClick={showPlan}
      >
        Show Farming Plan
      </button>

      <div className="result-box">
        {result}
      </div>
    </div>
  );
}

export default FarmingCalendar;