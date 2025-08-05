import React, { useState } from 'react';
import "../components/style.css";
import { Link, useNavigate } from 'react-router-dom';

export default function Login() {
  let navigate = useNavigate();
  const [credentials, setcredentials] = useState({ email: '', password: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch("http://localhost:5000/api/loginUser", {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: credentials.email,
        password: credentials.password
      })
    });

    const json = await response.json();

    if (!json.success) {
      if (json.message === "Incorrect password") {
        alert("❌ Incorrect password. Please try again.");
      } else if (json.message === "User not found") {
        alert("⚠️ No account found with this email.");
      } else {
        alert("Enter valid credentials");
      }
    } else {
      localStorage.setItem("userEmail", credentials.email);
      localStorage.setItem("authToken", json.authToken);
      setcredentials({ email: '', password: '' });
      navigate('/');
    }
  };

  const onChange = (event) => {
    setcredentials({ ...credentials, [event.target.name]: event.target.value });
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to right, #fffde7, #e0f2f1)"
      }}
    >
      <div className="card shadow p-4" style={{ width: "100%", maxWidth: "450px", borderRadius: "12px", backgroundColor: "#ffffff" }}>
        <h3 className="text-center mb-4 text-primary">Login</h3>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">📧 Email</label>
            <input type="email" className="form-control" name="email" value={credentials.email} onChange={onChange} required />
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label">🔒 Password</label>
            <input type="password" className="form-control" name="password" value={credentials.password} onChange={onChange} required />
          </div>

          <div className="d-grid gap-2">
            <button type="submit" className="btn btn-primary">Login</button>
            <Link to="/Createuser" className="btn btn-outline-secondary">New User? Sign Up</Link>
            <Link to="/" className="btn btn-link text-decoration-none text-muted">← Back to Home</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
