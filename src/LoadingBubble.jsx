import React from 'react';
import './LoadingBubble.css';

const LoadingBubble = () => {
  return (
    <div className="chat-bubble llm loading">
      <div className="avatar">
        AI
      </div>
      <div className="loading-container">
        <div className="loading-dots">
          <div className="dot dot-1"></div>
          <div className="dot dot-2"></div>
          <div className="dot dot-3"></div>
        </div>
      </div>
    </div>
  );
};

export default LoadingBubble;