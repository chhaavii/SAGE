import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ZaraAvatar } from '../components/ZaraAvatar';
import { VoiceButton } from '../components/VoiceButton';
import { MessageBubble } from '../components/MessageBubble';
import { useGemini } from '../hooks/useGemini';
import { useVoice } from '../hooks/useVoice';
import '../styles/session.css';

export function Session({ onSessionComplete, onNavigateHome }) {
  const { startChat, sendMessage, hasKey } = useGemini();

  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [interimTranscript, setInterimTranscript] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [speakEnabled, setSpeakEnabled] = useState(true);
  const [studyLabel, setStudyLabel] = useState('');
  const [exchangeCount, setExchangeCount] = useState(0);
  const [confidence, setConfidence] = useState({ recall: 0, concept: 0, application: 0, edgeCases: 0 });

  const messagesEndRef = useRef(null);
  const chatReady = useRef(false);
  const isTypingRef = useRef(false);
  const speakEnabledRef = useRef(true);

  // Keep refs in sync
  useEffect(() => { isTypingRef.current = isTyping; }, [isTyping]);
  useEffect(() => { speakEnabledRef.current = speakEnabled; }, [speakEnabled]);

  // doSend as a ref-stable callback
  const doSendRef = useRef(null);

  // Voice — uses a ref callback to avoid stale closures
  const voice = useVoice({
    onTranscript: (text, isFinal) => {
      if (isFinal && text.trim()) {
        setInterimTranscript('');
        // Use the ref to call the latest doSend
        if (doSendRef.current) doSendRef.current(text);
      } else if (!isFinal) {
        setInterimTranscript(text);
      }
    },
    onSpeakEnd: () => {}
  });

  // Init chat on mount
  useEffect(() => {
    if (chatReady.current) return;
    chatReady.current = true;

    const topicText = sessionStorage.getItem('sage_topic_text') || '';
    const pdfText = sessionStorage.getItem('sage_pdf_text') || '';

    let contextBlock = '';
    if (topicText) {
      setStudyLabel(topicText.substring(0, 60));
      contextBlock = `The student wants to study: "${topicText}". Ask Socratic questions about this topic.`;
    } else if (pdfText) {
      setStudyLabel('Uploaded PDF');
      contextBlock = `The student uploaded study material. Here is the extracted text (use it as source for your Socratic questions):\n"""\n${pdfText.substring(0, 12000)}\n"""\nAsk Socratic questions based on the key concepts in this document.`;
    } else {
      setStudyLabel('General Study');
      contextBlock = 'The student wants a general study session. Ask what subject they want to explore.';
    }

    startChat(contextBlock);

    // Get Zara's opening question
    setTimeout(async () => {
      setIsTyping(true);
      try {
        const opening = await sendMessage('Begin the session. Introduce a scenario with Zara and ask the student one question. Keep it under 3 sentences.');
        setMessages([{ sender: 'zara', text: opening }]);
        if (speakEnabledRef.current) voice.speak(opening);
      } catch (err) {
        console.error('Opening message failed:', err);
        setMessages([{ sender: 'zara', text: 'Hello! What topic would you like to explore together today?' }]);
      } finally {
        setIsTyping(false);
      }
    }, 300);
  }, []);

  // Auto scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Core send function
  const doSend = useCallback(async (text) => {
    const content = (text || '').trim();
    if (!content || isTypingRef.current) return;

    voice.stopSpeaking();

    // Add user message
    setMessages(prev => [...prev, { sender: 'user', text: content }]);
    setInputText('');
    setInterimTranscript('');
    setIsTyping(true);

    const newCount = exchangeCount + 1;
    setExchangeCount(newCount);

    try {
      // Get Zara's response
      const response = await sendMessage(content);
      setMessages(prev => [...prev, { sender: 'zara', text: response }]);

      if (speakEnabledRef.current) voice.speak(response);

      // Check if this is a session close (JSON response)
      if (response.includes('"solid"') && response.includes('"shaky"')) {
        try {
          const jsonStr = response.substring(response.indexOf('{'), response.lastIndexOf('}') + 1);
          const summary = JSON.parse(jsonStr);
          onSessionComplete(summary, confidence);
          return;
        } catch (e) { /* not a summary, continue */ }
      }

      // Evaluate confidence every 3 exchanges (silently, don't pollute chat)
      if (newCount >= 3 && newCount % 3 === 0) {
        evaluateConfidenceSilently();
      }
    } catch (err) {
      console.error('Send failed:', err);
      setMessages(prev => [...prev, { sender: 'zara', text: 'Hmm, I had trouble processing that. Could you try rephrasing?' }]);
    } finally {
      setIsTyping(false);
    }
  }, [exchangeCount, confidence]);

  // Keep the ref updated so voice callbacks get the latest version
  useEffect(() => { doSendRef.current = doSend; }, [doSend]);

  // Silent confidence evaluation — uses a separate one-shot Gemini model call
  // so it doesn't pollute the main chat history or show in the chat
  const evaluateConfidenceSilently = async () => {
    try {
      // Use the chat's sendMessage but instruct Gemini to ONLY respond with JSON
      // We'll parse the response and NOT display it in chat
      const evalResponse = await sendMessage(
        '[SYSTEM INTERNAL — DO NOT DISPLAY TO STUDENT] Rate the student understanding based on the conversation so far. Respond with ONLY this JSON, no other text or explanation: {"recall":NUMBER,"concept":NUMBER,"application":NUMBER,"edgeCases":NUMBER} where each NUMBER is 0-100. After this, in your NEXT response when the student speaks, continue the Socratic dialogue normally.'
      );

      // Parse the JSON from the response
      const jsonMatch = evalResponse.match(/\{[^}]+\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        if (typeof parsed.recall === 'number' && typeof parsed.concept === 'number') {
          setConfidence({
            recall: Math.min(100, Math.max(0, Math.round(parsed.recall))),
            concept: Math.min(100, Math.max(0, Math.round(parsed.concept))),
            application: Math.min(100, Math.max(0, Math.round(parsed.application))),
            edgeCases: Math.min(100, Math.max(0, Math.round(parsed.edgeCases))),
          });
        }
      }
      // NOTE: We do NOT add this response to the messages array — it stays hidden
    } catch (e) {
      console.warn('Confidence eval skipped:', e);
    }
  };

  const handleEndSession = async () => {
    voice.stopSpeaking();
    voice.stopListening();
    setIsTyping(true);

    try {
      const response = await sendMessage(
        'The session is ending. Give a final summary as JSON: {"solid":["topics mastered"],"shaky":["topics partially understood"],"returnTo":["topics to review"],"message":"one warm closing sentence"}. Output ONLY the JSON.'
      );
      const match = response.match(/\{[\s\S]*\}/);
      if (match) {
        const summary = JSON.parse(match[0]);
        onSessionComplete(summary, confidence);
      } else {
        onSessionComplete({
          solid: ['Session topics'],
          shaky: ['Some concepts'],
          returnTo: ['Review needed'],
          message: response.substring(0, 200)
        }, confidence);
      }
    } catch (e) {
      onSessionComplete({
        solid: ['Session topics'],
        shaky: ['Concepts discussed'],
        returnTo: ['Full review'],
        message: 'Session complete. Keep studying!'
      }, confidence);
    } finally {
      setIsTyping(false);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (inputText.trim()) {
      doSend(inputText);
    }
  };

  const formatElapsed = () => {
    const s = exchangeCount;
    return `${s} exchange${s !== 1 ? 's' : ''}`;
  };

  return (
    <div className="session-container">
      {/* Sidebar */}
      <aside className="session-sidebar" role="complementary">
        <div className="sidebar-top">
          <div className="sidebar-logo">SAGE</div>

          <div className="sidebar-session-info">
            <span className="topics-title">Studying</span>
            <div className="subject-badge">{studyLabel || 'Loading...'}</div>
          </div>

          <div className="sidebar-zara-card">
            <ZaraAvatar isSpeaking={voice.isSpeaking} isThinking={isTyping} />
            <h4 className="sidebar-zara-name">Zara</h4>
            <span className="sidebar-zara-subtitle">Cognitive Mirror</span>
          </div>

          <div className="confidence-meter">
            <span className="confidence-title">Understanding</span>
            {[
              ['Recall', confidence.recall],
              ['Concept', confidence.concept],
              ['Application', confidence.application],
              ['Edge Cases', confidence.edgeCases],
            ].map(([label, val]) => (
              <div className="confidence-row" key={label}>
                <div className="confidence-label-row">
                  <span>{label}</span>
                  <span>{val}%</span>
                </div>
                <div className="confidence-bar-bg">
                  <div className="confidence-bar-fill" style={{ width: `${val}%`, transition: 'width 0.8s ease' }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="sidebar-bottom">
          <div className="toggle-wrapper">
            <span>Voice Input</span>
            <button
              type="button"
              className={`toggle-btn ${voiceEnabled ? 'active' : ''}`}
              onClick={() => { if (voiceEnabled) voice.stopListening(); setVoiceEnabled(!voiceEnabled); }}
              disabled={!voice.hasSpeechSupport}
            >
              <div className="toggle-dot"></div>
            </button>
          </div>
          <div className="toggle-wrapper">
            <span>Voice Playback</span>
            <button
              type="button"
              className={`toggle-btn ${speakEnabled ? 'active' : ''}`}
              onClick={() => { if (speakEnabled) voice.stopSpeaking(); setSpeakEnabled(!speakEnabled); }}
            >
              <div className="toggle-dot"></div>
            </button>
          </div>
          {!voice.hasSpeechSupport && (
            <div style={{ fontSize: '10px', color: 'var(--text-gold)', marginTop: '8px', opacity: 0.8, lineHeight: '1.4' }}>
              ⚠️ Voice requires opening in a separate browser tab.
            </div>
          )}
        </div>
      </aside>

      {/* Chat Area */}
      <main className="chat-area">
        <div className="chat-header">
          <button className="end-session-btn" onClick={onNavigateHome}>
            <span className="material-symbols-outlined" style={{ verticalAlign: 'middle', marginRight: '6px' }}>arrow_back</span>
            Exit
          </button>
          <div className="timer-badge">{formatElapsed()}</div>
          <button className="end-session-btn" onClick={handleEndSession}>
            End Inquiry
          </button>
        </div>

        <div className="chat-messages" role="log" aria-live="polite">
          {messages.map((msg, i) => (
            <MessageBubble key={i} message={msg} />
          ))}
          {isTyping && (
            <div className="typing-bubble">
              <span className="dot-pulse"></span>
              <span className="dot-pulse"></span>
              <span className="dot-pulse"></span>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="chat-input-wrapper">
          <form className="chat-input-form" onSubmit={handleFormSubmit}>
            <input
              type="text"
              className="chat-text-input"
              placeholder={voice.isListening ? 'Listening... speak now' : 'Type your answer...'}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              disabled={isTyping}
            />
            <div className="input-actions">
              {voiceEnabled && voice.hasSpeechSupport && (
                <VoiceButton
                  isListening={voice.isListening}
                  isProcessing={voice.isSpeaking}
                  onClick={() => voice.isListening ? voice.stopListening() : voice.startListening()}
                />
              )}
              <button
                type="submit"
                className="send-btn"
                disabled={isTyping || !inputText.trim()}
                aria-label="Send message"
              >
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </div>
          </form>
          {interimTranscript && (
            <div className="interim-speech-bar" aria-live="polite">
              <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>mic</span>
              {interimTranscript}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
