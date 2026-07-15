import React, { useState, useEffect } from 'react';
import Header from './componentes/Header/Header';
import MetricCard from './componentes/MetricCard/MetricCard';
import CreateTaskForm from './componentes/CreateTaskForm/CreateTaskForm';
import './index.css';

export default function App() {
  // 1. Inicializar el estado buscando si ya existen tareas en localStorage
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('taskflow_tasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const [isModalOpen, setIsModalOpen] = useState(false);

  // 2. useEffect para guardar las tareas automáticamente cada vez que la lista cambie
  useEffect(() => {
    localStorage.setItem('taskflow_tasks', JSON.stringify(tasks));
  }, [tasks]); // Se ejecuta solo cuando "tasks" se actualiza

  // 3. Función para agregar una nueva tarea al arreglo
  const handleAddTask = (newTask) => {
    setTasks((prevTasks) => [...prevTasks, { ...newTask, id: Date.now() }]);
    setIsModalOpen(false); // Cerramos el modal tras guardar
  };

  const taskMetrics = [
    { id: 1, title: 'TOTAL TASKS', value: tasks.length, percentage: '+12%', status: 'positive' },
    { id: 2, title: 'IN PROGRESS', value: tasks.filter(t => t.status === 'In Progress').length, percentage: 'Stable', status: 'stable' },
    { id: 3, title: 'COMPLETED', value: tasks.filter(t => t.status === 'Done').length, percentage: '+8%', status: 'positive' },
    { id: 4, title: 'OVERDUE', value: tasks.filter(t => t.status === 'Overdue').length, percentage: '-4%', status: 'negative' },
  ];

  return (
    <div className="app-container">
      <div className="sidebar-placeholder" style={{ width: '240px', borderRight: '1px solid #e2e8f0' }}></div>

      <div className="main-content">
        <Header userName="Alex Rivera" userRole="Product Manager" />

        <main className="dashboard-view">
          <div className="welcome-section" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h1>Good Morning, Alex</h1>
              <p>You have {tasks.length} tasks in your workspace.</p>
            </div>
            {/* Botón para abrir el modal */}
            <button className="quick-create-btn" onClick={() => setIsModalOpen(true)}>
              + Quick Create
            </button>
          </div>

          <div className="metrics-grid">
            {taskMetrics.map((metric) => (
              <MetricCard
                key={metric.id}
                title={metric.title}
                value={metric.value}
                percentage={metric.percentage}
                statusType={metric.status}
              />
            ))}
          </div>

          {/* Lista de depuración temporal para ver que las tareas se guardan */}
          <div style={{ marginTop: '30px', padding: '20px', background: '#fff', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
            <h3>Current Tasks (Stored in LocalStorage):</h3>
            <ul>
              {tasks.map(task => (
                <li key={task.id}><strong>{task.title}</strong> - {task.category} ({task.priority})</li>
              ))}
            </ul>
          </div>
        </main>
      </div>

      {/* Renderizado condicional del modal */}
      {isModalOpen && (
        <CreateTaskForm 
          onAddTask={handleAddTask} 
          onClose={() => setIsModalOpen(false)} 
        />
      )}
    </div>
  );
}