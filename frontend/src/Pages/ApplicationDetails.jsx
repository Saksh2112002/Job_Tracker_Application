import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import "./ApplicationDetails.css";

function ApplicationDetails() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [application, setApplication] = useState(null);

    const [loading, setLoading] = useState(true);


    useEffect(() => {

        const getApplication = async () => {

            try {

                const token =
                    localStorage.getItem("token");

                const response = await axios.get(
                    `http://localhost:5000/api/applications/${id}`,
                    {
                        headers: {
                            Authorization:
                                `Bearer ${token}`
                        }
                    }
                );

                console.log(
                    "Application:",
                    response.data
                );

                setApplication(response.data);

            } catch (error) {

                console.log(
                    "Error fetching application:",
                    error
                );

            } finally {

                setLoading(false);

            }
        };

        getApplication();

    }, [id]);


    if (loading) {

        return (

            <div className="details-page">

                <div className="details-card">

                    <h2>
                        Loading...
                    </h2>

                </div>

            </div>
        );
    }


    if (!application) {

        return (

            <div className="details-page">

                <div className="details-card">

                    <h2>
                        Application not found
                    </h2>

                    <button
                        className="back-button"
                        onClick={() =>
                            navigate("/applications")
                        }
                    >
                        Back to Applications
                    </button>

                </div>

            </div>
        );
    }


    return (

        <div className="details-page">

            <div className="details-card">

                {/* Header */}

                <div className="details-header">

                    <div>

                        <h1>
                            {application.position}
                        </h1>

                        <p>
                            {application.company}
                        </p>

                    </div>

                    <span className="details-status">
                        {application.status}
                    </span>

                </div>


                {/* Details */}

                <div className="details-list">


                    <div className="details-row">

                        <span>
                            Company
                        </span>

                        <strong>
                            {application.company}
                        </strong>

                    </div>


                    <div className="details-row">

                        <span>
                            Position
                        </span>

                        <strong>
                            {application.position}
                        </strong>

                    </div>


                    <div className="details-row">

                        <span>
                            Location
                        </span>

                        <strong>
                            {application.location}
                        </strong>

                    </div>


                    <div className="details-row">

                        <span>
                            Job Type
                        </span>

                        <strong>
                            {application.jobType ||
                                "Not specified"}
                        </strong>

                    </div>


                    <div className="details-row">

                        <span>
                            Status
                        </span>

                        <strong>
                            {application.status}
                        </strong>

                    </div>


                    <div className="details-row">

                        <span>
                            Application Date
                        </span>

                        <strong>

                            {application.applicationdate
                                ? new Date(
                                    application.applicationdate
                                ).toLocaleDateString()
                                : "Not specified"}

                        </strong>

                    </div>


                    <div className="details-row">

                        <span>
                            Salary
                        </span>

                        <strong>
                            {application.salary ||
                                "Not specified"}
                        </strong>

                    </div>

                </div>


                {/* Notes */}

                <div className="notes-section">

                    <h3>
                        Notes
                    </h3>

                    <p>
                        {application.notes ||
                            "No notes added."}
                    </p>

                </div>


                {/* Buttons */}

                <div className="details-actions">

                    <button
                        className="back-button"
                        onClick={() =>
                            navigate("/applications")
                        }
                    >
                        Back
                    </button>


                    <button
                        className="edit-button"
                        onClick={() =>
                            navigate(
                                `/applications/edit/${application._id}`
                            )
                        }
                    >
                        Edit Application
                    </button>

                </div>

            </div>

        </div>
    );
}

export default ApplicationDetails;