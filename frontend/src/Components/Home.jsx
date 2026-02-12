import React from "react";
import { Link } from "react-router-dom";
import Chatbot from "./Chatbot";

import {
  FaHome,
  FaTools,
  FaUsers,
  FaInfoCircle,
  FaSignInAlt,
  FaBug,
  FaLightbulb,
  FaRecycle,
  FaUniversity,
  FaUserTie,
} from "react-icons/fa";
import "./styles.css";

export default function Home() {
  return (
    <div className="fade-in">
      {/* Navbar */}
      <nav className="navbar-min">
        <div className="navbar-inner">
          <div className="text-2xl font-bold text-blue-700">CityConnect</div>
          <div className="navbar-links">
            <Link to="/" className="navbar-link">
              <FaHome /> Home
            </Link>
            <a href="#solutions" className="navbar-link">
              <FaTools /> Solutions
            </a>
            <a href="#community" className="navbar-link">
              <FaUsers /> Community
            </a>
            <a href="#about" className="navbar-link">
              <FaInfoCircle /> About
            </a>
          </div>
          <div className="flex gap-2">
            <Link
              to="/login"
              className="btn btn-primary flex items-center gap-1"
            >
              <FaSignInAlt /> Login
            </Link>
            <Link
              to="/register"
              className="btn btn-secondary flex items-center gap-1"
            >
              Register
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="landing-hero">
        <div className="landing-wrap center">
          <h1>Welcome to CityConnect</h1>
          <p>
            Transparent civic engagement, problem reporting, and issue resolution
          </p>
        </div>
      </section>

      {/* Solutions Section */}
      <section id="solutions" className="landing-section">
        <div className="landing-wrap">
          <h2 className="text-2xl font-semibold center mb-10">
            Solutions Delivered
          </h2>
          <div className="feature-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <FaBug />
              </div>
              <h3 className="font-semibold mb-2">Potholes Fixed</h3>
              <p className="landing-muted">
                Over 3,000 road issues resolved across the city.
              </p>
            </div>
            <div
              className="feature-card"
            >
              <div
                className="feature-icon"
                style={{ background: "#fff7ed", color: "#d97706" }}
              >
                <FaLightbulb />
              </div>
              <h3 className="font-semibold mb-2">Streetlights Repaired</h3>
              <p className="landing-muted">
                More than 5,000 lights fixed to ensure safer nights.
              </p>
            </div>
            <div
              className="feature-card"
            >
              <div
                className="feature-icon"
                style={{ background: "#ecfdf5", color: "#059669" }}
              >
                <FaRecycle />
              </div>
              <h3 className="font-semibold mb-2">Waste Managed</h3>
              <p className="landing-muted">
                10,000+ garbage complaints cleared efficiently.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section
        id="community"
        className="landing-section"
        style={{ background: "#f8fafc" }}
      >
        <div className="landing-wrap">
          <h2 className="text-2xl font-semibold center mb-10">Our Community</h2>
          <div
            className="landing-grid"
            style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}
          >
            <div className="landing-card">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <FaUniversity className="text-blue-600" /> Top Authorities
              </h3>
              <ul className="clean-list">
                <li>
                  <span className="bullet-dot" /> Municipal Corporation of
                  Bangalore
                </li>
                <li>
                  <span className="bullet-dot" /> Delhi Jal Board
                </li>
                <li>
                  <span className="bullet-dot" /> Pune Smart City Authority
                </li>
              </ul>
            </div>
            <div className="landing-card">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <FaUserTie className="text-green-600" /> Top Contributors
              </h3>
              <ul className="clean-list">
                <li>
                  <span className="bullet-dot" /> Ravi Sharma – 120 complaints
                  resolved
                </li>
                <li>
                  <span className="bullet-dot" /> Asha Mehta – 95 complaints
                  resolved
                </li>
                <li>
                  <span className="bullet-dot" /> Neha Singh – 85 complaints
                  resolved
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="landing-section">
        <div className="landing-wrap">
          <h2 className="text-2xl font-semibold mb-4">About Us</h2>
          <p className="landing-muted">
            CityConnect is a civic-tech platform that enables citizens to report
            issues, track their resolution, and collaborate with authorities. Our
            mission is to create transparent governance, empower communities, and
            ensure that everyday problems are solved quickly and efficiently.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="bg-white border-t py-4 center"
        style={{ color: "#6b7280" }}
      >
        © {new Date().getFullYear()} CityConnect. All rights reserved.
      </footer>

      {/* Floating Chatbot */}
      <Chatbot />
    </div>
  );
}
