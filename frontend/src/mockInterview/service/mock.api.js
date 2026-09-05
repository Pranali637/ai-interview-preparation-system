import axios from "axios"

 const api=axios.create({
    baseURL:import.meta.env.VITE_BACKEND_URL || "http://localhost:8000",
    withCredentials:true
 })


export async function extractQuestionTextStart({
    Difficulty,InterviewType,InterviewReportId
  }){
  const response=await api.post("/api/mock/text/start",{
    Difficulty,InterviewType,InterviewReportId
  })
  console.log(response.data);
  
return response.data
}


export async function sendAnswerToBackend({answer,mockInterviewId,question}){
    const response=await api.post("/api/mock/text/answer",{
        answer,mockInterviewId,question
    })
return response.data
}

export async function overallRseultFromBackend({mockInterviewId}){
    const response=await api.post("/api/mock/text/finish",{mockInterviewId})

    //console.log("from frontend api:",response);
    
    return response.data
}

