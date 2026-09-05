import React,{useState,useRef} from "react";
import "../styles/Features.css";
import { useInterview } from "../../features/interview/hooks/useInterview";
import { useNavigate} from "react-router";
import Navbar from "../../components/Navbar";


function Features() {
  const {loading,generateReport,reports,jobRole,aim,setJobRole,setAim}
  =useInterview()

  const [jobDescription, setJobDescription] = useState("")
  const [selfDescription, setSelfDescription] = useState("")
  const resumeInputRef=useRef()

  const navigate=useNavigate()
  
  const handleGenerateReport=async()=>{
  const resumeFile=resumeInputRef.current.files[0]//The ref gives JavaScript access to that actual <input> element.
  //resumeInputRef.current.files[0] means "get the first file selected in my resume file input.
  //For example, if the user selects:
  // resume.pdf
  // then conceptually:
  // files
  //    └── 0 → resume.pdf
  // It is a FileList.
  const data=await generateReport({jobDescription,selfDescription,resumeFile,jobRole,aim})
  navigate(`/interview/${data._id}`)
  }


  if(loading) return (
    <main className="loading-screen">
      <h1>Loading your Interview Plan...</h1>
    </main>
  )
  return (
    
    <>
      
         <Navbar/>
     <main className="container">
        
      <div className="inner-container">

        <h1>
          Let's Build Your <span>Perfect Interview Report</span>
        </h1>

        <p className="subtitle-1">
          Share your details below to generate a personalized report.
        </p>

        {/* Resume */}
        <div className="resume">

          <label htmlFor="resume">Upload Resume</label>

          <p className="hint">
            Use Resume and Self Description for better results.
          </p>

          <input
          ref={resumeInputRef}
            className="inputTag"
            type="file"
            id="resume"
            accept=".pdf,application/pdf"
          />

        </div>
        <div className="self-des">

          <label htmlFor="self-description">
            Self Description
          </label>

          <textarea
          onChange={(e)=>{
            setSelfDescription(e.target.value)
          }}
            id="self-description"
            placeholder="Tell something about yourself..."
          ></textarea>

        </div>

        {/* Job Description */}

        <div className="job-des">
          <label htmlFor="job-description">
            Job Role
          </label>
         <textarea
          onChange={(e)=>{
            setJobRole(e.target.value)
          }}
            id="job-Role"
            placeholder="Ex:web developer"
          ></textarea>


          <label htmlFor="job-aim">
             Aim
          </label>
         <textarea
          onChange={(e)=>{
            setAim(e.target.value)
          }}
            id="job-aim"
            placeholder="Ex:Campus Placement"
          ></textarea>
          
          
          <label htmlFor="job-description">
            Job Description
          </label>

          <textarea
          onChange={(e)=>{
            setJobDescription(e.target.value)
          }}
            id="job-description"
            placeholder="Enter job description..."
          ></textarea>

        </div>

        

        

        {/* Button */}

        <div className="button">

          <button className="button-1" onClick={handleGenerateReport}>
            Generate Interview Report
          </button>

        </div>

      </div>
         <div className="allReports">

  {(reports?.length) > 0 && (
    <section className="recent-reports">
      <h2> Recent Interview Plans</h2>

      <ul className="reports-list">
        {reports.map((report) => (
          <li onClick={()=>(
            navigate(`/interview/${report._id}`)
          )} className="report-card" key={report._id}>
            <h3>{report.aim || "Interview Report"}</h3>
            <p>{report.jobRole || "Software Developer"}</p>
            <span>
              {new Date(report.createdAt).toLocaleDateString()}
            </span>
          </li>
        ))}
      </ul>
    </section>
  )}
</div>
</main>
    </>
  );
}

export default Features;