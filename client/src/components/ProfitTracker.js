import React, { useState } from "react";

function ProfitTracker() {
  const [seed, setSeed] = useState("");
  const [fertilizer, setFertilizer] = useState("");
  const [labour, setLabour] = useState("");
  const [income, setIncome] = useState("");
  const [result, setResult] = useState("");

  const calculateProfit = () => {
    const totalExpense =
      Number(seed) +
      Number(fertilizer) +
      Number(labour);

    const netProfit =
      Number(income) - totalExpense;

    if (netProfit >= 0) {
      setResult(
        `💰 Total Expense: ₹${totalExpense}
📈 Net Profit: ₹${netProfit}
✅ Farming is profitable`
      );
    } else {
      setResult(
        `💰 Total Expense: ₹${totalExpense}
📉 Loss: ₹${Math.abs(netProfit)}
⚠ Need better pricing`
      );
    }
  };

  return (
    <div>
      <h2>💰 Profit / Expense Tracker</h2>

      <input
        type="number"
        placeholder="Seed Cost"
        value={seed}
        onChange={(e) => setSeed(e.target.value)}
      />

      <input
        type="number"
        placeholder="Fertilizer Cost"
        value={fertilizer}
        onChange={(e) => setFertilizer(e.target.value)}
      />

      <input
        type="number"
        placeholder="Labour Cost"
        value={labour}
        onChange={(e) => setLabour(e.target.value)}
      />

      <input
        type="number"
        placeholder="Selling Income"
        value={income}
        onChange={(e) => setIncome(e.target.value)}
      />

      <button
        className="action-btn"
        onClick={calculateProfit}
      >
        Calculate
      </button>

      <div className="result-box">
        {result}
      </div>
    </div>
  );
}

export default ProfitTracker;