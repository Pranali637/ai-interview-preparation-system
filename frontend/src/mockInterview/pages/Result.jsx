import React from "react";
import { useNavigate } from "react-router";
import useMock from "../hooks/useMock";
import "../style/Result.css";

const Result = () => {
  const navigate = useNavigate();

  const {
    loading,
    overAllfeedback,
    overallScore,
    mockInterviewId,
  } = useMock();

  const handleShowRecentMock = () => {
    navigate(`/mock/text/${mockInterviewId}`);
  };

  if (loading) {
    return (
      <div className="result-loading">
        <div className="result-loader"></div>
        <h2>Loading your interview result...</h2>
        <p>Preparing your performance report</p>
      </div>
    );
  }

  return (
    <div className="result-container">

      <div className="result-card">

        {/* Header */}

        <div className="result-header">

          <div className="success-icon">
            🎉
          </div>

          <h1>Interview Result</h1>

          <p>
            Your AI Mock Interview has been successfully evaluated.
          </p>

        </div>


        {/* Introduction */}

        <div className="result-introduction">

          <p>
            Thank you for completing your <strong>AI Mock Interview.</strong>
          </p>

          <p>
            Our AI system analyzed your answers and generated a detailed
            performance report containing your score, feedback, and
            improvement suggestions.
          </p>

        </div>


        {/* Score Section */}

        <div className="score-section">

          <p className="score-label">
            YOUR OVERALL SCORE
          </p>

          <div className="score-circle">

            <div className="score-value">
              {overallScore}
              <span>/10</span>
            </div>

          </div>

          <p className="score-message">
            Great effort! Keep practicing to improve your performance.
          </p>

        </div>


        {/* Feedback */}

        <div className="feedback-section">

          <div className="feedback-header">

            <span className="feedback-icon">
              💡
            </span>

            <h2>
              Overall Feedback
            </h2>

          </div>

          <p className="feedback-area">
            {overAllfeedback}
          </p>

        </div>


        {/* Button */}

        <button
          className="result-btn"
          onClick={handleShowRecentMock}
        >
          <span>View Detailed Report</span>
          <span className="arrow">→</span>
        </button>

      </div>

    </div>
  );
};

export default Result;