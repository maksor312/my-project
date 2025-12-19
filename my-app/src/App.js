import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Login from './components/Login';
import { useAuth } from './AuthContext';
import './App.css';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { setIsLoggedIn, isLoggedIn, login, logout } = useAuth();
  const navigate = useNavigate();

  const openLoginModal = () => {
    setIsModalOpen(true);
  };

  const closeLoginModal = () => {
    setIsModalOpen(false);
  };

  const goToOverviewHR = () => {
    navigate('/overview');
  };

  const goToOverviewSenior = () => {
    navigate('/overviewSenior');
  };

  const handleLogin = () => {
    login();
    closeLoginModal();
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    logout();
    setIsLoggedIn(false);
  };

  return (
    <div className="container">
      <header>
        <h1>Intern Management System</h1>
        <p className="subtitle">Centralized intern registration and coordination</p>
      </header>

      <main>
        {!isLoggedIn ? (
          <div className="card">
            <h2>Login</h2>
            <p>Sign in as user to register new interns.</p>
            <button className="btn" onClick={openLoginModal}>Go to Login</button>
          </div>
        ) : (
          <>
          <div className="main_container">    
            <div className="card">
              <h2>Open Applicants</h2>
              <p>View applications that have been assigned to HR.</p>
              <button className="btn" onClick={goToOverviewHR}>Overview</button>
            </div>

            <div className="card">
              <h2>Open Applicants</h2>
              <p>View applications that have been assigned to IT-Abteilung.</p>
              <button className="btn" onClick={goToOverviewSenior}>Overview</button>
            </div>
          </div>  
          <div>
            <div className="card">
              <button className="btn" onClick={handleLogout}>Logout</button>
            </div>
          </div>
            </>
        )}
      </main>

      {isModalOpen && !isLoggedIn && (
        <div className="modal-overlay">
          <div className="modal">
            <button className="close-btn" onClick={closeLoginModal}>X</button>
            <Login onLogin={handleLogin} />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;