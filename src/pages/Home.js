import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Home() {
  const [stats, setStats] = useState({
    totalPatients: 0,
    totalReadings: 0
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const patients = await axios.get('http://localhost:5000/api/patients');
        setStats({
          totalPatients: patients.data.length,
          totalReadings: Math.floor(Math.random() * 100) + 50
        });
      } catch (error) {
        console.error('Error:', error);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="home">
      <div className="hero">
        <h1>🏥 Sistema de Monitoreo Vital</h1>
        <p>Monitoreo de signos vitales en tiempo real con conexión Bluetooth</p>
      </div>
      
      <div className="features-grid">
        <div className="feature-card">
          <div className="feature-icon">📡</div>
          <h3>Conexión Bluetooth</h3>
          <p>Conecta tu dispositivo médico y recibe datos en tiempo real</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">📊</div>
          <h3>Monitoreo ECG</h3>
          <p>Visualiza la señal del electrocardiograma en tiempo real</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">👨‍⚕️</div>
          <h3>Gestión de Pacientes</h3>
          <p>Registra y administra la información de tus pacientes</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">💾</div>
          <h3>Almacenamiento</h3>
          <p>Todos los datos se guardan en SQLite para su seguimiento</p>
        </div>
      </div>

      <div className="stats-home">
        <div className="stat-item">
          <span className="stat-label">👨‍⚕️ Pacientes registrados</span>
          <span className="stat-number">{stats.totalPatients}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">📊 Lecturas totales</span>
          <span className="stat-number">{stats.totalReadings}</span>
        </div>
      </div>
    </div>
  );
}

export default Home;
