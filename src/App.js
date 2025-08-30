import React from "react";
import { Routes, Route } from "react-router-dom";

// Components
import Navbar from "./components/NavBar";
import Footer from "./components/Footer";

// Pages
import Home from "./pages/Home";
import SurveyForm from "./pages/SurveyForm";
import Responses from "./pages/Responses";
import Admin from "./pages/Admin";
import NotFound from "./pages/NotFound";


function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/survey" element={<SurveyForm />} />
          <Route path="/responses" element={<Responses />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
