import React, { useState } from "react";
import { useAuth } from "../auth/hooks/useAuth";
import { Link, useNavigate } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";
import "./Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();
  const { user, logoutHook } = useAuth();
  const [open, setOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await logoutHook();
      setOpen(false);
      navigate("/login");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <nav className="main-Nav">
      <div className="navbar-container">

        <Link to="/">Home</Link>
        <Link to="/features">Resume Analysis</Link>
        {!user ? (
          <>
           
            <Link to="/working">How It Works</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/login">Login</Link>
            <Link to="/signup">Signup</Link>
          </>
        ) : (
          <>

            <Link to="/myActivity">MyActivity</Link>

            <Link to="/allMocks">MockInterview</Link>

            <div className="profile-dropdown">
              <button
                type="button"
                className="profile-btn"
                onClick={() => setOpen((prev) => !prev)}
              >
                {user.username} ▼
              </button>

              {open && (
                <div className="dropDown">
                  <button
                    type="button"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>

                  <Link
                    to="/profile"
                    onClick={() => setOpen(false)}
                  >
                    Profile
                  </Link>
                </div>
              )}
            </div>
          </>
        )}

      </div>
    </nav>
  );
};

export default Navbar;