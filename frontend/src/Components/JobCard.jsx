import { useNavigate } from "react-router-dom";

function JobCard({ job, onDelete }) {

    const navigate = useNavigate();

    return (
        <div className="job-card">

            <div className="job-card-header">

                <div>
                    <h2>{job.position}</h2>
                    <h3>{job.company}</h3>
                </div>

                <span className="job-status">
                    {job.status}
                </span>

            </div>

            <div className="job-details">

                <div className="job-detail">
                    <span>Location</span>
                    <strong>{job.location}</strong>
                </div>

                <div className="job-detail">
                    <span>Status</span>
                    <strong>{job.status}</strong>
                </div>

                <p>
    <strong>Job Type:</strong> {job.jobType}
</p>

                <div className="job-detail">
                    <span>Salary</span>
                    <strong>
                        {job.salary || "Not specified"}
                    </strong>
                </div>

            </div>

            <div className="job-actions">

                <button
                    className="view-button"
                    onClick={() =>
                        navigate(`/applications/${job._id}`)
                    }
                >
                    View
                </button>

                <button
                    className="edit-button"
                    onClick={() =>
                        navigate(`/applications/edit/${job._id}`)
                    }
                >
                    Edit
                </button>

                <button
                    className="delete-button"
                    onClick={() => onDelete(job._id)}
                >
                    Delete
                </button>

            </div>

        </div>
    );
}

export default JobCard;