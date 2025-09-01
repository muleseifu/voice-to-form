import React, { useState } from "react";

export default function VoiceInputButton({ onVoiceResult }) {
  const [listening, setListening] = useState(false);

  const startListening = () => {
    if (!("webkitSpeechRecognition" in window || "SpeechRecognition" in window)) {
      alert("Speech Recognition API not supported in this browser.");
      return;
    }
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      if (onVoiceResult) onVoiceResult(transcript);
      setListening(false);
    };
    recognition.onend = () => setListening(false);
    recognition.onerror = () => setListening(false);
    setListening(true);
    recognition.start();
  };

  return (
    <button
      type="button"
      onClick={startListening}
      className="fixed top-6 right-8 z-50 bg-indigo-600 text-white px-5 py-3 rounded-full shadow-lg hover:bg-indigo-700 transition"
      style={{ minWidth: 48 }}
      disabled={listening}
    >
      <span role="img" aria-label="microphone">🎤</span>
      {listening ? "Listening..." : "Voice Fill"}
    </button>
  );
}
