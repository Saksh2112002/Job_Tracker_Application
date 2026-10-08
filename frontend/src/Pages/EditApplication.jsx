
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import "./EditApplication.css";

function EditApplication() {

    const { id } = useParams();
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

    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);


    // Get one application
    const getApplication = async () => {

        try {

            const token = localStorage.getItem("token");

            if (!token) {
                alert("Please login first");
                navigate("/login");
                return;
            }

            const response = await axios.get(
                `http://localhost:5000/api/applications/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const application = response.data.data || response.data;

            setFormData({
                company: application.company || "",
                position: application.position || "",
                location: application.location || "",
                status: application.status || "Applied",
                jobType: application.jobType || "Full Time",
                applicationDate: application.applicationDate
                    ? application.applicationDate.substring(0, 10)
                    : "",
                salary: application.salary || "",
                notes: application.notes || ""
            });

        } catch (error) {

            console.error(
                "Error fetching application:",
                error
            );

            alert(
                error.response?.data?.message ||
                "Failed to load application"
            );

            navigate("/applications");

        } finally {

            setLoading(false);

        }
    };


    useEffect(() => {

        getApplication();

    }, [id]);


    // Handle input
    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };


    // Update application
    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setUpdating(true);

            const token = localStorage.getItem("token");

            if (!token) {
                alert("Please login first");
                navigate("/login");
                return;
            }

            await axios.put(
                `http://localhost:5000/api/applications/${id}`,
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json"
                    }
                }
            );

            alert("Application updated successfully");

            navigate("/applications");

        } catch (error) {

            console.error(
                "Error updating application:",
                error
            );

            alert(
                error.response?.data?.message ||
                "Failed to update application"
            );

        } finally {

            setUpdating(false);

        }
    };


    if (loading) {
        return <h2>Loading...</h2>;
    }


    return (
        <div className="edit-page">

            <div className="edit-card">

                <h1>Edit Application</h1>

                <form onSubmit={handleSubmit}>

                    {/* Company */}

                    <div className="form-group">

                        <label>Company</label>

                        <input
                            type="text"
                            name="company"
                            value={formData.company}
                            onChange={handleChange}
                            required
                        />

                    </div>


                    {/* Position */}

                    <div className="form-group">

                        <label>Position</label>

                        <input
                            type="text"
                            name="position"
                            value={formData.position}
                            onChange={handleChange}
                            required
                        />

                    </div>


                    {/* Location */}

                    <div className="form-group">

                        <label>Location</label>

                        <input
                            type="text"
                            name="location"
                            value={formData.location}
                            onChange={handleChange}
                            required
                        />

                    </div>


                    {/* Status */}

                    <div className="form-group">

                        <label>Status</label>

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

                        <label>Job Type</label>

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


                    {/* Application Date */}

                    <div className="form-group">

                        <label>Application Date</label>

                        <input
                            type="date"
                            name="applicationDate"
                            value={formData.applicationDate}
                            onChange={handleChange}
                        />

                    </div>


                    {/* Salary */}

                    <div className="form-group">

                        <label>Salary</label>

                        <input
                            type="text"
                            name="salary"
                            value={formData.salary}
                            onChange={handleChange}
                        />

                    </div>


                    {/* Notes */}

                    <div className="form-group">

                        <label>Notes</label>

                        <textarea
                            name="notes"
                            value={formData.notes}
                            onChange={handleChange}
                        />

                    </div>


                    {/* Buttons */}

                    <div className="form-buttons">

                        <button
                            type="submit"
                            className="update-button"
                            disabled={updating}
                        >
                            {updating
                                ? "Updating..."
                                : "Update Application"}
                        </button>


                        <button
                            type="button"
                            className="cancel-button"
                            onClick={() =>
                                navigate("/applications")
                            }
                        >
                            Cancel
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}

export default EditApplication;
