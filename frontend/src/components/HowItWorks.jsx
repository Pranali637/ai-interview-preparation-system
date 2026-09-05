import React, { useState } from "react";
import "../interview/styles/HowItWorks.css";

const steps = [
  {
    number: "01",
    title: "Choose your interview",
    description:
      "Select the interview type, difficulty and preferred interaction mode based on the role you want to prepare for.",
    tag: "SETUP",
    preview: "Configure your interview",
    details: ["Technical", "HR / Behavioral", "Easy / Medium / Hard"],
  },
  {
    number: "02",
    title: "Meet your AI interviewer",
    description:
      "Start a realistic interview session where AI takes the role of your interviewer and guides the conversation.",
    tag: "AI INTERVIEWER",
    preview: "AI Interviewer is ready",
    details: ["Personalized questions", "Natural conversation", "Adaptive flow"],
  },
  {
    number: "03",
    title: "Answer questions",
    description:
      "Respond naturally using text or voice. Focus on explaining your thoughts just like you would in a real interview.",
    tag: "LIVE SESSION",
    preview: "Your response",
    details: ["Text input", "Voice input", "Voice + text"],
  },
  {
    number: "04",
    title: "Get AI evaluation",
    description:
      "Your responses are analyzed by AI to evaluate quality, relevance, communication and overall performance.",
    tag: "AI ANALYSIS",
    preview: "Analyzing your response",
    details: ["Answer quality", "Score", "AI feedback"],
  },
  {
    number: "05",
    title: "Improve & repeat",
    description:
      "Review your performance, identify weak areas and practice again to continuously improve your interview skills.",
    tag: "IMPROVEMENT",
    preview: "Performance improved",
    details: ["Detailed report", "Strengths & weaknesses", "Practice again"],
  },
];

const HowItWorks = () => {
  const [activeStep, setActiveStep] = useState(0);

  const currentStep = steps[activeStep];

  return (
    <section className="how-it-works" id="how-it-works">

      <div className="hiw-background-glow hiw-glow-one"></div>
      <div className="hiw-background-glow hiw-glow-two"></div>

      <div className="hiw-container">

        {/* HEADER */}
        <div className="hiw-header">
          <span className="hiw-label">
            HOW IT WORKS
          </span>

          <h2>
            From preparation
            <br />
            to <span>interview ready.</span>
          </h2>

          <p>
            A simple interview journey powered by AI.
            Practice, get evaluated, understand your mistakes,
            and improve with every attempt.
          </p>
        </div>

        {/* MAIN WORKFLOW */}
        <div className="hiw-workflow">

          {/* LEFT STEPS */}
          <div className="hiw-steps">

            <div className="steps-line"></div>

            {steps.map((step, index) => (
              <button
                key={step.number}
                className={`hiw-step ${
                  activeStep === index ? "active" : ""
                }`}
                onClick={() => setActiveStep(index)}
              >

                <div className="step-number">
                  {step.number}
                </div>

                <div className="step-content">
                  <span>{step.tag}</span>
                  <h3>{step.title}</h3>
                </div>

                <div className="step-arrow">
                  →
                </div>

              </button>
            ))}

          </div>

          {/* RIGHT PREVIEW */}
          <div className="hiw-preview">

            <div className="preview-glow"></div>

            <div className="preview-top">
              <div className="preview-status">
                <span></span>
                AI INTERVIEW PLATFORM
              </div>

              <div className="preview-counter">
                {String(activeStep + 1).padStart(2, "0")} / 05
              </div>
            </div>

            <div className="preview-main">

              <span className="preview-label">
                {currentStep.tag}
              </span>

              <h3>
                {currentStep.preview}
              </h3>

              <p>
                {currentStep.description}
              </p>

              <div className="preview-details">

                {currentStep.details.map((detail, index) => (
                  <div
                    className="preview-detail"
                    key={index}
                  >
                    <span className="detail-check">✓</span>
                    {detail}
                  </div>
                ))}

              </div>

            </div>

            {/* FAKE AI INTERFACE */}
            <div className="preview-interface">

              <div className="interface-header">
                <div className="interface-user">
                  <div className="interface-avatar">
                    AI
                  </div>

                  <div>
                    <strong>AI Interviewer</strong>
                    <small>
                      <span></span>
                      Active
                    </small>
                  </div>
                </div>

                <div className="interface-menu">
                  •••
                </div>
              </div>

              <div className="interface-body">

                <div className="interface-message">
                  <span className="message-label">
                    AI QUESTION
                  </span>

                  <p>
                    Tell me about a challenging project
                    you worked on and how you solved it.
                  </p>
                </div>

                <div className="interface-wave">

                  <div className="wave-icon">
                    🎙
                  </div>

                  <div className="wave-bars">
                    <i></i>
                    <i></i>
                    <i></i>
                    <i></i>
                    <i></i>
                    <i></i>
                    <i></i>
                    <i></i>
                    <i></i>
                    <i></i>
                    <i></i>
                    <i></i>
                  </div>

                  <span>Listening</span>

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* BOTTOM JOURNEY */}
        <div className="hiw-bottom">

          <div className="journey-item">
            <strong>01</strong>
            <span>Practice</span>
          </div>

          <div className="journey-line"></div>

          <div className="journey-item">
            <strong>02</strong>
            <span>Get Feedback</span>
          </div>

          <div className="journey-line"></div>

          <div className="journey-item">
            <strong>03</strong>
            <span>Improve</span>
          </div>

          <div className="journey-line"></div>

          <div className="journey-item">
            <strong>∞</strong>
            <span>Repeat</span>
          </div>

        </div>

      </div>

    </section>
  );
};

export default HowItWorks;