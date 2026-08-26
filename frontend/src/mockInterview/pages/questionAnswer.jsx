import React,{ useState} from 'react'
import useMock from '../hooks/useMock'
import { useNavigate } from 'react-router'
import "../style/questionAnswer.css"
// import VoicePlayer from '../../components/voicePlayer'
// import VoiceRecorder from '../../components/voiceRecorder'

const QuestionAnswer = () => {
   const navigate=useNavigate()

   
    const {question,setAnswer,answer,sendAnswerToMockApi,mockInterviewId,loading,score,feedback,interviewCompleted,stopAllowed,showLoadingMsg,finishInterview,interviewType}=useMock()


    
    const [showInterviewCompleteMsg, setShowInterviewCompleteMsg] = useState(false)


    const handleSubmitAnswer=()=>{
        
          sendAnswerToMockApi({answer,mockInterviewId,question})
       
    }

    const handleStopInterview=()=>{

        setShowInterviewCompleteMsg(true)
          //  setInterviewCompleted(true)
    }

    const handleResult=async()=>{
        finishInterview({mockInterviewId})
        navigate("/mock/text/result")
    }

   if(loading) {

    return (
      <div className="loading-screen">
        <div className="loader"></div>
        <h2>Generating your interview question...</h2>
        <p>Please wait a moment.</p>
      </div>
    );
    
  }

  if(showLoadingMsg){
    return(
    <div className="loading-screen">
        <div className="loader"></div>
        <h2> Evaluating your answer...</h2>
        <p>and Preparing a next question....</p>
      </div>
    )
  }

if (interviewCompleted ||showInterviewCompleteMsg) {
    return (
       <div className="complete-container">

    <style>{`
        .complete-container {
            min-height: 100vh;
            width: 100%;

            display: flex;
            justify-content: center;
            align-items: center;

            padding: 30px;

            background:
                radial-gradient(
                    circle at top left,
                    rgba(99, 102, 241, 0.25),
                    transparent 35%
                ),
                radial-gradient(
                    circle at bottom right,
                    rgba(139, 92, 246, 0.2),
                    transparent 35%
                ),
                linear-gradient(
                    135deg,
                    #0f172a,
                    #172033,
                    #111827
                );

            color: white;
        }


        .complete-card {
            width: 100%;
            max-width: 700px;

            padding: 50px 45px;

            text-align: center;

            background: rgba(30, 41, 59, 0.9);

            border: 1px solid rgba(148, 163, 184, 0.2);

            border-radius: 25px;

            box-shadow:
                0 25px 60px rgba(0, 0, 0, 0.45),
                0 0 40px rgba(99, 102, 241, 0.12);

            backdrop-filter: blur(15px);

            animation: completeCardAppear 0.6s ease;
        }


        .complete-card h1 {
            margin: 0 0 30px;

            font-size: 36px;

            font-weight: 800;

            color: #ffffff;
        }


        .complete-card p {
            margin: 15px 0;

            font-size: 17px;

            line-height: 1.7;

            color: #cbd5e1;
        }


        .complete-card h3 {
            margin-top: 35px;

            margin-bottom: 20px;

            font-size: 20px;

            color: #a5b4fc;
        }


        .complete-card button {
            width: 220px;

            padding: 15px 25px;

            border: none;

            border-radius: 12px;

            background: linear-gradient(
                135deg,
                #6366f1,
                #8b5cf6
            );

            color: white;

            font-size: 18px;

            font-weight: 700;

            cursor: pointer;

            transition: all 0.3s ease;

            box-shadow:
                0 8px 20px rgba(99, 102, 241, 0.3);
        }


        .complete-card button:hover {
            transform: translateY(-3px) scale(1.02);

            box-shadow:
                0 12px 30px rgba(99, 102, 241, 0.5);
        }


        .complete-card button:active {
            transform: scale(0.97);
        }


        @keyframes completeCardAppear {

            from {
                opacity: 0;
                transform: translateY(25px) scale(0.97);
            }

            to {
                opacity: 1;
                transform: translateY(0) scale(1);
            }

        }


        @media (max-width: 600px) {

            .complete-container {
                padding: 20px;
            }

            .complete-card {
                padding: 35px 25px;
            }

            .complete-card h1 {
                font-size: 28px;
            }

            .complete-card p {
                font-size: 15px;
            }

            .complete-card h3 {
                font-size: 18px;
            }

            .complete-card button {
                width: 100%;
            }

        }
    `}</style>


    <div className="complete-card">

        <h1>🎉 Interview Completed!</h1>

        <p>
            Thank you for completing your AI Mock Interview.
        </p>

        <p>
            Your responses have been successfully evaluated.
        </p>

        <p>
            We are preparing your detailed performance report with
            scores, personalized feedback, and improvement suggestions.
        </p>

        <h3>
            If you want to see your result...
        </h3>

        <button onClick={handleResult}>
            View Result →
        </button>

    </div>

</div>
    );
}

  return (
    
    <div className="question-page">

      <div className="interview-card">

        <div className="top-section">

          <div>
            <h1>🤖 AI Mock Interview</h1>
            <p>Software Engineer Interview</p>
          </div>

          <div className="question-number">
            Question
          </div>

        </div>

        <div className="progress-bar">
          <div className="progress"></div>
        </div>

        <div className="question-card">

          <h2>Interview Question</h2>

          <p>{question}</p>

        </div>
     
        <div className="answer-section">

          <h2>Your Answer</h2>
     {(interviewType==="Text-Text" || interviewType==="Voice-Text")?(
       <textarea
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Write your answer here..."
          />
     ):
     (
        console.log("")
     )
     
     
     }
     
          <button
            className="submit-btn"
            onClick={handleSubmitAnswer}
          >
            Submit Answer
          </button>

        

        {stopAllowed && (
            <button className="submit-btn"
            onClick={handleStopInterview} >
                Stop Interview
            </button>
        )
        }
</div>
        {(score || feedback) && (

          <div className="evaluation">

            <div className="score-card">

              <h3>⭐ Score </h3>

              <h1>{score}/10</h1>

            </div>

            <div className="feedback-card">

              <h3>💡 AI Feedback</h3>

              <p>{feedback}</p>

            </div>

          </div>

        )}

      </div>

    </div>
  );
}

export default QuestionAnswer
