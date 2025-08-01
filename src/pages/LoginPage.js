import React, { useState } from 'react';
import { login } from '../services/Api';
import { useNavigate } from 'react-router-dom';
import './Login-reg.css';

function LoginPage() {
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
      const res = await login(form);
      localStorage.setItem("token", res.data.token);
      navigate("/notes");
    } catch (err) {
      setError(err.response?.data?.error || "Login failed");
    }
  };

  return (
    <div>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <div className='login-container'>
      <form className='login-form' onSubmit={handleSubmit}>
        <h3>Cruds App!</h3>
        <div>
        <input name="email" type="email" placeholder="Email" onChange={handleChange} required /></div>      
        <div><input name="password" type="password" placeholder="Password" onChange={handleChange} required /></div>
        <button type="submit">Login</button>
      <p>Don't have an account? <a href="/register">Register</a></p>
      </form>
      </div>
    </div>
  );
}

export default LoginPage;
