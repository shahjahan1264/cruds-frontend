import React, { useState } from 'react';
import { register } from '../services/Api.js';
import { useNavigate } from 'react-router-dom';
import './Login-reg.css';

function RegisterPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
     const res= await register(form);
      const token = res.data.token;

    if (token) {
      localStorage.setItem("token", token);
      navigate("/notes"); 
    }
    } catch (err) {
      setError(err.response?.data?.error || "Registration failed");
    }
  };

  return (
    <div>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <div className='login-container'>
      <form className='login-form' onSubmit={handleSubmit}>
        <h2>Register</h2>
        <input name="email" type="email" placeholder="Email" onChange={handleChange} required />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} required />
        <button type="submit">Register</button>
       <p>Already have an account? <a href="/login">Login</a></p>
      </form>
      </div>
    </div>
  );
}

export default RegisterPage;
