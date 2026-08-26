import { useState,createContext } from "react";

export const InterviewContext=createContext()

export const InterviewProvider=({children})=>{
    const [loading, setLoading] = useState(false)
    const [report, setReport] = useState(null)
    const [reports, setReports] = useState([])
    const [jobRole, setJobRole] = useState("")

    const [aim, setAim] = useState("")
    return (
        <>
        <InterviewContext.Provider value={{loading,setLoading,report,setReport,reports,setReports,jobRole, setJobRole,aim, setAim}}>
            {children}
        </InterviewContext.Provider>
        </>
    )
}