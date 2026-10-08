import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Profile.css";

function Profile() {

    const navigate = useNavigate();

    const [user, setUser] = useState({
        username: "",
        email: ""
    });

    useEffect(() => {

        const username = localStorage.getItem("username");
        const email = localStorage.getItem("email");

        setUser({
            username: username || "",
            email: email || ""
        });

    }, []);

    return (
        <div className="profile-page">

            <div className="profile-card">

                <div className="profile-header">

                    <div className="profile-avatar">
                        {user.username
                            ? user.username.charAt(0).toUpperCase()
                            : "U"}
                    </div>

                    <div>
                        <h1>{user.username || "User"}</h1>
                        <p>{user.email || "No email available"}</p>
                    </div>

                </div>


                <div className="profile-info">

                    <div className="profile-field">
                        <label>Username</label>
                        <p>{user.username || "Not available"}</p>
                    </div>

                    <div className="profile-field">
                        <label>Email</label>
                        <p>{user.email || "Not available"}</p>
                    </div>

                </div>


                <div className="profile-actions">

                    <button
                        className="settings-button"
                        onClick={() => navigate("/settings")}
                    >
                        Settings
                    </button>

                    <button
                        className="back-button"
                        onClick={() => navigate("/dashboard")}
                    >
                        Back to Dashboard
                    </button>

                </div>

            </div>

        </div>
    );
}

export default Profile;