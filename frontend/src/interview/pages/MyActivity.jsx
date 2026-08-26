import React,{useState} from 'react'
import { useInterview } from '../../features/interview/hooks/useInterview'
import { useNavigate } from 'react-router';
import "../styles/MyActivity.css"
import Navbar from '../../components/Navbar';
const MyActivity = () => {
    const {reports}=useInterview();
    const [avgScore, setAvgScore] = useState(0)
      
    const calculateAvg=()=>{
        
        if(reports.length==0){
            setAvgScore(0);
            return 
        }
        let total=0;
        let c=reports.length
        reports.forEach((report)=>(
          total+=report.matchScore
        ))
        let avg=total/c;
        setAvgScore(avg.toFixed(2))
    }

    const navigate=useNavigate();

  return (

    <>

  <Navbar/>
      {/* Header */}
      <div className="activity-container">
      <div className="activity-header">
        <h1>My Activity</h1>
        <p>
          Track your interview preparation progress and performance
        </p>
      </div>



      {/* Performance Section */}

      <section className="performance-section">

        <h2>Performance Overview</h2>

        <div className="stats-container">

          <div className="stat-card">
            <h3 className='len-span'>Total Reports</h3>
            <span>{reports.length}</span>
          </div>


          <div className="stat-card">
            <h3>Average Score</h3>
            <span>{avgScore}%</span>
            <div className='btn-div'>
           <button className='btn' onClick={calculateAvg}>Calculate</button>
            </div>
            
          </div>
      

        </div>

      </section>




      {/* Recent Reports */}

      <section className="reports-section">

        <h2>Recent Interview Plans</h2>


        <div className="report-container">

        {
          reports.map((report)=>(
            
            <div className="report-card" key={report._id} onClick={()=>navigate(`/interview/${report._id}`)}>
               
              <h3>
                {report.aim}
              </h3>

              <p>
                {report.jobRole}
              </p>
              <h3>
                {report.matchScore}%
              </h3>
              <small>
                Created on: {new Date(report.createdAt)
                .toLocaleDateString()}
              </small>


            </div>

          ))
        }

        </div>


      </section>

</div>

    </>
  )
}

export default MyActivity
