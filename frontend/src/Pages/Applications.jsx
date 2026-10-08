import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import "./Applications.css";
import JobCard from "../Components/JobCard";

function Applications() {

    const [jobs, setJobs] = useState([]);

    const [search, setSearch] = useState("");

    const [status, setStatus] = useState("All");

    const navigate = useNavigate();

    const getApplications = async () => {

        try {

            const token =
                localStorage.getItem("token");

            const response = await axios.get(
                "http://localhost:5000/api/applications",
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

            console.log(
                "Applications:",
                response.data
            );


            if (Array.isArray(response.data)) {

                setJobs(response.data);

            }

            else if (
                Array.isArray(response.data.data)
            ) {

                setJobs(response.data.data);

            }

            else {

                setJobs([]);

            }

        } catch (error) {

            console.log(
                "Error fetching applications:",
                error
            );

        }
    };


    useEffect(() => {

        getApplications();

    }, []);


    // Delete application

    const deleteApplication = async (id) => {

        const confirmDelete =
            window.confirm(
                "Are you sure you want to delete this application?"
            );

        if (!confirmDelete) {
            return;
        }

        try {

            const token =
                localStorage.getItem("token");

            await axios.delete(
                `http://localhost:5000/api/applications/${id}`,
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

            getApplications();

        } catch (error) {

            console.log(
                "Error deleting application:",
                error
            );

        }
    };


    // Search + Status filter

    const filteredJobs = jobs.filter((job) => {

        const company =
            job.company?.toLowerCase() || "";

        const position =
            job.position?.toLowerCase() || "";

        const searchText =
            search.toLowerCase();

        const searchMatch =
            company.includes(searchText) ||
            position.includes(searchText);

        const statusMatch =
            status === "All" ||
            job.status === status;

        return searchMatch && statusMatch;

    });


    return (

    <div className="applications-page">


            {/* Header */}

            <div className="applications-header">

                <div>

                    <h1>
                        My Applications
                    </h1>

                    <p>
                        Track and manage your job applications
                    </p>

                </div>


                <button
                    className="add-application-button"
                    onClick={() =>
                        navigate(
                            "/applications/add"
                        )
                    }
                >
                    + Add Application
                </button>

            </div>


            {/* Filters */}

            <div className="filters">

                <div className="search-box">

                    <label>
                        Search
                    </label>

                    <input
                        type="text"
                        placeholder="Search company or position"
                        value={search}
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                    />

                </div>


                <div className="status-filter">

                    <label>
                        Status
                    </label>

                    <select
                        value={status}
                        onChange={(e) =>
                            setStatus(e.target.value)
                        }
                    >

                        <option value="All">
                            All Status
                        </option>

                        <option value="Applied">
                            Applied
                        </option>

                        <option value="Interview">
                            Interview
                        </option>

                        <option value="Selected">
                            Selected
                        </option>

                        <option value="Rejected">
                            Rejected
                        </option>

                    </select>

                </div>

            </div>


            {/* Count */}

            <div className="application-count">

                {filteredJobs.length} application
                {filteredJobs.length !== 1
                    ? "s"
                    : ""}

            </div>


            {/* Application List */}

            <div className="job-list">

                {filteredJobs.length === 0 ? (

                    <div className="no-applications">

                        <h3>
                            No applications found
                        </h3>

                        <p>
                            Try changing your search
                            or status filter.
                        </p>

                    </div>

                ) : (

                    filteredJobs.map((job) => (

                        <JobCard
                            key={job._id}
                            job={job}
                            onDelete={deleteApplication}
                        />

                    ))

                )}

            </div>

    </div>
    );
}

export default Applications;