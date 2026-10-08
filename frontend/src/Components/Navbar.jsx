import { NavLink, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "./Navbar.css";

function Navbar() {

    const navigate = useNavigate();

    // Check whether user is already logged in
    const [isLoggedIn, setIsLoggedIn] = useState(
        !!localStorage.getItem("token")
    );

    // Listen for login status changes
    useEffect(() => {

        const checkLogin = () => {
            setIsLoggedIn(!!localStorage.getItem("token"));
        };

        window.addEventListener(
            "loginStatusChanged",
            checkLogin
        );

        return () => {
            window.removeEventListener(
                "loginStatusChanged",
                checkLogin
            );
        };

    }, []);

    // Logout function
    const logout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("username");
        localStorage.removeItem("email");

        setIsLoggedIn(false);

        navigate("/login");
    };


    return (
        <nav className="navbar">

            <div className="navbar-container">

                {/* Logo */}
                <NavLink
                    to="/dashboard"
                    className="navbar-logo"
                >
                    JobTracker
                </NavLink>


                {/* Navbar Links */}
                <div className="navbar-links">

                    <NavLink
                        to="/dashboard"
                        className={({ isActive }) =>
                            isActive ? "active" : ""
                        }
                    >
                        Dashboard
                    </NavLink>


                    <NavLink
                        to="/applications"
                        className={({ isActive }) =>
                            isActive ? "active" : ""
                        }
                    >
                        Applications
                    </NavLink>


                    <NavLink
                        to="/applications/add"
                        className={({ isActive }) =>
                            isActive ? "active" : ""
                        }
                    >
                        AddApplication
                    </NavLink>


                    <NavLink
                        to="/profile"
                        className={({ isActive }) =>
                            isActive ? "active" : ""
                        }
                    >
                        Profile
                    </NavLink>


                    {/* Login / Logout Button */}

                    {isLoggedIn ? (

                        <button
                            className="logout-button"
                            onClick={logout}
                        >
                            Logout
                        </button>

                    ) : (

                        <button
                            className="login-button"
                            onClick={() => navigate("/login")}
                        >
                            Login
                        </button>

                    )}

                </div>

            </div>

        </nav>
    );
}

export default Navbar;
