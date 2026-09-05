import React from "react";
import { useNavigate } from "react-router-dom";
import "../interview/styles/hero.css";

const Hero = () => {
  const navigate = useNavigate();

  const handleExplore = () => {
    const section = document.getElementById("how-it-works");

    if (section) {
      const navbarHeight = 70;
      const sectionTop =
        section.getBoundingClientRect().top +
        window.pageYOffset -
        navbarHeight;

      window.scrollTo({
        top: sectionTop,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="hero">

      <div className="hero-glow hero-glow-one"></div>
      <div className="hero-glow hero-glow-two"></div>
      <div className="hero-grid"></div>

      <div className="hero-container">

        <div className="hero-content">

          <div className="hero-badge">
            <span className="badge-dot"></span>
            AI-POWERED INTERVIEW PREPARATION
          </div>

          <h1>
            Your Next Interview.
            <br />
            <span>Powered by AI.</span>
          </h1>

          <p className="hero-description">
            Practice realistic interviews with an AI interviewer,
            receive instant feedback, and improve your performance
            with every attempt.
          </p>

          <div className="hero-buttons">

            <button
              className="hero-primary-btn"
              onClick={() => navigate("/mockInterview")}
            >
              Start Mock Interview
              <span>→</span>
            </button>

            <button
              className="hero-secondary-btn"
              onClick={handleExplore}
            >
              Explore Platform
            </button>

          </div>

          <div className="hero-trust">

            <div className="trust-item">
              <strong>AI</strong>
              <span>Powered</span>
            </div>

            <div className="trust-line"></div>

            <div className="trust-item">
              <strong>4</strong>
              <span>Interview Modes</span>
            </div>

            <div className="trust-line"></div>

            <div className="trust-item">
              <strong>∞</strong>
              <span>Practice</span>
            </div>

          </div>

        </div>

        <div className="hero-visual">

          <div className="floating-orbit orbit-one"></div>
          <div className="floating-orbit orbit-two"></div>

          <div className="ai-card">

            <div className="ai-card-header">

              <div className="ai-profile">

                <div className="ai-avatar">
                  <span>AI</span>
                </div>

                <div>
                  <h3>AI Interviewer</h3>

                  <p>
                    <span className="online-dot"></span>
                    Online
                  </p>
                </div>

              </div>

              <div className="ai-menu">
                •••
              </div>

            </div>

            <div className="question-section">

              <span className="question-label">
                INTERVIEW QUESTION
              </span>

              <h2>
                Tell me about your most
                challenging project.
              </h2>

            </div>

            <div className="audio-section">

              <div className="audio-icon">
                🎙
              </div>

              <div className="wave">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
              </div>

              <span className="listening">
                Listening...
              </span>

            </div>

            <div className="ai-status">

              <div className="status-icon">
                ✦
              </div>

              <div>
                <span>
                  AI is analyzing your response
                </span>

                <small>
                  Real-time evaluation
                </small>
              </div>

              <div className="status-loader"></div>

            </div>

          </div>

          <div className="floating-score">

            <div className="score-circle">
              <span>92</span>
            </div>

            <div>
              <strong>Great Answer!</strong>
              <small>AI Score</small>
            </div>

          </div>

          <div className="floating-voice">

            <span className="voice-dot"></span>

            <div>
              <strong>Voice Interview</strong>
              <small>Active</small>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Hero;