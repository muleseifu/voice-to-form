import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/Home.jsx";
import FillingForm from "./components/FillingForm.jsx";

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white text-gray-800">
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/FillingForm" element={<FillingForm />} />
        </Routes>
      </Router>
    </div>
  );
}
