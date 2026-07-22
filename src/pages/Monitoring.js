import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import GraficaECG from '../components/GraficaECG';

function Monitoring() {
  const [patients, setPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState('');
  const [deviceConnected, setDeviceConnected] = useState(false);
  const [isMonitoring, setIsMonitoring] = useState(false);
  const [error, setError] = useState('');
  const [vitals, setVitals] = useState({
    ecgData: [],
    currentEcg: null,
    spo2: null,
    temperatura: null,
    bmp: null
  });

  const intervalRef = useRef(null);

  useEffect(() => {
    fetchPatients();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const fetchPatients = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/patients');
      setPatients(response.data);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const toggleBluetooth = () => {
    if (!selectedPatient) {
      setError('⚠️ Selecciona un paciente primero');
      return;
    }
    setError('');
    setDeviceConnected(!deviceConnected);
    
    if (!deviceConnected) {
      setIsMonitoring(true);
      startMonitoring();
    } else {
      setIsMonitoring(false);
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
  };

  const startMonitoring = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    
    intervalRef.current = setInterval(() => {
      if (isMonitoring) {
        const newEcg = Math.floor(Math.random() * 40) + 60;
        const newSpo2 = Math.floor(Math.random() * 10) + 90;
        const newTemp = (Math.random() * 2 + 36).toFixed(1);
        const newBmp = Math.floor(Math.random() * 30) + 60;

        setVitals(prev => ({
          ecgData: [...prev.ecgData, newEcg].slice(-50),
          currentEcg: newEcg,
          spo2: newSpo2,
          temperatura: parseFloat(newTemp),
          bmp: newBmp
        }));

        if (selectedPatient) {
          axios.post('http://localhost:5000/api/vitals', {
            patient_id: parseInt(selectedPatient),
            ecg: newEcg,
            spo2: newSpo2,
            temperatura: parseFloat(newTemp),
            bmp: newBmp
          }).catch(err => console.error('Error saving:', err));
        }
      }
    }, 2000);
  };

  return (
    <div className="monitoring">
      <h2>📡 Monitoreo en Tiempo Real</h2>
      
      <div className="monitoring-controls">
        <div className="control-group">
          <label>Paciente:</label>
          <select
            value={selectedPatient}
            onChange={(e) => setSelectedPatient(e.target.value)}
            className="patient-select"
          >
            <option value="">Seleccionar</option>
            {patients.map(p => (
              <option key={p.id} value={p.id}>
                {p.nombre} {p.apellidos}
              </option>
            ))}
          </select>
        </div>

        <div className="control-group">
          <button 
            className={deviceConnected ? 'bluetooth-btn connected' : 'bluetooth-btn disconnected'}
            onClick={toggleBluetooth}
          >
            {deviceConnected ? '📡 Desconectar' : '📡 Conectar Bluetooth'}
          </button>
          <span className={deviceConnected ? 'status-indicator connected' : 'status-indicator disconnected'}>
            {deviceConnected ? '✅ Conectado' : '⭕ Desconectado'}
          </span>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="vitals-grid">
        <div className="vital-card">
          <div className="vital-header">❤️ ECG</div>
          <div className="vital-value">{vitals.currentEcg || '--'} <span className="unit">BPM</span></div>
          <div className={vitals.currentEcg ? (vitals.currentEcg >= 60 && vitals.currentEcg <= 100 ? 'vital-status normal' : 'vital-status warning') : 'vital-status inactive'}>
            {vitals.currentEcg ? (vitals.currentEcg >= 60 && vitals.currentEcg <= 100 ? '✅ Normal' : '⚠️ Alerta') : 'Esperando...'}
          </div>
        </div>

        <div className="vital-card">
          <div className="vital-header">🫁 SPO2</div>
          <div className="vital-value">{vitals.spo2 || '--'} <span className="unit">%</span></div>
          <div className={vitals.spo2 ? (vitals.spo2 >= 95 ? 'vital-status normal' : 'vital-status warning') : 'vital-status inactive'}>
            {vitals.spo2 ? (vitals.spo2 >= 95 ? '✅ Normal' : '⚠️ Alerta') : 'Esperando...'}
          </div>
        </div>

        <div className="vital-card">
          <div className="vital-header">🌡️ Temperatura</div>
          <div className="vital-value">{vitals.temperatura || '--'} <span className="unit">°C</span></div>
          <div className={vitals.temperatura ? (vitals.temperatura >= 36 && vitals.temperatura <= 37.5 ? 'vital-status normal' : 'vital-status warning') : 'vital-status inactive'}>
            {vitals.temperatura ? (vitals.temperatura >= 36 && vitals.temperatura <= 37.5 ? '✅ Normal' : '⚠️ Alerta') : 'Esperando...'}
          </div>
        </div>

        <div className="vital-card">
          <div className="vital-header">📊 BMP</div>
          <div className="vital-value">{vitals.bmp || '--'} <span className="unit">mmHg</span></div>
          <div className={vitals.bmp ? (vitals.bmp >= 60 && vitals.bmp <= 80 ? 'vital-status normal' : 'vital-status warning') : 'vital-status inactive'}>
            {vitals.bmp ? (vitals.bmp >= 60 && vitals.bmp <= 80 ? '✅ Normal' : '⚠️ Alerta') : 'Esperando...'}
          </div>
        </div>
      </div>

      <div className="ecg-container">
        <h3>📈 Electrocardiograma (ECG) en Tiempo Real</h3>
        {deviceConnected ? (
          <div className="ecg-graph">
            <GraficaECG data={vitals.ecgData.length > 0 ? vitals.ecgData : [70, 72, 75, 78, 76, 73, 71, 74]} />
          </div>
        ) : (
          <div className="no-connection">
            <div className="no-connection-icon">📡</div>
            <p>Conecta el dispositivo Bluetooth para ver el ECG en tiempo real</p>
            <p className="hint">Selecciona un paciente y presiona "Conectar Bluetooth"</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Monitoring;
