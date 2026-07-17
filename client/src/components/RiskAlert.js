import React, { useState } from "react";

function RiskAlert() {
  const [temp, setTemp] = useState("");
  const [humidity, setHumidity] = useState("");
  const [rain, setRain] = useState("");
  const [result, setResult] = useState("");

  const checkRisk = () => {
    const t = Number(temp);
    const h = Number(humidity);

    if (h > 75) {
      setResult("⚠ High Humidity: Fungal disease risk is high.");
    } else if (rain === "yes") {
      setResult("🌧 Rain Expected: Avoid pesticide spray today.");
    } else if (t > 35) {
      setResult("☀ High Temperature: Irrigation recommended.");
    } else {
      setResult("✅ Weather is safe for farming.");
    }
  };

  return (
    <div>
      <h2>⚠ Disease Risk Alert</h2>

      <input
        type="number"
        placeholder="Temperature °C"
        value={temp}
        onChange={(e) => setTemp(e.target.value)}
      />

      <br /><br />

      <input
        type="number"
        placeholder="Humidity %"
        value={humidity}
        onChange={(e) => setHumidity(e.target.value)}
      />

      <br /><br />

      <select
        value={rain}
        onChange={(e) => setRain(e.target.value)}
      >
        <option value="">Rain Expected?</option>
        <option value="yes">Yes</option>
        <option value="no">No</option>
      </select>

      <br /><br />

      <button
        className="action-btn"
        onClick={checkRisk}
      >
        Check Risk
      </button>

      <div className="result-box">
        {result}
      </div>
    </div>
  );
}

export default RiskAlert;