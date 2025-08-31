import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/Home.jsx";
import FillingForm from "./components/FillingForm.jsx";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/FillingForm" element={<FillingForm />} />
      </Routes>
    </Router>
  );
}
