import React, { useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Chatbot from "./components/Chatbot";
import Weather from "./components/Weather";
import Shops from "./components/Shops";
import LanguageToggle from "./components/LanguageToggle";
import CropRecommendation from "./components/CropRecommendation";
import RiskAlert from "./components/RiskAlert";
import FarmingCalendar from "./components/FarmingCalendar";
import OrganicTreatment from "./OrganicTreatment";
import ProfitTracker from "./components/ProfitTracker";
import DiseasePredictor from "./components/DiseasePredictor";

function App() {
  const [page, setPage] = useState("chatbot");
  const [language, setLanguage] = useState("english");
  return (
    <div className="container">
      <Navbar setPage={setPage} />

      <div className="main">
        <LanguageToggle setLanguage={setLanguage} />

        <div className="dashboard-title">
          🌿 Smart Plant Disease Dashboard
        </div>

        <div className="card">
          {page === "chatbot" && <Chatbot language={language} />}
{page === "weather" && <Weather language={language} />}
{page === "shops" && <Shops language={language} />}
{page === "crop" && <CropRecommendation />}
{page === "risk" && <RiskAlert />}
{page === "calendar" && <FarmingCalendar />}
{page === "organic" && <OrganicTreatment />}
{page === "profit" && <ProfitTracker />}
{page === "predict" && <DiseasePredictor />}
        </div>
      </div>
    </div>
  );
}

export default App;