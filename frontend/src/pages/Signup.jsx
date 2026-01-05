import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/api';

export default function Signup() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!email || !password) {
      setError('Email and password are required');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    try {
      const res = await api.post('/auth/signup', { email, password });
      console.log('Signup successful:', res.data);
      setSuccess('Account created. Please login.');
      setTimeout(() => navigate('/'), 1500);
    } catch (err) {
      console.error('Signup error:', err);
      const message = err.response?.data?.message || err.message || 'Signup failed';
      setError(message);
    }

  };

  return (
    <div className="auth-container">
      <h2>Create Account</h2>
      <p className="auth-subtitle">Join us today</p>

      {error && <div className="error">{error}</div>}
      {success && <div className="success">{success}</div>}

      <form onSubmit={submit}>
        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            value={email}
            required
            onChange={e => setEmail(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="••••••••"
            value={password}
            required
            onChange={e => setPassword(e.target.value)}
          />
        </div>

        <button type="submit">Create Account</button>
      </form>

      <div className="auth-link">
        Already have an account? <Link to="/">Sign in here</Link>
      </div>
    </div>
  );
}
