// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Work from "./components/Work";
import Services from "./components/Services";
import About from "./components/About";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import PortfolioPage from "./components/PortfolioPage";
import BackToTop from "./components/BackToTop";

const App = () => {
  return (
    <Router>
      <Navbar />
      {/* Reserve space for the fixed navbar */}
      <main className="nav-spacer">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Header />
                <About />
                <Services />
                <Work />
                <Contact />
                {/* Footer removed from here; now shown globally below */}
              </>
            }
          />
          <Route path="/portfolio" element={<PortfolioPage />} />
        </Routes>
      </main>
      {/* Global footer for all routes */}
      <Footer />
      <BackToTop />
    </Router>
  );
};

export default App;
