import { useState } from 'react';
import './App.css';
import HeroSection from './components/HeroSection';
import PersonaGrid from './components/PersonaGrid';
import ChatDashboard from './components/ChatDashboard';

function App() {
  const [selectedPersona, setSelectedPersona] = useState(null);

  const handleSelectPersona = (persona) => {
    setSelectedPersona(persona);
  };

  const handleBackToGrid = () => {
    setSelectedPersona(null);
  };

  return (
    <div className="app-container">
      {!selectedPersona ? (
        <div className="landing-view">
          <HeroSection />
          <PersonaGrid onSelect={handleSelectPersona} />
        </div>
      ) : (
        <ChatDashboard 
          persona={selectedPersona} 
          onBack={handleBackToGrid} 
          onSwitchPersona={handleSelectPersona} 
        />
      )}
    </div>
  );
}

export default App;
