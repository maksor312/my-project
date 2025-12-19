import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './AuthContext';
import App from './App';
import Overview from './components/Overview';
import OverviewSenior from './components/OverviewSenior';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <AuthProvider>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/overview" element={<Overview />} />
        <Route path="/overviewSenior" element={<OverviewSenior />} />
      </Routes>
    </BrowserRouter>
  </AuthProvider>
);