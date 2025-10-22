
import React, { useState } from "react";
import "./apply.css";

function Apply() {   
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Account Created!\nUsername: ${formData.username}\nEmail: ${formData.email}`);
  };

  return (
    <section className="apply-section">
      <div className="apply-box">
        <h2>Create Account</h2>
        <form onSubmit={handleSubmit} className="apply-form">
          <label>
            Username
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Email
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </label>

          <button type="submit">Create Account</button>
        </form>

        <p className="small-text">
          Already have an account? <button className="login-btn">Login</button>
        </p>
      </div>
    </section>
  );
}

export default Apply;  



