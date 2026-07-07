import React, { useState } from 'react';
import './CreateTaskForm.css';

export default function CreateTaskForm() {
  // 1. Definimos los estados para cada campo del formulario de tu diseño
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [dueDate, setDueDate] = useState('');
  const [category, setCategory] = useState('Design');

  // 2. Función para manejar el envío del formulario
  const handleSubmit = (e) => {
    e.preventDefault(); // Evita que la página se recargue
    
    // Creamos el objeto con la estructura de tu diseño
    const newTask = {
      title,
      description,
      priority,
      dueDate,
      category,
      status: 'Pending' // Estado inicial por defecto
    };

    console.log('Nueva tarea creada de forma limpia:', newTask);
    
    // Limpiamos los campos del formulario después de enviar (Buena práctica)
    setTitle('');
    setDescription('');
    setPriority('Medium');
    setDueDate('');
    setCategory('Design');
  };

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <div className="modal-header">
          <h2>Create New Task</h2>
          <button className="close-btn">×</button>
        </div>

        <form onSubmit={handleSubmit} className="task-form">
          {/* Input de Título */}
          <div className="form-group">
            <label>Task Title</label>
            <input 
              type="text" 
              placeholder="e.g. Design Landing Page Hero Section"
              value={title}
              onChange={(e) => setTitle(e.target.value)} // Controlando el input
              required
            />
          </div>

          {/* Input de Descripción */}
          <div className="form-group">
            <label>Description</label>
            <textarea 
              placeholder="Describe the details of this task..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          {/* Fila de Prioridad y Fecha */}
          <div className="form-row">
            <div className="form-group">
              <label>Priority</label>
              <select value={priority} onChange={(e) => setPriority(e.target.value)}>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>

            <div className="form-group">
              <label>Due Date</label>
              <input 
                type="date" 
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />
            </div>
          </div>

          {/* Selector de Categorías estilizado */}
          <div className="form-group">
            <label>Category</label>
            <div className="category-options">
              {['Design', 'Marketing', 'Development', 'Product'].map((cat) => (
                <button
                  type="button"
                  key={cat}
                  className={`category-btn ${category === cat ? 'active' : ''}`}
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Acciones del Formulario */}
          <div className="form-actions">
            <button type="button" className="cancel-btn">Cancel</button>
            <button type="submit" className="submit-btn">Create Task</button>
          </div>
        </form>
      </div>
    </div>
  );
}