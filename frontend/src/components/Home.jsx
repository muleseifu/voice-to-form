import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import VoiceInputButton from "./VoiceInputButton.jsx";



export default function Home() {
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [listening, setListening] = useState(false);
  const [buttonText, setButtonText] = useState("Start Listening");
  const focusedFieldRef = useRef(null);
  const recognitionRef = useRef(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
  };

  const setFocusedField = (field) => {
    focusedFieldRef.current = field;
  };

  const startListening = () => {
    if (listening) {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      setListening(false);
      setButtonText("Start Listening");
      return;
    }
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



      if (focusedFieldRef.current) {
        setFormData((prev) => ({ ...prev, [focusedFieldRef.current]: transcript }));
      }
      setListening(false);
      setButtonText("Start Listening");
    };
    recognition.onend = () => {
      setListening(false);
      setButtonText("Start Listening");
    };
    recognition.onerror = () => {
      setListening(false);
      setButtonText("Start Listening");
    };
    recognitionRef.current = recognition;
    setListening(true);
    setButtonText("Listening...");
    recognition.start();
  };

  return (
    <div>
      {/* Voice Button */}
      <button
        type="button"
        className="fixed top-6 right-8 z-50 bg-indigo-600 text-white px-5 py-3 rounded-full shadow-lg hover:bg-indigo-700 transition cursor-pointer"
        style={{ minWidth: 48 }}
        onClick={startListening}
      >
        <span role="img" aria-label="microphone">🎤</span> {buttonText}
      </button>

      {/* 🔹 Intro Section */}
      <section className="text-center py-16 px-6">
        <h1 className="text-4xl font-extrabold text-indigo-600 mb-4">
          Voice-to-Form
        </h1>
        <p className="text-lg max-w-2xl mx-auto mb-6">
          Fill out forms effortlessly with your voice. Our AI-powered assistant
          helps you save time, improve accuracy, and make form filling accessible for everyone.
        </p>

        <ul className="space-y-2 mb-6 text-gray-700">
          <li>🎙️ Speak instead of typing</li>
          <li>⚡ Fast and accurate AI assistance</li>
          <li>♿ Accessibility-friendly</li>
          <li>📄 Works with multiple form types</li>
        </ul>

        <Link
          to="/FillingForm"
          className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-xl shadow-md hover:bg-indigo-700 transition"
        >
          Start Filling Now
        </Link>
      </section>

      {/* 🔹 Demo Form Section */}
      <section className="bg-white rounded-2xl shadow-lg p-8 max-w-lg mx-auto mb-16">
        <h2 className="text-2xl font-semibold text-indigo-600 mb-4">
          Demo Form
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            onFocus={() => setFocusedField("name")}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            onFocus={() => setFocusedField("email")}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
          />
          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            Submit
          </button>
        </form>
      </section>
    </div>
  );
}