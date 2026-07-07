import React from 'react';
import Header from './componentes/Header/Header';
import MetricCard from "./componentes/MetricCard/MetricCard";
import CreateTaskForm from './componentes/CreateTaskForm/CreateTaskForm';
import './index.css'; // Aquí puedes poner los estilos de layout general (flexbox de la app)

export default function App() {
  // Datos simulados de tu interfaz de Figma
  const taskMetrics = [
    { id: 1, title: 'TOTAL TASKS', value: 128, percentage: '+12%', status: 'positive' },
    { id: 2, title: 'IN PROGRESS', value: 42, percentage: 'Stable', status: 'stable' },
    { id: 3, title: 'COMPLETED', value: 76, percentage: '+8%', status: 'positive' },
    { id: 4, title: 'OVERDUE', value: 10, percentage: '-4%', status: 'negative' },
  ];

  return (
    <div className="app-container">
      {/* Espacio reservado para el <Sidebar /> */}
      <div className="sidebar-placeholder" style={{ width: '240px', borderRight: '1px solid #e2e8f0' }}></div>

      <div className="main-content">
        <Header userName="Alex Rivera" userRole="Product Manager" />

        <main className="dashboard-view">
          <div className="welcome-section">
            <h1>Good Morning, Alex</h1>
            <p>You have 12 tasks to complete today. Let's make it productive.</p>
          </div>

          {/* Renderizado dinámico por props */}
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
        </main>
      </div>
      <div className="app-container">
    {/* ... lo que tenías ayer ... */}
    <CreateTaskForm /> 
  </div>
    </div>
    
  );
}