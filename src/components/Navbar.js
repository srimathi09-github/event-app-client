import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav style={styles.nav}>
      <h2>EventManager</h2>

      <div>
        <Link to="/" style={styles.link}>Events</Link>

        {user ? (
          <>
            <Link to="/dashboard" style={styles.link}>Dashboard</Link>
            <button onClick={handleLogout} style={styles.button}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" style={styles.link}>Login</Link>
            <Link to="/register" style={styles.link}>Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "18px 40px",
    background: "linear-gradient(90deg, #ff416c, #ff4b2b)",
    color: "#fff",
    boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  },

  logo: {
    fontSize: "24px",
    fontWeight: "bold",
    letterSpacing: "1px",
  },

  link: {
    marginLeft: "25px",
    color: "#fff",
    textDecoration: "none",
    fontWeight: "500",
    transition: "0.3s",
  },

  button: {
    marginLeft: "20px",
    padding: "8px 16px",
    borderRadius: "20px",
    border: "none",
    cursor: "pointer",
    fontWeight: "bold",
    backgroundColor: "#fff",
    color: "#ff416c",
  }
};


export default Navbar;
