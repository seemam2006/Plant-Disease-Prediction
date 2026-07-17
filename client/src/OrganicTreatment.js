import React, { useState } from "react";

function OrganicTreatment() {
  const [problem, setProblem] = useState("");
  const [result, setResult] = useState("");

  const suggestTreatment = () => {
    const p = problem.toLowerCase();

    if (p.includes("yellow")) {
      setResult("🌿 Add compost + micronutrient spray.");
    } else if (p.includes("fungus")) {
      setResult("🧪 Spray baking soda + water solution.");
    } else if (p.includes("pest")) {
      setResult("🐛 Spray neem oil every 5 days.");
    } else if (p.includes("aphid")) {
      setResult("💧 Spray soap water solution.");
    } else {
      setResult("🌱 Keep plant clean and inspect leaves regularly.");
    }
  };

  return (
    <div>
      <h2>🧪 Organic Treatment Advisor</h2>

      <input
        type="text"
        placeholder="Enter problem"
        value={problem}
        onChange={(e) => setProblem(e.target.value)}
      />

      <br /><br />

      <button
        className="action-btn"
        onClick={suggestTreatment}
      >
        Get Treatment
      </button>

      <div className="result-box">
        {result}
      </div>
    </div>
  );
}

export default OrganicTreatment;