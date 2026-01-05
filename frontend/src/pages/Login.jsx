
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/api';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Email and password are required');
      return;
    }

    try {
      const res = await api.post('/auth/login', { email, password });
      console.log('Login successful:', res.data);
      localStorage.setItem('token', res.data.accessToken);
      navigate('/dashboard');
    } catch (err) {
      console.error('Login error:', err);
      const message = err.response?.data?.message || err.message || 'Login failed';
      setError(message);
    }
  };

  return (
    <div className="auth-container">
      <h2>Welcome Back</h2>
      <p className="auth-subtitle">Sign in to your account</p>

      {error && <div className="error">{error}</div>}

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
            autocomplete="given-name" 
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
            autocomplete="given-name" 
          />
        </div>

        <button type="submit">Sign In</button>
      </form>

      <div className="auth-link">
        Don't have an account? <Link to="/signup">Sign up here</Link>
      </div>
    </div>
  );
}
