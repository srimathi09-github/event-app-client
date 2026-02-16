import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const Register = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch(`${process.env.REACT_APP_API_URL}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    
    if (res.ok) {
      alert("Registered successfully. Please login.");
      navigate("/login");
    } else {
      alert(data.message);
    }
  };
  return (
  <div style={styles.container}>
    <div style={styles.card}>
      <h2 style={styles.title}>Join EventManager</h2>
      <p style={styles.subtitle}>Discover and book trending events</p>

      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          name="name"
          placeholder="Full Name"
          onChange={handleChange}
          required
          style={styles.input}
        />

        <input
          name="email"
          placeholder="Email Address"
          onChange={handleChange}
          required
          style={styles.input}
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
          required
          style={styles.input}
        />

        <button type="submit" style={styles.button}>
          Create Account 
        </button>
      </form>

      <p style={styles.loginText}>
        Already have an account?{" "}
        <Link to="/login" style={styles.loginLink}>
          Login
        </Link>
      </p>
    </div>
  </div>
);

}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
  },

  card: {
    backgroundColor: "#fff",
    padding: "40px",
    borderRadius: "16px",
    width: "380px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
    textAlign: "center",
  },

  title: {
    marginBottom: "10px",
    color: "#333",
  },

  subtitle: {
    marginBottom: "25px",
    fontSize: "14px",
    color: "#777",
  },

  form: {
    display: "flex",
    flexDirection: "column",
  },

  input: {
    marginBottom: "15px",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    fontSize: "14px",
    outline: "none",
  },

  button: {
    padding: "12px",
    borderRadius: "25px",
    border: "none",
    background: "linear-gradient(90deg, #667eea, #764ba2)",
    color: "#fff",
    fontWeight: "bold",
    cursor: "pointer",
    fontSize: "15px",
  },

  loginText: {
    marginTop: "18px",
    fontSize: "14px",
  },

  loginLink: {
    color: "#764ba2",
    fontWeight: "bold",
    textDecoration: "none",
  },
};



export default Register;
