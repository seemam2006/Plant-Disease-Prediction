import React from "react";

function LanguageToggle({ setLanguage }) {
  return (
    <div className="topbar">
      <button
        className="lang-btn"
        onClick={() => setLanguage("english")}
      >
        English
      </button>

      <button
        className="lang-btn"
        onClick={() => setLanguage("tamil")}
      >
        தமிழ்
      </button>
    </div>
  );
}

export default LanguageToggle;