import React, { useEffect } from "react";
import useMock from "../hooks/useMock.js";
import { useInterview } from "../../features/interview/hooks/useInterview.js";
import { useNavigate } from "react-router-dom";
import useVoice from "../voiceService/hooks/useVoice.js";
import "../style/TextStartQuestion.css";
import Navbar from "../../components/Navbar.jsx";

const TextStartQuestion = () => {
  const { InterviewStart } = useVoice();

  const {
    interviewReportId,
    setInterviewReportId,
    difficulty,
    setDifficulty,
    interviewType,
    setInterviewType,
    startMockInterview,
    loading,
  } = useMock();

  const { reports, getAllReports } = useInterview();

  const navigate = useNavigate();

  useEffect(() => {
    getAllReports();
  }, []);

  const handleStart = async () => {
    if (!difficulty || !interviewType || !interviewReportId) {
      return alert("Please fill all fields.");
    }

    if (
      interviewType === "Voice-Text" ||
      interviewType === "Text-Voice" ||
      interviewType === "Voice-Voice"
    ) {
      await InterviewStart({
        Difficulty: difficulty,
        InterviewType: interviewType,
        InterviewReportId: interviewReportId,
      });

      console.log("Going Voice Page");

      navigate("/mock/voice");
    } else {
      await startMockInterview({
        Difficulty: difficulty,
        InterviewType: interviewType,
        InterviewReportId: interviewReportId,
      });

      navigate("/mock/text");
    }
  };

  return (
    <>
      <Navbar />

      <main className="mock-page">

        {/* Background */}
        <div className="mock-bg-grid"></div>

        <div className="mock-bg-glow mock-bg-glow-1"></div>
        <div className="mock-bg-glow mock-bg-glow-2"></div>


        <div className="mock-container">

          {/* =========================================
              LEFT SIDE
          ========================================= */}

          <section className="mock-left">

            <div className="mock-label">
              <span></span>
              AI MOCK INTERVIEW
            </div>

            <h1>
              Get ready for your
              <br />
              <span>real interview.</span>
            </h1>

            <p className="mock-description">
              Set up your interview in just three simple steps.
              Choose your report, difficulty and preferred
              interview mode.
            </p>


            <div className="simple-steps">

              <div className="simple-step">

                <div className="step-icon">
                  1
                </div>

                <div>
                  <strong>
                    Choose your report
                  </strong>

                  <p>
                    We'll use your selected report to personalize
                    the interview.
                  </p>
                </div>

              </div>


              <div className="simple-step">

                <div className="step-icon">
                  2
                </div>

                <div>
                  <strong>
                    Set the difficulty
                  </strong>

                  <p>
                    Start easy or challenge yourself with hard
                    questions.
                  </p>

                </div>

              </div>


              <div className="simple-step">

                <div className="step-icon">
                  3
                </div>

                <div>
                  <strong>
                    Choose how to practice
                  </strong>

                  <p>
                    Take your interview using text or voice.
                  </p>

                </div>

              </div>

            </div>

          </section>


          {/* =========================================
              RIGHT SIDE
          ========================================= */}

          <section className="mock-card">

            <div className="card-heading">

              <div>
                <h2>
                  Set up your interview
                </h2>

                <p>
                  Choose your preferences before you begin.
                </p>
              </div>

              <div className="ai-symbol">
                ✦
              </div>

            </div>


            {/* =====================================
                STEP 1
            ===================================== */}

            <div className="setup-section">

              <div className="section-title">

                <span className="section-number">
                  1
                </span>

                <div>
                  <h3>
                    Choose your interview report
                  </h3>

                  <p>
                    Select the role you want to practice for.
                  </p>
                </div>

              </div>


              <div className="select-box">

                <select
                  value={interviewReportId}
                  onChange={(e) =>
                    setInterviewReportId(e.target.value)
                  }
                >

                  <option value="">
                    Select an interview report
                  </option>

                  {reports &&
                    reports.map((report) => (
                      <option
                        key={report._id}
                        value={report._id}
                      >
                        {report.jobRole} • Match{" "}
                        {report.matchScore}%
                      </option>
                    ))}

                </select>

                <span>
                  ↓
                </span>

                <div>
                  <p>If you dont have any Interview Report</p>
                  <button onClick={()=>navigate("/Features")}>Generate Interview Report</button>
                </div>

              </div>

            </div>


            {/* =====================================
                STEP 2
            ===================================== */}

            <div className="setup-section">

              <div className="section-title">

                <span className="section-number">
                  2
                </span>

                <div>
                  <h3>
                    Choose difficulty
                  </h3>

                  <p>
                    How challenging should your questions be?
                  </p>
                </div>

              </div>


              <div className="difficulty-row">

                <button
                  type="button"
                  className={
                    difficulty === "easy"
                      ? "difficulty selected"
                      : "difficulty"
                  }
                  onClick={() =>
                    setDifficulty("easy")
                  }
                >
                  <span className="difficulty-dot"></span>

                  <div>
                    <strong>Easy</strong>
                    <small>Build confidence</small>
                  </div>

                  {difficulty === "easy" && (
                    <span className="selected-check">
                      ✓
                    </span>
                  )}
                </button>


                <button
                  type="button"
                  className={
                    difficulty === "medium"
                      ? "difficulty selected"
                      : "difficulty"
                  }
                  onClick={() =>
                    setDifficulty("medium")
                  }
                >
                  <span className="difficulty-dot"></span>

                  <div>
                    <strong>Medium</strong>
                    <small>Interview level</small>
                  </div>

                  {difficulty === "medium" && (
                    <span className="selected-check">
                      ✓
                    </span>
                  )}
                </button>


                <button
                  type="button"
                  className={
                    difficulty === "hard"
                      ? "difficulty selected"
                      : "difficulty"
                  }
                  onClick={() =>
                    setDifficulty("hard")
                  }
                >
                  <span className="difficulty-dot"></span>

                  <div>
                    <strong>Hard</strong>
                    <small>Challenge yourself</small>
                  </div>

                  {difficulty === "hard" && (
                    <span className="selected-check">
                      ✓
                    </span>
                  )}
                </button>

              </div>

            </div>


            {/* =====================================
                STEP 3
            ===================================== */}

            <div className="setup-section">

              <div className="section-title">

                <span className="section-number">
                  3
                </span>

                <div>
                  <h3>
                    Choose interview mode
                  </h3>

                  <p>
                    Select how you want to interact with the AI.
                  </p>
                </div>

              </div>


              <div className="mode-list">

                {/* TEXT → TEXT */}

                <button
                  type="button"
                  className={
                    interviewType === "Text-Text"
                      ? "mode selected"
                      : "mode"
                  }
                  onClick={() =>
                    setInterviewType("Text-Text")
                  }
                >

                  <div className="mode-symbol">
                    T
                  </div>

                  <div className="mode-info">

                    <strong>
                      Text → Text
                    </strong>

                    <span>
                      Type your answers
                    </span>

                  </div>

                  {interviewType === "Text-Text" && (
                    <div className="mode-check">
                      ✓
                    </div>
                  )}

                </button>


                {/* TEXT → VOICE */}

                <button
                  type="button"
                  className={
                    interviewType === "Text-Voice"
                      ? "mode selected"
                      : "mode"
                  }
                  onClick={() =>
                    setInterviewType("Text-Voice")
                  }
                >

                  <div className="mode-symbol">
                    T
                  </div>

                  <div className="mode-info">

                    <strong>
                      Text → Voice
                    </strong>

                    <span>
                      AI speaks, you type
                    </span>

                  </div>

                  {interviewType === "Text-Voice" && (
                    <div className="mode-check">
                      ✓
                    </div>
                  )}

                </button>


                {/* VOICE → TEXT */}

                <button
                  type="button"
                  className={
                    interviewType === "Voice-Text"
                      ? "mode selected"
                      : "mode"
                  }
                  onClick={() =>
                    setInterviewType("Voice-Text")
                  }
                >

                  <div className="mode-symbol">
                    ♪
                  </div>

                  <div className="mode-info">

                    <strong>
                      Voice → Text
                    </strong>

                    <span>
                      Speak your answers
                    </span>

                  </div>

                  {interviewType === "Voice-Text" && (
                    <div className="mode-check">
                      ✓
                    </div>
                  )}

                </button>


                {/* VOICE → VOICE */}

                <button
                  type="button"
                  className={
                    interviewType === "Voice-Voice"
                      ? "mode selected"
                      : "mode"
                  }
                  onClick={() =>
                    setInterviewType("Voice-Voice")
                  }
                >

                  <div className="mode-symbol">
                    🎙
                  </div>

                  <div className="mode-info">

                    <strong>
                      Voice → Voice
                    </strong>

                    <span>
                      Natural AI conversation
                    </span>

                  </div>

                  {interviewType === "Voice-Voice" && (
                    <div className="mode-check">
                      ✓
                    </div>
                  )}

                </button>

              </div>

            </div>


            {/* =====================================
                START
            ===================================== */}

            <button
              className="start-button"
              onClick={handleStart}
              disabled={loading}
            >

              {loading ? (
                <>
                  <span className="loading-spinner"></span>
                  Starting your interview...
                </>
              ) : (
                <>
                  Start Interview
                  <span>→</span>
                </>
              )}

            </button>


            <p className="start-hint">
              Select all three options above to begin
            </p>

          </section>

        </div>

      </main>
    </>
  );
};

export default TextStartQuestion;