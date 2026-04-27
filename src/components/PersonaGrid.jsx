import React from 'react';
import { personas } from '../data/personas';
import './PersonaGrid.css';

const PersonaGrid = ({ onSelect }) => {
  return (
    <div className="persona-grid-container">
      <div className="persona-grid">
        {personas.map((persona, index) => {
          const Icon = persona.icon;
          return (
            <div 
              key={persona.id} 
              className="glass-card persona-card"
              onClick={() => onSelect(persona)}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="persona-icon-wrapper">
                <Icon size={24} className="persona-icon" />
              </div>
              <div className="persona-info">
                <h3>{persona.name}</h3>
                <span className="persona-role">{persona.role}</span>
                <p>{persona.description}</p>
              </div>
              <div className="persona-action">
                <span>Start Chat</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PersonaGrid;
