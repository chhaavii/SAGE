import React from 'react';
import { ZaraAvatar } from './ZaraAvatar';

export function MessageBubble({ message }) {
  const { sender, text } = message;
  const isZara = sender === 'zara' || sender === 'sage';
  
  // Clean up JSON block if present in the text
  let displayText = text;
  if (text.trim().startsWith('{') && text.trim().endsWith('}')) {
    try {
      const parsed = JSON.parse(text);
      displayText = parsed.message || "I have prepared the session summary. Let's examine the results.";
    } catch (e) {
      // Fallback if JSON parsing fails
      displayText = "Session summary prepared.";
    }
  } else if (text.includes('{') && text.includes('}')) {
    // If JSON is mixed in, extract the text before/after or just parse and use the message
    try {
      const jsonStart = text.indexOf('{');
      const jsonEnd = text.lastIndexOf('}') + 1;
      const jsonStr = text.substring(jsonStart, jsonEnd);
      const parsed = JSON.parse(jsonStr);
      
      const beforeJson = text.substring(0, jsonStart).trim();
      const afterJson = text.substring(jsonEnd).trim();
      
      displayText = [beforeJson, parsed.message, afterJson].filter(Boolean).join('\n') || "I have prepared the session summary.";
    } catch (e) {
      displayText = text.replace(/\{[^]*\}/g, '').trim();
    }
  }

  return (
    <div className={`message-bubble-wrapper ${isZara ? 'zara' : 'user'} message-enter`}>
      <div className="message-bubble-container">
        {isZara && (
          <div className="message-avatar" aria-hidden="true">
            <ZaraAvatar isSpeaking={false} isThinking={false} size="sm" />
          </div>
        )}
        <div className="message-bubble">
          {displayText}
        </div>
      </div>
    </div>
  );
}
