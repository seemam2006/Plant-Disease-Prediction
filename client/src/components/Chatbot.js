import React, { useState } from "react";
import speak from "./VoiceHelper";

function Chatbot({ language }) {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const askBot = () => {
    const q = question.toLowerCase();
    let reply = "";

    if (q.includes("மஞ்சள்") || q.includes("yellow")) {
      reply =
        language === "english"
          ? "Yellow leaves may be due to nutrient deficiency."
          : "மஞ்சள் இலைகள் சத்து குறைவால் ஏற்படலாம்.";
    }

    else if (q.includes("பூச்சி") || q.includes("pest")) {
      reply =
        language === "english"
          ? "Use neem oil spray and remove damaged leaves."
          : "வேப்பெண்ணெய் தெளித்து பாதிக்கப்பட்ட இலைகளை அகற்றவும்.";
    }

    else if (q.includes("தக்காளி") || q.includes("tomato")) {
      reply =
        language === "english"
          ? "Tomato plant needs sunlight and water."
          : "தக்காளி செடிக்கு சூரியஒளி மற்றும் தண்ணீர் தேவை.";
    }

    else {
      reply =
        language === "english"
          ? "Ask about crop, disease or pests."
          : "பயிர், நோய் அல்லது பூச்சி பற்றி கேளுங்கள்.";
    }

    setAnswer(reply);
    speak(reply, language);
  };

  return (
    <div>
      <h2>🤖 Chatbot</h2>

      <input
        type="text"
        placeholder="Ask Question"
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
      />

      <br /><br />

      <button onClick={askBot}>Ask</button>

      <h3>{answer}</h3>
    </div>
  );
}

export default Chatbot;