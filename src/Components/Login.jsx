import React, { useState } from "react";
import { Link } from "react-router-dom";



const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // For now just log the data, later connect to backend/auth
    console.log("Login submitted:", formData);
    alert("Login successful (demo)!");
  };

  return (
    <div className="login-container">
      <h1>KFC Login</h1>
      <form onSubmit={handleSubmit} className="login-form">
        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="login-btn">
          Login
        </button>
      </form>
      <p className="signup-text">
        Don’t have an account?<a>SignUp</a>
      </p>
    </div>
  );
};

export default Login;
