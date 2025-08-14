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
        <div className="input-section">
          <button type="button" className="attachment-button" onClick={(e) => e.stopPropagation()}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M21.44 11.05L12.25 20.24C11.1242 21.3658 9.59722 21.9983 8.005 21.9983C6.41278 21.9983 4.88583 21.3658 3.76 20.24C2.63417 19.1142 2.00168 17.5872 2.00168 15.995C2.00168 14.4028 2.63417 12.8758 3.76 11.75L12.95 2.56C13.7006 1.80944 14.7186 1.38755 15.78 1.38755C16.8414 1.38755 17.8594 1.80944 18.61 2.56C19.3606 3.31056 19.7825 4.32861 19.7825 5.39C19.7825 6.45139 19.3606 7.46944 18.61 8.22L9.41 17.41C9.03494 17.7851 8.52544 17.9961 7.995 17.9961C7.46456 17.9961 6.95506 17.7851 6.58 17.41C6.20494 17.0349 5.99389 16.5254 5.99389 15.995C5.99389 15.4646 6.20494 14.9551 6.58 14.58L15.07 6.1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          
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
        </div>

        <div className="actions-section">
          {isLoading ? (
            <button type="button" className="stop-button" onClick={onStop} title="Stop generation">
              <i className="bi bi-stop-circle"></i>
              Stop
            </button>
          ) : (
            <button type="submit" className="send-button" onClick={(e) => e.stopPropagation()} disabled={disabled}>
              <i className="bi bi-send"></i>
              Send
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default ChatInput;