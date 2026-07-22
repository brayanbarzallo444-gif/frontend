import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Patients from './pages/Patients';
import Monitoring from './pages/Monitoring';
import './styles/App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <nav className="navbar">
          <div className="nav-brand">🫀 VitalMonitor</div>
          <ul className="nav-links">
            <li><Link to="/">🏠 Inicio</Link></li>
            <li><Link to="/patients">👨‍⚕️ Pacientes</Link></li>
            <li><Link to="/monitoring">📡 Monitoreo</Link></li>
          </ul>
        </nav>
        <div className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/patients" element={<Patients />} />
            <Route path="/monitoring" element={<Monitoring />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
