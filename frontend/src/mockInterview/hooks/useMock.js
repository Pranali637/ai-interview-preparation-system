import {useContext} from "react"
import { mockContext } from "../service/mock.context"
import {extractQuestionTextStart, sendAnswerToBackend,overallRseultFromBackend} from "../service/mock.api.js"

const useMock = () => {
    const context=useContext(mockContext)
    if(!context){
        throw new Error("useMock must be used within an mockProvider")
    }
    const {question, setQuestion,interviewReportId, loading, setLoading,mockInterviewId,difficulty, setDifficulty, setMockInterviewId,setInterviewReportId,setInterviewType,interviewType,setScore,score,setFeedback,answer,setAnswer,interviewCompleted, setInterviewCompleted,stopAllowed,feedback, setStopAllowed,overallScore, setOverallScore,overAllfeedback, setOverAllfeedback,showoverAllMockInterview, setShowOverAllMockInterview,showLoadingMsg, setShowLoadingMsg,audio, setAudio,isPlaying, setIsPlaying,isRecording, setIsRecording,microphoneStatus, setMicrophoneStatus,jobRole, setJobRole,aim, setAim
  }=context
     
  // const{reports}=useInterview()

const startMockInterview=async({ Difficulty,InterviewType,InterviewReportId})=>{
      setLoading(true)
      
      try{
      
       const response=await extractQuestionTextStart({ Difficulty,InterviewType,InterviewReportId})
        setQuestion(response.data.question)
       
       setMockInterviewId(response.data.mockInterviewId)
       setInterviewType(InterviewType)
       
      }
      catch(err){
       if(err.response){
    console.log(err.response.data);
    alert(err.response.data.message)
    
     }
  else if(err.request){
    alert("Unable to connect to the server")
  }
  else{
    alert(err.message)
  }
      }finally{
        setLoading(false)
      }
    }

const sendAnswerToMockApi=async({answer,mockInterviewId,question})=>{
   setShowLoadingMsg(true)
    try {
       
        const response=await sendAnswerToBackend({answer,mockInterviewId,question})
        setScore(response.data.score)
        setFeedback(response.data.feedback)
        setInterviewCompleted(response.data.interviewCompleted)
        setStopAllowed(response.data.stopAllowed)
           
        if(!(response.data.interviewCompleted)){
        setQuestion(response.data.nextquestion)
        setAnswer("")
        }
        
        
        // setInterviewCompleted(response.data.)
    } catch (err) {
    if(err.response){
    console.log(err.response.data);
    alert(err.response.data.message)
    }
  else if(err.request){
    alert("Unable to connect to the server")
  }
  else{
    alert(err.message)
  }
    
    }
    finally{
        setShowLoadingMsg(false)
    }
}

const finishInterview=async({mockInterviewId})=>{
    setLoading(true)
    try {
        const response=await overallRseultFromBackend({mockInterviewId})

        
        
        setOverallScore(response.result.response.overallScore)
        setOverAllfeedback(response.result.response.OverAllFeedback
)
        setShowOverAllMockInterview(response.result.response)
        console.log("from hook:",response.result);
        
    } catch (err) {
       if(err.response){
    console.log(err.response.data);
    alert(err.response.data.message)
    }
  else if(err.request){
    alert("Unable to connect to the server")
  }
  else{
    alert(err.message)
  }
    
    }
    finally{
        setLoading(false)
    } 
    
}
 


return {
    question,loading,interviewReportId,mockInterviewId,startMockInterview,setInterviewReportId,setDifficulty,setLoading,setQuestion,setMockInterviewId,difficulty,setInterviewType,interviewType,sendAnswerToMockApi,score,feedback,setAnswer,answer,finishInterview,overallScore, setOverallScore,overAllfeedback, setOverAllfeedback,showoverAllMockInterview, setShowOverAllMockInterview,interviewCompleted,setScore,setFeedback,
    setInterviewCompleted,showLoadingMsg, setShowLoadingMsg,stopAllowed,setStopAllowed,
    audio, setAudio,isPlaying, setIsPlaying,isRecording, setIsRecording,microphoneStatus, setMicrophoneStatus,jobRole, setJobRole,aim, setAim
  }
}

export default useMock
