import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import axios from "axios";
import "./Settings.css";

function Settings() {
  const navigate = useNavigate();

  const [username, setUsername] = useState(
    localStorage.getItem("username") || ""
  );

  const [email, setEmail] = useState(
    localStorage.getItem("email") || ""
  );

  const [password, setPassword] = useState("");

  // Show / hide password
  const [showPassword, setShowPassword] = useState(false);

  // Save settings
  const handleSave = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      // Update password in backend
      if (password) {
        const response = await axios.put(
          "http://localhost:5000/api/auth/update-password",
          {
            password: password
          },
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        alert(response.data.message || "Password updated successfully");

        setPassword("");
      }

      // Save username and email
      localStorage.setItem("username", username);
      localStorage.setItem("email", email);

    } catch (error) {
      console.log("Password update error:", error);

      alert(
        error.response?.data?.message ||
        "Failed to update password"
      );
    }
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    localStorage.removeItem("email");

    navigate("/login");
  };

  return (
    <div className="settings-page">

      <div className="settings-card">

        <h1>Settings</h1>

        <p className="settings-description">
          Manage your account settings
        </p>

        <form onSubmit={handleSave}>

          {/* Username */}
          <div className="settings-field">

            <label>Username</label>

            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
            />

          </div>


          {/* Email */}
          <div className="settings-field">

            <label>Email</label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email"
            />

          </div>


          {/* New Password */}
          <div className="settings-field">

            <label>New Password</label>

           <div className="password-box">
  <input
    type={showPassword ? "text" : "password"}
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    placeholder="Enter password"
  />

  <button
    type="button"
    onClick={() => setShowPassword(!showPassword)}
  >
    {showPassword ? <FaEyeSlash /> : <FaEye />}
  </button>
</div>
               </div>


          {/* Save */}
          <button
            type="submit"
            className="save-settings-button"
          >
            Save Changes
          </button>

        </form>


        {/* Bottom buttons */}
        <div className="settings-actions">

          <button
            type="button"
            className="profile-button"
            onClick={() => navigate("/profile")}
          >
            Back to Profile
          </button>

          <button
            type="button"
            className="logout-settings-button"
            onClick={handleLogout}
          >
            Logout
          </button>

        </div>

      </div>

    </div>
  );
}

export default Settings;