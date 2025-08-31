import { useState } from "react";
import { Link } from "react-router-dom";

export default function Home() {
  const [formData, setFormData] = useState({ name: "", email: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white text-gray-800">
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
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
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
