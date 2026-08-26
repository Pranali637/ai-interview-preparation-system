import React,{useEffect} from 'react'
import useMock from "../hooks/useMock.js"
import {useInterview} from "../../features/interview/hooks/useInterview.js"
import { useNavigate } from 'react-router-dom'
import useVoice from "../voiceService/hooks/useVoice.js"
import "../style/TextStartQuestion.css"
import Navbar from '../../components/Navbar.jsx'
const TextStartQuestion = () => {

    const {InterviewStart}=useVoice()
  const {
       
        interviewReportId,
        setInterviewReportId,
        difficulty,
        setDifficulty,
        interviewType,
        setInterviewType,
        startMockInterview,
        loading
    } = useMock();
  const {reports,getAllReports} =useInterview()



    useEffect(() => {
        getAllReports()
    }, []);
 const navigate=useNavigate()

    const handleStart =async () => {

        if (!difficulty || !interviewType || !interviewReportId) {
            return alert("Please fill all fields.");
        }

if(interviewType==="Voice-Text"|| interviewType==="Text-Voice" || interviewType=="Voice-Voice"){

            await InterviewStart({
            Difficulty: difficulty,
            InterviewType: interviewType,
            InterviewReportId: interviewReportId
        })

            console.log("Going Voice Page");
            navigate(`/mock/voice`)
        }

        else{
            await startMockInterview({
            Difficulty: difficulty,
            InterviewType: interviewType,
            InterviewReportId: interviewReportId
        })
         navigate(`/mock/text`)
        }
         
    };

    return (
        <>
        <Navbar/>
        <div className="mock-page">

            <div className="mock-card">

                <h1>AI Mock Interview</h1>

                <p className="subtitle">
                    Configure your interview before starting.
                </p>

                <div className="form-group">

                    <label>Select Interview Report</label>

                    <select
                        value={interviewReportId}
                        onChange={(e) => 
                            {console.log(e.target.value)
                            
                            setInterviewReportId(e.target.value)}}
                    >
                        <option value="">
                            Choose Report
                        </option>

                        {reports.map((report) => (

                            <option
                                key={report._id}
                                value={report._id}
                            >
                                {report.jobRole} • Match {report.matchScore}%
                            </option>

                        ))}

                    </select>

                </div>

                <div className="form-group">

                    <label>Difficulty</label>

                    <select
                        value={difficulty}
                        onChange={(e) => setDifficulty(e.target.value)}
                    >
                        <option value="">Select Difficulty</option>
                        <option value="easy">Easy</option>
                        <option value="medium">Medium</option>
                        <option value="hard">Hard</option>
                    </select>

                </div>

                <div className="form-group">

                    <label>Interview Type</label>

                    <select
                        value={interviewType}
                        onChange={(e) => setInterviewType(e.target.value)}
                    >
                        <option value="">Select Type</option>
                        <option value="Text-Text">Text → Text</option>
                        <option value="Voice-Voice" >Voice → Voice</option>
                        <option value="Text-Voice">Text → Voice</option>
                        <option value="Voice-Text">Voice → Text</option>
                    </select>

                </div>

                <button
                    onClick={handleStart}
                    disabled={loading}
                >
                    {loading ? "Starting..." : "Start Interview"}
                </button>

            </div>
            
        </div>
        </>
    );
}

export default TextStartQuestion