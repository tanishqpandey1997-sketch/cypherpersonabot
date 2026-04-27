import React, { useEffect, useRef } from 'react';
import './ChatMessages.css';

const ChatMessages = ({ messages, isTyping, personaName, personaIcon: PersonaIcon }) => {
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  return (
    <div className="chat-messages">
      {messages.length === 0 && !isTyping && (
        <div className="chat-empty-state">
          <div className="chat-empty-icon">
            <PersonaIcon size={32} />
          </div>
          <h3>Chat with {personaName}</h3>
          <p>Send a message or pick a prompt below to get started.</p>
        </div>
      )}

      {messages.map((msg, idx) => (
        <div key={idx} className={`chat-message-wrapper ${msg.sender === 'user' ? 'is-user' : 'is-persona'}`}>
          {msg.sender === 'persona' && (
            <div className="message-avatar">
              <PersonaIcon size={16} />
            </div>
          )}
          <div className="chat-message-content">
            <div className="chat-bubble">
              {msg.text}
            </div>
            <span className="chat-timestamp">
              {msg.timestamp || new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
        </div>
      ))}

      {isTyping && (
        <div className="chat-message-wrapper is-persona">
          <div className="message-avatar">
            <PersonaIcon size={16} />
          </div>
          <div className="chat-message-content">
            <div className="chat-bubble typing-indicator">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        </div>
      )}
      <div ref={messagesEndRef} />
    </div>
  );
};

export default ChatMessages;
