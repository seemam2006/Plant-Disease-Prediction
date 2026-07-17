const speak = (text, language) => {
  const msg = new SpeechSynthesisUtterance(text);

  msg.lang =
    language === "tamil"
      ? "ta-IN"
      : "en-US";

  window.speechSynthesis.speak(msg);
};

export default speak;