import React from 'react';
import './MetricCard.css'; // Separación de responsabilidades

export default function MetricCard({ title, value, percentage, statusType }) {
  return (
    <div className="metric-card">
      <div className="metric-card-header">
        <span className="metric-title">{title}</span>
        <span className={`metric-percentage ${statusType}`}>{percentage}</span>
      </div>
      <h2 className="metric-value">{value}</h2>
    </div>
  );
}