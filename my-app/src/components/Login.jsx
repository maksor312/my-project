import React, { useState } from 'react';
import { login } from './api';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import '../App.css';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const navigate = useNavigate();
  const { login: loginContext, setIsLoggedIn } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await login(email, password);
    console.log('User after login', result.user);
    if (result.success) {
      setErrorMsg('');
      loginContext(result.user);
      setIsLoggedIn(true);

      if (result.user.role === 'senior') {
        navigate('/overviewSenior');
      } else {
        navigate('/overview');
      }
    } else {
      setErrorMsg(result.message);
    }
  };

  return (
    <div className="login-wrapper">
      <h1>HR Login</h1>
      <p className="subtitle">Access the intern management system</p>

      <form className="login-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Email Address</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="hr@example.com"
            required
          />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
          />
        </div>

        {errorMsg && <p className="error-message">{errorMsg}</p>}

        <button className="btn" type="submit">Sign In</button>
      </form>
    </div>
  );
}

export default Login;