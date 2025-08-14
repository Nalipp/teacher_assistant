import React from 'react';
import './ChatBubble.css';

const ChatBubble = ({ message, timestamp, isUser = false, isLLM = false }) => {
  const formatTime = (date) => {
    return new Date(date).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
  };

  const bubbleType = isLLM ? 'llm' : (isUser ? 'user' : 'assistant');

  return (
    <div className={`chat-bubble ${bubbleType}`}>
      <div className="avatar">
        {isLLM ? 'AI' : (isUser ? 'U' : 'TA')}
      </div>
      <div className="message-container">
        <div className="message-text">
          {message}
        </div>
        <div className="message-footer">
          <span className="timestamp">
            {formatTime(timestamp)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ChatBubble;