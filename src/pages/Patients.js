import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Patients() {
  const [patients, setPatients] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [formData, setFormData] = useState({
    nombre: '',
    apellidos: '',
    edad: '',
    genero: '',
    peso: '',
    altura: '',
    tipo_sangre: '',
    alergias: '',
    telefono: '',
    email: ''
  });

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/patients');
      setPatients(response.data);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        await axios.put(`http://localhost:5000/api/patients/${editing}`, formData);
      } else {
        await axios.post('http://localhost:5000/api/patients', formData);
      }
      fetchPatients();
      setShowForm(false);
      setEditing(null);
      resetForm();
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Eliminar este paciente?')) {
      try {
        await axios.delete(`http://localhost:5000/api/patients/${id}`);
        fetchPatients();
      } catch (error) {
        console.error('Error:', error);
      }
    }
  };

  const handleEdit = (patient) => {
    setEditing(patient.id);
    setFormData(patient);
    setShowForm(true);
  };

  const resetForm = () => {
    setFormData({
      nombre: '',
      apellidos: '',
      edad: '',
      genero: '',
      peso: '',
      altura: '',
      tipo_sangre: '',
      alergias: '',
      telefono: '',
      email: ''
    });
  };

  return (
    <div className="patients">
      <div className="header-actions">
        <h2>👨‍⚕️ Gestión de Pacientes</h2>
        <button className="btn-primary" onClick={() => {
          setShowForm(!showForm);
          setEditing(null);
          resetForm();
        }}>
          {showForm ? '❌ Cancelar' : '➕ Nuevo Paciente'}
        </button>
      </div>

      {showForm && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>{editing ? '✏️ Editar Paciente' : '📝 Nuevo Paciente'}</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <input
                  type="text"
                  placeholder="Nombre*"
                  value={formData.nombre}
                  onChange={(e) => setFormData({...formData, nombre: e.target.value})}
                  required
                />
                <input
                  type="text"
                  placeholder="Apellidos*"
                  value={formData.apellidos}
                  onChange={(e) => setFormData({...formData, apellidos: e.target.value})}
                  required
                />
                <input
                  type="number"
                  placeholder="Edad*"
                  value={formData.edad}
                  onChange={(e) => setFormData({...formData, edad: e.target.value})}
                  required
                />
                <select
                  value={formData.genero}
                  onChange={(e) => setFormData({...formData, genero: e.target.value})}
                  required
                >
                  <option value="">Género*</option>
                  <option value="Masculino">Masculino</option>
                  <option value="Femenino">Femenino</option>
                </select>
                <input
                  type="number"
                  placeholder="Peso (kg)"
                  value={formData.peso}
                  onChange={(e) => setFormData({...formData, peso: e.target.value})}
                />
                <input
                  type="number"
                  placeholder="Altura (cm)"
                  value={formData.altura}
                  onChange={(e) => setFormData({...formData, altura: e.target.value})}
                />
                <input
                  type="text"
                  placeholder="Tipo Sangre"
                  value={formData.tipo_sangre}
                  onChange={(e) => setFormData({...formData, tipo_sangre: e.target.value})}
                />
                <input
                  type="text"
                  placeholder="Alergias"
                  value={formData.alergias}
                  onChange={(e) => setFormData({...formData, alergias: e.target.value})}
                />
                <input
                  type="tel"
                  placeholder="Teléfono"
                  value={formData.telefono}
                  onChange={(e) => setFormData({...formData, telefono: e.target.value})}
                />
                <input
                  type="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
              <div className="form-actions">
                <button type="submit" className="btn-save">💾 Guardar</button>
                <button type="button" className="btn-cancel" onClick={() => {
                  setShowForm(false);
                  setEditing(null);
                  resetForm();
                }}>❌ Cancelar</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="patients-grid">
        {patients.map((patient) => (
          <div className="patient-card" key={patient.id}>
            <div className="patient-header">
              <h3>{patient.nombre} {patient.apellidos}</h3>
              <div className="patient-actions">
                <button className="btn-edit" onClick={() => handleEdit(patient)}>✏️</button>
                <button className="btn-delete" onClick={() => handleDelete(patient.id)}>🗑️</button>
              </div>
            </div>
            <div className="patient-info">
              <p><strong>Edad:</strong> {patient.edad} años</p>
              <p><strong>Género:</strong> {patient.genero}</p>
              {patient.peso && <p><strong>Peso:</strong> {patient.peso} kg</p>}
              {patient.altura && <p><strong>Altura:</strong> {patient.altura} cm</p>}
              {patient.tipo_sangre && <p><strong>Sangre:</strong> {patient.tipo_sangre}</p>}
              {patient.telefono && <p><strong>Tel:</strong> {patient.telefono}</p>}
              {patient.email && <p><strong>Email:</strong> {patient.email}</p>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Patients;
