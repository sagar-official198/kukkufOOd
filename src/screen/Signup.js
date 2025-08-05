import React, { useState } from 'react';
import "../components/style.css";
import { Link, useNavigate } from 'react-router-dom';

export default function Signup() {
  const navigate = useNavigate();
  const [credentials, setcredentials] = useState({
    name: '',
    email: '',
    password: '',
    geolocation: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch("http://localhost:5000/api/createUser", {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: credentials.name,
        email: credentials.email,
        password: credentials.password,
        location: credentials.geolocation
      })
    });

    const json = await response.json();

    if (!json.success) {
      if (json.message && json.message.toLowerCase().includes("email")) {
        alert("⚠️ Email already registered. Please login or use another email.");
      } else {
        alert(json.message || "⚠️ Something went wrong. Please try again.");
      }
    } else {
      alert("✅ You are successfully signed up!");
      setcredentials({ name: '', email: '', password: '', geolocation: '' });
      navigate("/login");
    }
  };

  const onChange = (e) => {
    setcredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to right, #e0f7fa, #ffffff)"
      }}
    >
      <div className="card shadow p-4" style={{ width: "100%", maxWidth: "500px", backgroundColor: "#ffffff", borderRadius: "12px" }}>
        <h3 className="text-center mb-4 text-primary">Create an Account</h3>
        <form onSubmit={handleSubmit}>

          <div className="mb-3">
            <label htmlFor="name" className="form-label">👤 Name</label>
            <input type="text" className="form-control" name="name" value={credentials.name} onChange={onChange} required />
          </div>

          <div className="mb-3">
            <label htmlFor="email" className="form-label">📧 Email address</label>
            <input type="email" className="form-control" name="email" value={credentials.email} onChange={onChange} required />
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label">🔒 Password</label>
            <input type="password" className="form-control" name="password" value={credentials.password} onChange={onChange} required />
          </div>

          <div className="mb-4">
            <label htmlFor="geolocation" className="form-label">📍 Address</label>
            <input type="text" className="form-control" name="geolocation" value={credentials.geolocation} onChange={onChange} required />
          </div>

          <div className="d-grid gap-2">
            <button type="submit" className="btn btn-primary">Sign Up</button>
            <Link to="/login" className="btn btn-outline-secondary">Already have an account? Login</Link>
            <Link to="/" className="btn btn-link text-decoration-none text-muted">← Back to Home</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
