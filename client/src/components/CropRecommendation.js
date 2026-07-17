import React, { useState } from "react";

function CropRecommendation() {
  const [district, setDistrict] = useState("");
  const [season, setSeason] = useState("");
  const [result, setResult] = useState("");

  const recommendCrop = () => {
    const d = district.toLowerCase();
    const s = season.toLowerCase();

    if (d === "madurai" && s === "summer") {
      setResult("🌱 Chilli, Groundnut, Tomato");
    } else if (d === "thanjavur" && s === "rainy") {
      setResult("🌾 Paddy, Sugarcane, Banana");
    } else if (d === "coimbatore" && s === "winter") {
      setResult("🥕 Carrot, Onion, Beans");
    } else if (d === "salem" && s === "summer") {
      setResult("🍅 Tomato, Brinjal, Millets");
    } else {
      setResult("🌿 Paddy, Tomato, Chilli, Vegetables");
    }
  };

  return (
    <div>
      <h2>🌱 Crop Recommendation</h2>

      <select
        value={district}
        onChange={(e) => setDistrict(e.target.value)}
      >
        <option value="">Select District</option>
        <option>Madurai</option>
        <option>Thanjavur</option>
        <option>Coimbatore</option>
        <option>Salem</option>
        <option>Chennai</option>
      </select>

      <br /><br />

      <select
        value={season}
        onChange={(e) => setSeason(e.target.value)}
      >
        <option value="">Select Season</option>
        <option>Summer</option>
        <option>Rainy</option>
        <option>Winter</option>
      </select>

      <br /><br />

      <button
        className="action-btn"
        onClick={recommendCrop}
      >
        Recommend Crop
      </button>

      <div className="result-box">
        {result}
      </div>
    </div>
  );
}

export default CropRecommendation;