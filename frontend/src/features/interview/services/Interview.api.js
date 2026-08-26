import axios from "axios"

const api=axios.create({
    baseURL:import.meta.env.VITE_BACKEND_URL,
    withCredentials:true,
})

export const generateInterviewReport=async({jobDescription,selfDescription,resumeFile,jobRole,aim})=>{
    const formData=new FormData()
    formData.append("jobDescription",jobDescription)
     
    formData.append("jobRole",jobRole),
    formData.append("jobAim",aim),
    formData.append("selfDescription",selfDescription)

    formData.append("resume",resumeFile)

    const response=await api.post("/api/interview",formData,{
        headers:{
            "content-type":"multipart/form-data"
        }
    })
    
    console.log(response.data.interviewReport);
   
    
    return response.data.interviewReport
}


export const getInterviewReportById=async(interviewId)=>{
const response=await api.get(`/api/interview/${interviewId}`)

return response.data.report
}

export const getAllInterviewReport=async()=>{
    const response=await api.get("/api/interview")
    console.log(response.data.AllInterviewReport);
    
    return response.data.AllInterviewReport
}