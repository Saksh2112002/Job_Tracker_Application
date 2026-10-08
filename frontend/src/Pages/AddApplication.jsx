import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./AddApplication.css";

function AddApplication() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        company: "",
        position: "",
        location: "",
        status: "Applied",
        jobType: "Full Time",
        applicationDate: "",
        salary: "",
        notes: ""
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setLoading(true);

            const token = localStorage.getItem("token");

            if (!token) {
                alert("Please login first");
                navigate("/login");
                return;
            }

            const applicationData = {
                company: formData.company,
                position: formData.position,
                location: formData.location,
                status: formData.status,
                jobType: formData.jobType,
                salary: formData.salary,
                notes: formData.notes
            };

            if (formData.applicationDate) {
                applicationData.applicationDate =
                    formData.applicationDate;
            }

            console.log("Sending:", applicationData);

            await axios.post(
                "http://localhost:5000/api/applications",
                applicationData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json"
                    }
                }
            );

            alert("Application added successfully");

            navigate("/applications");

        } catch (error) {

            console.error(
                "Error adding application:",
                error
            );

            alert(
                error.response?.data?.message ||
                "Failed to add application"
            );

        } finally {

            setLoading(false);
        }
    };

    return (

        <div className="add-application-page">

            <div className="add-application-card">

                <h1>Add Application</h1>

                <p className="add-description">
                    Add a new job application
                </p>

                <form onSubmit={handleSubmit}>

                    {/* Company */}

                    <div className="form-group">

                        <label>
                            Company
                        </label>

                        <input
                            type="text"
                            name="company"
                            value={formData.company}
                            onChange={handleChange}
                            placeholder="Enter company name"
                            required
                        />

                    </div>


                    {/* Position */}

                    <div className="form-group">

                        <label>
                            Position
                        </label>

                        <input
                            type="text"
                            name="position"
                            value={formData.position}
                            onChange={handleChange}
                            placeholder="e.g. React Developer"
                            required
                        />

                    </div>


                    {/* Location */}

                    <div className="form-group">

                        <label>
                            Location
                        </label>

                        <input
                            type="text"
                            name="location"
                            value={formData.location}
                            onChange={handleChange}
                            placeholder="e.g. Mumbai"
                            required
                        />

                    </div>


                    {/* Status + Job Type */}

                    <div className="form-row">

                        {/* Status */}

                        <div className="form-group">

                            <label>
                                Status
                            </label>

                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                            >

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


                        {/* Job Type */}

                        <div className="form-group">

                            <label>
                                Job Type
                            </label>

                            <select
                                name="jobType"
                                value={formData.jobType}
                                onChange={handleChange}
                            >

                                <option value="Full Time">
                                    Full Time
                                </option>

                                <option value="Part Time">
                                    Part Time
                                </option>

                                <option value="Internship">
                                    Internship
                                </option>

                                <option value="Contract">
                                    Contract
                                </option>

                            </select>

                        </div>

                    </div>


                    {/* Application Date */}

                    <div className="form-group">

                        <label>
                            Application Date
                        </label>

                        <input
                            type="date"
                            name="applicationDate"
                            value={formData.applicationDate}
                            onChange={handleChange}
                        />

                    </div>


                    {/* Salary */}

                    <div className="form-group">

                        <label>
                            Salary
                        </label>

                        <input
                            type="text"
                            name="salary"
                            value={formData.salary}
                            onChange={handleChange}
                            placeholder="e.g. ₹3 LPA"
                        />

                    </div>


                    {/* Notes */}

                    <div className="form-group">

                        <label>
                            Notes
                        </label>

                        <textarea
                            name="notes"
                            value={formData.notes}
                            onChange={handleChange}
                            placeholder="Add notes about this application..."
                            rows="4"
                        />

                    </div>


                    {/* Buttons */}

                    <div className="form-actions">

                        <button
                            type="button"
                            className="cancel-button"
                            onClick={() =>
                                navigate("/applications")
                            }
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="submit-button"
                            disabled={loading}
                        >
                            {loading
                                ? "Adding..."
                                : "Add Application"}
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}

export default AddApplication;