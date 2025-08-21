import React, { useState, useRef, useEffect } from 'react';
import './ChatInput.css';

const ChatInput = ({ onSendMessage, autoFocus = false, disabled = false, isLoading = false, onStop }) => {
  const [message, setMessage] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (autoFocus && inputRef.current) {
      inputRef.current.focus();
    }
  }, [autoFocus]);

  useEffect(() => {
    // Re-focus input after loading completes (when disabled changes from true to false)
    if (!disabled && inputRef.current) {
      inputRef.current.focus();
    }
  }, [disabled]);

  const handleInputChange = (e) => {
    setMessage(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim() && !disabled) {
      onSendMessage(message.trim());
      setMessage('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const handleContainerClick = () => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  return (
    <div className="chat-input-container">
      <form onSubmit={handleSubmit} className={`chat-input-form ${disabled ? 'disabled' : ''}`} onClick={handleContainerClick}>
        <div className="input-wrapper">
          <input
            ref={inputRef}
            type="text"
            value={message}
            onChange={handleInputChange}
            onKeyPress={handleKeyPress}
            placeholder="Message to teacher..."
            className="message-input"
            disabled={disabled}
          />
          
          <div className="actions-section">
            {isLoading ? (
              <button type="button" className="stop-button" onClick={onStop} title="Stop generation">
                <i className="bi bi-stop-circle"></i>
              </button>
            ) : (
              <button type="submit" className="send-button" onClick={(e) => e.stopPropagation()} disabled={disabled}>
                <img 
                  src="http://localhost:3845/assets/1276b0dae94d573c7e732441974c0b3455b357d4.svg" 
                  alt="Send" 
                  width="16" 
                  height="16"
                />
              </button>
            )}
          </div>
        </div>
      </form>
    </div>
  );
};

export default ChatInput;