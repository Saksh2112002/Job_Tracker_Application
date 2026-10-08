import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import "./Register.css";

const Register = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/register",
        {
          username,
          email,
          password
        }
      );

      console.log(response.data);

      alert("Register Successfully");

    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
        "Registration failed"
      );
    }
  };

  return (
    <div className="register-page">

      <div className="register-card">

        <h1>Register</h1>

        <p className="register-description">
          Create your JobTracker account
        </p>

        <form
          className="register-form"
          onSubmit={handleRegister}
        >

          {/* Username */}
          <div className="register-field">

            <label>Username</label>

            <input
              type="text"
              value={username}
              placeholder="Enter your username"
              onChange={(e) =>
                setUsername(e.target.value)
              }
              required
            />

          </div>

          {/* Email */}
          <div className="register-field">

            <label>Email</label>

            <input
              type="email"
              value={email}
              placeholder="Enter your email"
              onChange={(e) =>
                setEmail(e.target.value)
              }
              required
            />

          </div>

          {/* Password */}
          <div className="register-field">

           <div className="register-field">
  <label>Password</label>

  <div className="register-password-wrapper">
    <input
      type={showPassword ? "text" : "password"}
      value={password}
      placeholder="Enter your password"
      onChange={(e) => setPassword(e.target.value)}
      required
    />

    <button
      type="button"
      className="register-password-toggle"
      onClick={() => setShowPassword(!showPassword)}
    >
      {showPassword ? <FaEye /> : <FaEyeSlash />}
    </button>
  </div>
</div>

          </div>

          <button
            type="submit"
            className="register-button"
          >
            Register
          </button>

          <p className="register-login">
            Already have an account?{" "}
            <Link to="/login">
              Login
            </Link>
          </p>

        </form>

      </div>

    </div>
  );
};

export default Register;