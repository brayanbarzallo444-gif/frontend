import React, { useState, useEffect } from 'react';
import axios from 'axios';
import GraficaECG from './GraficaECG';
import GraficaSPO2 from './GraficaSPO2';
import GraficaTemperatura from './GraficaTemperatura';
import GraficaBMP from './GraficaBMP';

function Dashboard() {
  const [datos, setDatos] = useState({
    ecg: [],
    spo2: [],
    temperatura: [],
    bmp: [],
    ultimo: null,
    estadisticas: null
  });
  const [cargando, setCargando] = useState(true);

  // Cargar datos iniciales
  useEffect(() => {
    const cargarDatos = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/vitales');
        const data = response.data;
        
        if (data.length > 0) {
          const ultimo = data[data.length - 1];
          setDatos(prev => ({
            ...prev,
            ecg: data.map(d => d.ecg).slice(-30),
            spo2: data.map(d => d.spo2).slice(-30),
            temperatura: data.map(d => d.temperatura).slice(-30),
            bmp: data.map(d => d.bmp).slice(-30),
            ultimo: ultimo
          }));
        }
        
        // Cargar estadísticas
        const statsResponse = await axios.get('http://localhost:5000/api/vitales/estadisticas');
        setDatos(prev => ({ ...prev, estadisticas: statsResponse.data }));
        setCargando(false);
      } catch (error) {
        console.error('Error cargando datos:', error);
        setCargando(false);
      }
    };

    cargarDatos();

    // Actualizar cada 5 segundos
    const intervalo = setInterval(() => {
      cargarDatos();
    }, 5000);

    return () => clearInterval(intervalo);
  }, []);

  // Datos de ejemplo para mostrar si no hay datos
  const dataEcg = [70, 75, 72, 78, 80, 76, 73, 71, 75, 77];
  const dataSpo2 = [98, 97, 98, 99, 97, 98, 97, 98, 99, 98];
  const dataTemp = [36.5, 36.7, 36.6, 36.8, 36.5, 36.7, 36.6, 36.8, 36.7, 36.6];
  const dataBmp = [75, 78, 76, 80, 77, 79, 76, 75, 78, 77];

  const ecgData = datos.ecg.length > 0 ? datos.ecg : dataEcg;
  const spo2Data = datos.spo2.length > 0 ? datos.spo2 : dataSpo2;
  const tempData = datos.temperatura.length > 0 ? datos.temperatura : dataTemp;
  const bmpData = datos.bmp.length > 0 ? datos.bmp : dataBmp;

  if (cargando) {
    return <div className="cargando">Cargando datos...</div>;
  }

  return (
    <div className="dashboard">
      <div className="stats-container">
        <div className="stat-card">
          <h3>❤️ ECG</h3>
          <p className="value">{datos.ultimo?.ecg || '--'} BPM</p>
          <span className="status normal">Normal</span>
        </div>
        <div className="stat-card">
          <h3>🫁 SPO2</h3>
          <p className="value">{datos.ultimo?.spo2 || '--'} %</p>
          <span className="status normal">Normal</span>
        </div>
        <div className="stat-card">
          <h3>🌡️ Temperatura</h3>
          <p className="value">{datos.ultimo?.temperatura || '--'} °C</p>
          <span className="status normal">Normal</span>
        </div>
        <div className="stat-card">
          <h3>📊 BMP</h3>
          <p className="value">{datos.ultimo?.bmp || '--'} mmHg</p>
          <span className="status normal">Normal</span>
        </div>
      </div>

      {datos.estadisticas && (
        <div className="estadisticas-container">
          <h3>📊 Estadísticas</h3>
          <div className="stats-grid">
            <div className="stat-item">
              <span>Total registros:</span>
              <strong>{datos.estadisticas.total_registros}</strong>
            </div>
            <div className="stat-item">
              <span>ECG promedio:</span>
              <strong>{datos.estadisticas.promedios.ecg} BPM</strong>
            </div>
            <div className="stat-item">
              <span>SPO2 promedio:</span>
              <strong>{datos.estadisticas.promedios.spo2} %</strong>
            </div>
            <div className="stat-item">
              <span>Temperatura promedio:</span>
              <strong>{datos.estadisticas.promedios.temperatura} °C</strong>
            </div>
          </div>
        </div>
      )}

      <div className="graficas-container">
        <div className="grafica-card">
          <h3>📈 Electrocardiograma (ECG)</h3>
          <GraficaECG data={ecgData} />
        </div>
        <div className="grafica-card">
          <h3>📈 Saturación de Oxígeno (SPO2)</h3>
          <GraficaSPO2 data={spo2Data} />
        </div>
        <div className="grafica-card">
          <h3>📈 Temperatura Corporal</h3>
          <GraficaTemperatura data={tempData} />
        </div>
        <div className="grafica-card">
          <h3>📈 Presión Arterial (BMP)</h3>
          <GraficaBMP data={bmpData} />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
