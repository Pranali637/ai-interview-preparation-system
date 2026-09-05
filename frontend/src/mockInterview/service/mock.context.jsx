import { createContext ,Children,useState } from "react";


export const mockContext=createContext()
export const MockProvider=({children})=>{

const [question, setQuestion] = useState("")
    const [interviewReportId, setInterviewReportId] = useState("")
     const [difficulty, setDifficulty] = useState("")
     const [mockInterviewId, setMockInterviewId] = useState("")
     const [interviewType,setInterviewType] = useState("Text-Text")
     const [loading, setLoading] = useState(false)
     const [answer, setAnswer] = useState("")
     const [score, setScore] = useState(null)
     const [feedback, setFeedback] = useState("")
      
     const [stopAllowed, setStopAllowed] = useState(false)

     const [interviewCompleted, setInterviewCompleted] = useState(false)

     const [overallScore, setOverallScore] = useState(0)

     const [overAllfeedback, setOverAllfeedback] = useState("")

     const [showoverAllMockInterview, setShowOverAllMockInterview] = useState({})

     const [showLoadingMsg, setShowLoadingMsg] = useState(false)
    const [jobRole, setJobRole] = useState("")
    const [aim, setAim] = useState("")
   

    // const [interviewMode,setInterviewMode]=useState("Text-Text");
    return(
        <mockContext.Provider value={{question, setQuestion,interviewReportId, setInterviewReportId,loading, setLoading,mockInterviewId, setMockInterviewId,difficulty, setDifficulty,interviewType, setInterviewType,answer, setAnswer,score, setScore,feedback, setFeedback,stopAllowed, setStopAllowed,interviewCompleted, setInterviewCompleted,overallScore, setOverallScore,overAllfeedback, setOverAllfeedback,showoverAllMockInterview, setShowOverAllMockInterview,showLoadingMsg, setShowLoadingMsg,jobRole, setJobRole,aim, setAim}}>
        {children}
        </mockContext.Provider>
    )

}
