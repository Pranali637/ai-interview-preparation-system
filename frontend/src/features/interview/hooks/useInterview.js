import {generateInterviewReport,getInterviewReportById,getAllInterviewReport} from "../services/Interview.api.js"

import { useContext,useEffect} from "react"
//import { useParams } from "react-router";
import { InterviewContext } from "../Interview.context.jsx"
import { useParams } from "react-router"

export const useInterview=()=>{
const context=useContext(InterviewContext)

//const {interviewId}=useParams()
if(!context){
    throw new Error("useInterview must be used within an InterviewProvider")
}
const {loading,setLoading,report,setReport,reports,setReports,jobRole, setJobRole,aim, setAim}=context


const generateReport=async({jobDescription,selfDescription,resumeFile,jobRole,aim})=>{
    setLoading(true)
    let response=null
    try{
   response=await generateInterviewReport({
    jobDescription,selfDescription,resumeFile,jobRole,aim
   })
   setReport(response)
    }catch(err){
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
   console.log(response);
    console.log(report);
    return response
}


const getReportById=async(interviewId)=>{
    setLoading(true)
    let response;
try{
 response=await getInterviewReportById(interviewId)
setReport(response)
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
}
finally{
    setLoading(false)
}
return response
}


const getAllReports=async ()=>{
    setLoading(true)
    let response;
    try {
         response=await getAllInterviewReport()
         setReports(response)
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
    }finally{
        setLoading(false)
    }
    return response
}

const {id}=useParams()
useEffect(()=>{
if(id){
    getReportById(id)
}else{
    getAllReports()
}

},[id])



return {loading,report,reports,getAllReports,getReportById,generateReport,jobRole, setJobRole,aim, setAim}
}