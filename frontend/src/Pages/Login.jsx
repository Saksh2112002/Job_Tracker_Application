import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import "./Login.css";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          username,
          password
        }
      );

      console.log(response.data);

      // Save JWT token
      localStorage.setItem(
        "token",
        response.data.token
      );

      // Save user information
      localStorage.setItem(
        "username",
        response.data.user.username
      );

      localStorage.setItem(
        "email",
        response.data.user.email
      );

      alert("Login Successful");

      navigate("/dashboard");

    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
        "Login Failed"
      );
    }
  };

  return (
    <div className="login-page">

      <div className="login-card">

        <h1>Login</h1>

        <p className="login-description">
          Login to manage your job applications
        </p>

        <form
          className="login-form"
          onSubmit={handleLogin}
        >

          {/* Username */}
          <div className="login-field">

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

          {/* Password */}
          <div className="login-field">

            <label>Password</label>

            <div className="login-password-wrapper">

              <input
                type={showPassword ? "text" : "password"}
                value={password}
                placeholder="Enter your password"
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                required
              />

              <button
                type="button"
                className="login-password-toggle"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
              >
                {showPassword ? (
                  <FaEye />
                ) : (
                  <FaEyeSlash />
                )}
              </button>

            </div>

          </div>

          {/* Login button */}
          <button
            type="submit"
            className="login-button"
          >
            Login
          </button>

          {/* Register */}
          <p className="login-register">
            Don't have an account?{" "}
            <Link to="/register">
              Register
            </Link>
          </p>

        </form>

      </div>

    </div>
  );
};

export default Login;