import React from 'react'
import useMock from '../hooks/useMock'
import "../style/CompleteMock.css"
import Navbar from '../../components/Navbar'

const CompleteMock = () => {

  const { showoverAllMockInterview ,loading,overAllfeedback,overallScore} = useMock()

  if (loading) {
    return (
      <div className="loading">
        Loading Interview Report...
      </div>
    )
  }

  return (<>
  <Navbar/>
    <div className="mock-container">

      <div className="header-card">
        <h1>🎯 Interview Report</h1>
       
       
        <div className="info-box">

          <div className="info-item">
            <span>Interview Type</span>
            <h3>{showoverAllMockInterview.InterviewType}</h3>
          </div>

          <div className="info-item">
            <span>Difficulty</span>
            <h3>{showoverAllMockInterview.Difficulty}</h3>
          </div>

        </div>
      </div>


      <h2 className="section-title">
        Question Analysis
      </h2>


      <div className="questions-container">

        {showoverAllMockInterview?.questions?.map((item,index)=>(

          <div className="question-card" key={index}>

            <h3>
              Question {index + 1}
            </h3>


            <div className="field">
              <label>Question</label>
              <p>{item.question}</p>
            </div>


            <div className="field">
              <label>Your Answer</label>
              <p>{item.answer}</p>
            </div>


            <div className="score-feedback">

              <div className="score">
                <label>Score</label>
                <h2>
                  {item.scores}/10
                </h2>
              </div>


              <div className="feedback">
                <label>Feedback</label>
                <p>
                  {item.feedback}
                </p>
              </div>

            </div>


          </div>

        ))}

      </div>



      <div className="overall-card">

        <h2>Overall Performance</h2>

        <div className="overall-score">
          <span>
            Overall Score
          </span>

          <h1>
            {overallScore}/10
          </h1>
        </div>


        <div className="overall-feedback">

          <h3>
            Overall Feedback
          </h3>

          <p>
            {overAllfeedback}
          </p>

        </div>


      </div>


    </div>
    </>
  )
}

export default CompleteMock