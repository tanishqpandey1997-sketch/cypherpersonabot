import React from 'react';
import './HeroSection.css';

const HeroSection = () => {
  return (
    <div className="hero-section">
      <div className="hero-badge">CypherConnect Labs</div>
      <h1 className="hero-title">
        Persona <span className="hero-accent">Chatbot</span>
      </h1>
      <p className="hero-subtitle">
        Learn, collaborate, and grow with AI-powered creator personas.
      </p>
    </div>
  );
};

export default HeroSection;
