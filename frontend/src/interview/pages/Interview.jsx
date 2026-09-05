import React, { useState,useEffect } from "react";
import "../styles/Interviews.scss";
import { useInterview } from "../../features/interview/hooks/useInterview";
import { useParams } from "react-router";
import { useNavigate } from "react-router-dom";
function Interview() {

const { report, loading ,getReportById} = useInterview();
const navigate=useNavigate()

const {id}=useParams()

useEffect(()=>{
if(id){
    getReportById(id)
}
},[id])


  const [activeTab, setActiveTab] = useState("behavioral");
  const [openAccordion, setOpenAccordion] = useState(null);

  
  

  
  // Safe defaults
  const techQuestions = report?.technicalQuestions || [];
  const behavioralQuestions =
    report?.behavioralQuestion || report?.behavioralQuestions || [];
  const prepPlan = report?.preparationPlan || [];

  const toggleAccordion = (index) => {
    setOpenAccordion(openAccordion === index ? null : index);
  };
  
  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setOpenAccordion(null);
  };

  if (loading) {
    return <h2>Loading...</h2>;
  }

  if (!report) {
    return <h2>No report found.</h2>;
  }

  
  return (
    <main className="interview-page">
      <div className="interview-container">

        {/* 1. LEFT SIDEBAR NAVIGATION */}
        <aside className="sidebar">
          <span className="sidebar-title">SECTIONS</span>
          <nav className="sidebar-nav">
            <button
              className={`nav-btn ${activeTab === "technical" ? "active" : ""}`}
              onClick={() => handleTabChange("technical")}
            >
              <span className="icon">&lt;/&gt;</span> Technical Questions
            </button>

            <button
              className={`nav-btn ${activeTab === "behavioral" ? "active" : ""}`}
              onClick={() => handleTabChange("behavioral")}
            >
              <span className="icon">💬</span> Behavioral Questions
            </button>

            <button
              className={`nav-btn ${activeTab === "roadmap" ? "active" : ""}`}
              onClick={() => handleTabChange("roadmap")}
            >
              <span className="icon">🚀</span> Preparation Road Map
            </button>
          </nav>
        </aside>

        {/* 2. MIDDLE MAIN CONTENT AREA */}
        <section className="main-content">
          <header className="content-header">
            <div>
              <span className="job-title-tag">{report.title}</span>
              <h2>
                {activeTab === "technical" && "Technical Questions"}
                {activeTab === "behavioral" && "Behavioral Questions"}
                {activeTab === "roadmap" && "Day-wise Preparation Roadmap"}
              </h2>
            </div>
            {activeTab !== "roadmap" && (
              <span className="badge">
                {(activeTab === "technical" ? techQuestions : behavioralQuestions).length} questions
              </span>
            )}
          </header>

          {/* QUESTIONS LIST TAB */}
          {(activeTab === "technical" || activeTab === "behavioral") && (
            <div className="accordion-container">
              {(activeTab === "technical" ? techQuestions : behavioralQuestions).map((item, index) => {
                const isOpen = openAccordion === index;
                return (
                  <div
                    key={index}
                    className={`accordion-item ${isOpen ? "open" : ""}`}
                  >
                    <div className="accordion-header" onClick={() => toggleAccordion(index)}>
                      <div className="question-wrapper">
                        <span className="q-badge">Q{index + 1}</span>
                        <p className="question-text">{item.question}</p>
                      </div>
                      <span className="chevron">{isOpen ? "▲" : "▼"}</span>
                    </div>

                    {isOpen && (
                      <div className="accordion-body">
                        {/* Interviewer Intention */}
                        <div className="detail-box intention-box">
                          <h4>🎯 Interviewer's Intention</h4>
                          <p>{item.intention}</p>
                        </div>

                        {/* Suggested Answer Approach */}
                        <div className="detail-box answer-box">
                          <h4>💡 How to Answer & Key Points</h4>
                          <p>{item.answer}</p>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* ROADMAP TAB */}
          {activeTab === "roadmap" && (
            <div className="roadmap-container">
              {prepPlan.map((planItem) => (
                <div key={planItem.day} className="day-card">
                  <div className="day-header">
                    <span className="day-badge">Day {planItem.day}</span>
                    <h3>{planItem.focus}</h3>
                  </div>
                  <ul className="task-list">
                    {planItem.tasks.map((task, taskIdx) => (
                      <li key={taskIdx} className="task-item">
                        <span className="check-icon">✓</span>
                        <span>{task}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* 3. RIGHT SIDEBAR ANALYTICS */}
        <aside className="analytics-sidebar">
          {/* Match Score Indicator */}
          <div className="score-section">
            <h3>MATCH SCORE</h3>
            <div className="circle-wrapper">
              <div
                className="score-circle"
                style={{
                  background: `conic-gradient(#22d3ee ${report.matchScore * 3.6}deg, #1d2638 0deg)`
                }}
              >
                <div className="score-inner">
                  <span className="score-number">{report.matchScore}</span>
                  <span className="score-percent">%</span>
                </div>
              </div>
            </div>
            <p className="score-label">
              {report.matchScore >= 80
                ? "Strong match for this role"
                : report.matchScore >= 60
                ? "Moderate match for this role"
                : "Needs preparation"}
            </p>
          </div>

          {/* Skill Gaps Breakdown */}
          <div className="skills-section">
            <h3>SKILL GAPS</h3>
            <div className="skills-list">
              {report.skillGap && report.skillGap.length > 0 ? (
                report.skillGap.map((gap, index) => (
                  <div
                    key={index}
                    className={`skill-card severity-${gap.severity ? gap.severity.toLowerCase() : "medium"}`}
                  >
                    <div className="skill-card-header">
                      <span className="skill-name">{gap.skill}</span>
                      <span className="severity-tag">{gap.severity}</span>
                    </div>
                  </div>
                ))
              ) : (
                <p className="no-skills">No critical skill gaps identified!</p>
              )}
            </div>
          </div>
        </aside>

      </div>
 <div className="report-actions">

  <button onClick={() => navigate("/Features")}>
    Go back
    <span>→</span>
  </button>

  <button onClick={() => navigate("/mockInterview")}>
    + Attend Interview
  </button>

</div>

     
    </main>
  );
  
}

export default Interview;