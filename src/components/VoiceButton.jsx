import React from 'react';

export function VoiceButton({ isListening, isProcessing, onClick }) {
  let btnClass = 'voice-btn-mic ';
  let icon = 'mic';
  let ariaLabel = 'Start listening';

  if (isListening) {
    btnClass += 'listening pulsing-ring';
    icon = 'mic_off';
    ariaLabel = 'Stop listening';
  } else if (isProcessing) {
    btnClass += 'processing';
    ariaLabel = 'Processing voice';
  } else {
    btnClass += 'idle';
  }

  return (
    <div className="voice-btn-container">
      <button 
        type="button" 
        className={btnClass}
        onClick={onClick}
        disabled={isProcessing}
        aria-label={ariaLabel}
        title={ariaLabel}
      >
        {isProcessing ? (
          <div className="spinner" style={{ width: '16px', height: '16px' }}></div>
        ) : (
          <span className="material-symbols-outlined">{icon}</span>
        )}
      </button>
      
      {isListening && (
        <div className="voice-waveform-container" aria-hidden="true">
          <div className="waveform-bar"></div>
          <div className="waveform-bar"></div>
          <div className="waveform-bar"></div>
          <div className="waveform-bar"></div>
          <div className="waveform-bar"></div>
        </div>
      )}
    </div>
  );
}
