import { useState, useEffect, useRef } from 'react';

export function useSession() {
  const [sessionActive, setSessionActive] = useState(false);
  const [subject, setSubject] = useState('');
  const [topics, setTopics] = useState('');
  const [timeAvailable, setTimeAvailable] = useState('No limit');
  const [timeRemaining, setTimeRemaining] = useState(null); // in seconds
  const [elapsedTime, setElapsedTime] = useState(0); // in seconds
  const [messages, setMessages] = useState([]);
  const [exchangesCount, setExchangesCount] = useState(0);
  const [confidence, setConfidence] = useState({
    recall: 0,
    concept: 0,
    application: 0,
    edgeCases: 0
  });

  // Load session setup from sessionStorage on mount if available
  useEffect(() => {
    const storedSubject = sessionStorage.getItem('sage_subject');
    const storedTopics = sessionStorage.getItem('sage_topics');
    const storedTime = sessionStorage.getItem('sage_time_limit');
    
    if (storedSubject) setSubject(storedSubject);
    if (storedTopics) setTopics(storedTopics);
    if (storedTime) {
      setTimeAvailable(storedTime);
      initializeTimer(storedTime);
    }
  }, []);

  const initializeTimer = (timeStr) => {
    if (timeStr.includes('10')) {
      setTimeRemaining(10 * 60);
    } else if (timeStr.includes('20')) {
      setTimeRemaining(20 * 60);
    } else if (timeStr.includes('30')) {
      setTimeRemaining(30 * 60);
    } else {
      setTimeRemaining(null); // No limit
    }
  };

  // Timer countdown / count-up ticking
  useEffect(() => {
    if (!sessionActive) return;

    const interval = setInterval(() => {
      setElapsedTime(prev => prev + 1);
      
      if (timeRemaining !== null) {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            clearInterval(interval);
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [sessionActive, timeRemaining]);

  const startSession = (sub, top, time) => {
    sessionStorage.setItem('sage_subject', sub);
    sessionStorage.setItem('sage_topics', top);
    sessionStorage.setItem('sage_time_limit', time);
    
    setSubject(sub);
    setTopics(top);
    setTimeAvailable(time);
    initializeTimer(time);
    
    setMessages([]);
    setExchangesCount(0);
    setElapsedTime(0);
    setConfidence({ recall: 0, concept: 0, application: 0, edgeCases: 0 });
    setSessionActive(true);
  };

  const addMessage = (sender, text) => {
    setMessages(prev => [...prev, { sender, text, timestamp: new Date() }]);
    
    if (sender === 'user') {
      setExchangesCount(prev => prev + 1);
    }
  };

  // setConfidence is exposed so Session.jsx can update it via Gemini evaluation

  const endSession = () => {
    setSessionActive(false);
  };

  // LocalStorage helper to save/retrieve spaced repetition schedule
  const getSpacedRepetition = () => {
    const list = localStorage.getItem('spaced_repetition');
    return list ? JSON.parse(list) : [];
  };

  const saveSpacedRepetition = (returnToTopics) => {
    if (!returnToTopics || returnToTopics.length === 0) return;
    
    const currentList = getSpacedRepetition();
    const newItems = returnToTopics.map(topic => ({
      subject,
      topic,
      createdAt: new Date().toISOString(),
      reviewDates: {
        tomorrow: new Date(Date.now() + 24 * 60 * 60 * 1000).toLocaleDateString(),
        inTwoDays: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toLocaleDateString()
      }
    }));

    // Filter duplicates
    const combined = [...newItems, ...currentList].filter(
      (item, idx, self) => self.findIndex(t => t.topic === item.topic && t.subject === item.subject) === idx
    );
    
    localStorage.setItem('spaced_repetition', JSON.stringify(combined));
  };

  return {
    sessionActive,
    subject,
    topics,
    timeAvailable,
    timeRemaining,
    elapsedTime,
    messages,
    setMessages,
    confidence,
    setConfidence,
    exchangesCount,
    startSession,
    addMessage,
    endSession,
    getSpacedRepetition,
    saveSpacedRepetition
  };
}
