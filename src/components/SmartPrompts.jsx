import React from 'react';
import './SmartPrompts.css';

const prompts = [
  "Review my bars",
  "Find collaborators",
  "Improve my hook",
  "Event strategy",
  "Mix feedback"
];

const SmartPrompts = ({ onSelectPrompt }) => {
  return (
    <div className="smart-prompts-container">
      <div className="smart-prompts-scroll">
        {prompts.map((prompt, index) => (
          <button 
            key={index} 
            className="prompt-chip"
            onClick={() => onSelectPrompt(prompt)}
          >
            {prompt}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SmartPrompts;
