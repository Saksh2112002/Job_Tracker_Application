import { useEffect,useState} from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
const[applications, setApplications] = useState([]);

const navigate = useNavigate();

const getApplications = async() =>{
    try{
        const token = localStorage.getItem("token");
        const response = await axios.get(
        "http://localhost:5000/api/applications",
        {
           headers:{
                Authorization: `Bearer ${token}`
            }
        }

    );
    setApplications(response.data);

    
    }catch(error){
   console.log("Error fetching applications:", error);
}
};

 useEffect(()=>{
    getApplications();
 },[]);

 const totalApplications = applications.length;
  
 const applied= applications.filter(
    (job)=> job.status === "Applied"

     ).length

     const interviews = applications.filter(
    (job)=> job.status === "Interview"

     ).length

     const selected = applications.filter(
    (job)=> job.status === "Selected"

     ).length
     const rejected= applications.filter(
    (job)=> job.status === "Rejected"

     ).length
    

  return (
    <div className="dashboard">
        <div className="dashboard-header">
            <div>
        <h1>Dashboard</h1>

        <p>
            Welcome back! Track your job applications here.
        </p>
          </div>
         
         <button className="add-button" onClick={() =>navigate("/applications/add")}>
          + Add Application

         </button>
        </div>


        <div className="stats-grid">

         <div className="stat-card">
           <p>TotalApplications</p>
           <h2>{totalApplications}</h2>
         </div>

        <div className="stat-card">
         <p>Applied</p>
         <h2>{applied}</h2>
        </div>

       <div className="stat-card">
        <p>Interviews</p>
        <h2>{interviews}</h2>
       </div>

       <div className="stat-card">
        <p>Selected</p>
        <h2>{selected}</h2>
       </div>
        </div>
        <div className="dashboard-content">
         <div className="recent-card">
  <div className="card-header">
    <h2>Recent Applications</h2>

    <button
      className="view-button"
      onClick={() => navigate("/applications")}
    >
      View All
    </button>
  </div>

  {applications.length === 0 ? (
    <p className="empty-message">
      No applications found
    </p>
  ) : (
    applications.slice(0, 5).map((job) => (
      <div key={job._id} className="application-item">
        <div>
          <h3>{job.company}</h3>
          <p>{job.position}</p>
        </div>

        <span className="status">
          {job.status}
        </span>
      </div>
    ))
  )}
</div>
        <div className="status-card">

    <h2>Application Status</h2>

    <div className="status-row">
        <span>Applied</span>
        <strong>{applied}</strong>
    </div>

    <div className="status-row">
        <span>Interview</span>
        <strong>{interviews}</strong>
    </div>

    <div className="status-row">
        <span>Selected</span>
        <strong>{selected}</strong>
    </div>

    <div className="status-row">
        <span>Rejected</span>
        <strong>{rejected}</strong>
    </div>

</div>
       </div>
       </div>
       
  );
}

export default Dashboard

