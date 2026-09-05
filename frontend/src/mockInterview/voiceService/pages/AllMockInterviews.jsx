import React, { useEffect } from "react";
import useVoice from "../hooks/useVoice";
import { useAuth } from "../../../auth/hooks/useAuth";
import "../style/AllmockInterviews.css";
import { useNavigate } from "react-router";
import Navbar from "../../../components/Navbar";

const AllMockInterviews = () => {

    const navigate = useNavigate();

    const {
        allMockReports,
        allMockReportsfromApi,
        loading,
        getMockReportById
    } = useVoice();

    const { user } = useAuth();

    useEffect(() => {
    const fetchMockReports = async () => {
        try {
            await allMockReportsfromApi();
            console.log("Mock interview reports fetched successfully");
        } catch (error) {
            console.error("Failed to fetch mock interview reports:", error);
        }
    };

    fetchMockReports();
}, []);


    if (loading) {
        return (
            <div className="mock-loading">
                <div className="loader"></div>
                <h3>Please Wait</h3>
                <p>Fetching all mock interviews...</p>
            </div>
        );
    }
  const interviewTypes=[
    "Text-Text",
    "Text-Voice",
    "Voice-Voice",
    "Voice-Text"
  ]

    return (
        <>
        <Navbar/>

<div className="mock-container">
                    
            {/* Header */}

            <div className="mock-header">

                <h1>My Mock Interviews</h1>

                <p>
                    Total mock interviews completed by{" "}
                    <strong>{user?.username}</strong>
                </p>

                <div className="total-interviews">
                    {allMockReports?.length || 0}
                </div>

            </div>
                    <button onClick={()=>navigate("/mockInterview")} className="Int_button">
                       + Attend new Interview
                  </button>

            {/* Difficulty Sections */}

            <div className="interview-sections">
 
    {interviewTypes.map((type) => (

        <section
            className="mode-section"
            key={type}
        >

            {/* MODE HEADER */}

            <div className="mode-section-header">

                <h2>{type}</h2>

                <div className="mode-line"></div>

                <span>
                    {
                        allMockReports?.filter(
                            (report) =>
                                report.InterviewType === type
                        ).length || 0
                    } Interviews
                </span>

            </div>


            {/* DIFFICULTY SECTIONS */}

            {["easy", "medium", "hard"].map((difficulty) => {

                const reports =
                    allMockReports?.filter(
                        (report) =>
                            report.InterviewType === type &&
                            report.Difficulty?.toLowerCase() === difficulty
                    ) || [];


                return (
                    <div
                        className="difficulty-group"
                        key={difficulty}
                    >

                        {/* DIFFICULTY HEADER */}

                        <div className="difficulty-header">

                            <h3>
                                {difficulty.charAt(0).toUpperCase() +
                                    difficulty.slice(1)}
                            </h3>

                            <span>
                                {reports.length}{" "}
                                {reports.length === 1
                                    ? "Interview"
                                    : "Interviews"}
                            </span>

                        </div>


                        {/* NO INTERVIEWS */}

                        {reports.length === 0 ? (

                            <div className="no-interviews">
                                No {difficulty} interviews found.
                            </div>

                        ) : (

                            /* CARDS */

                            <div className="interview-grid">

                                {reports.map((report) => (

                                    <div
                                        key={report._id}
                                        className="interview-card"

                                        onClick={async () => {

                                            await getMockReportById({
                                                mockInterviewId: report._id
                                            });

                                            navigate(
                                                `/mock/text/${report._id}`
                                            );

                                        }}
                                    >

                                        <div className="card-top">

                                            <span className="mode">
                                                {report.InterviewType}
                                            </span>

                                            <span
                                                className={`difficulty ${difficulty}`}
                                            >
                                                {report.Difficulty}
                                            </span>

                                        </div>


                                        <div className="card-title">

                                            <h3>
                                                Mock Interview
                                            </h3>

                                            <p>
                                                {report.InterviewType}
                                            </p>

                                        </div>


                                        <div className="card-body">

                                            <div className="info-item">
                                                <span>
                                                    Questions
                                                </span>

                                                <strong>
                                                    {report.questions?.length || 0}
                                                </strong>
                                            </div>


                                            <div className="info-item">
                                                <span>
                                                    Score
                                                </span>

                                                <strong>
                                                    {report.overallScore ?? 0}
                                                    <small>/10</small>
                                                </strong>
                                            </div>


                                            <div className="info-item">
                                                <span>
                                                    Date
                                                </span>

                                                <strong>
                                                    {new Date(
                                                        report.createdAt
                                                    ).toLocaleDateString()}
                                                </strong>
                                            </div>

                                        </div>


                                        <div className="card-footer">

                                            <span>
                                                View Report
                                            </span>

                                            <span className="arrow">
                                                →
                                            </span>

                                        </div>

                                    </div>

                                ))}

                            </div>

                        )}

                    </div>
                );

            })}

        </section>

    ))}

</div>

        </div>

        
        </>
    );
};

export default AllMockInterviews;