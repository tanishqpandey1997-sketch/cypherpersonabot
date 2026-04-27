import React, { useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import { personas } from '../data/personas';
import ChatMessages from './ChatMessages';
import SmartPrompts from './SmartPrompts';
import ChatInput from './ChatInput';
import './ChatDashboard.css';

import { generatePersonaResponse } from '../utils/responseGenerator';

const ChatDashboard = ({ persona, onBack, onSwitchPersona }) => {
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);

  const handleSendMessage = (text) => {
    // Add user message
    const newMessages = [...messages, { sender: 'user', text }];
    setMessages(newMessages);
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const replyText = generatePersonaResponse(persona.id, text);
      setMessages([...newMessages, { sender: 'persona', text: replyText }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="chat-dashboard animate-fade-in">
      {/* Sidebar */}
      <div className="chat-sidebar glass-panel">
        <button className="back-btn" onClick={onBack}>
          <ChevronLeft size={20} />
          <span>Back</span>
        </button>
        
        <div className="sidebar-personas">
          <h4 className="sidebar-title">Personas</h4>
          {personas.map((p) => (
            <div 
              key={p.id} 
              className={`sidebar-persona-item ${p.id === persona.id ? 'active' : ''}`}
              onClick={() => {
                if (p.id !== persona.id) {
                  setMessages([]); // Reset messages on switch
                  onSwitchPersona(p);
                }
              }}
            >
              <div className="sidebar-icon">
                <p.icon size={16} />
              </div>
              <div className="sidebar-info">
                <span className="sidebar-name">{p.name}</span>
                <span className="sidebar-role">{p.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="chat-main">
        <div className="chat-header glass-panel">
          <div className="chat-header-info">
            <div className="header-icon" style={{ backgroundColor: 'rgba(255,255,255,0.05)', color: persona.color || 'var(--color-white)' }}>
              <persona.icon size={24} />
            </div>
            <div>
              <h2>{persona.name}</h2>
              <span>{persona.description}</span>
            </div>
          </div>
        </div>

        <ChatMessages 
          messages={messages} 
          isTyping={isTyping} 
          personaName={persona.name}
          personaIcon={persona.icon}
        />
        
        <SmartPrompts onSelectPrompt={handleSendMessage} />
        
        <ChatInput onSendMessage={handleSendMessage} isTyping={isTyping} />
      </div>
    </div>
  );
};

export default ChatDashboard;
