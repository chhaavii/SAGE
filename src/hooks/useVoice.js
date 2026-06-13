import { useState, useRef, useEffect } from 'react';

export function useVoice({ onTranscript, onSpeakEnd }) {
  const recognitionRef = useRef(null);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voices, setVoices] = useState([]);

  const latestTranscriptRef = useRef('');
  const sentFinalRef = useRef(false);

  // Load voices dynamically when they change or load in browser
  useEffect(() => {
    const updateVoices = () => {
      setVoices(window.speechSynthesis?.getVoices() || []);
    };
    
    updateVoices();
    if (window.speechSynthesis) {
      window.speechSynthesis.onvoiceschanged = updateVoices;
    }
  }, []);

  const startListening = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Speech recognition is not supported in this browser. Please use Chrome or Safari.");
      return;
    }

    // Cancel text reading to prevent speech overlaps
    stopSpeaking();
    latestTranscriptRef.current = '';
    sentFinalRef.current = false;

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    recognition.onresult = (e) => {
      const transcript = Array.from(e.results).map(r => r[0].transcript).join('');
      latestTranscriptRef.current = transcript;
      const isFinal = e.results[e.results.length - 1].isFinal;
      if (isFinal) {
        sentFinalRef.current = true;
      }
      if (onTranscript) {
        onTranscript(transcript, isFinal);
      }
    };

    recognition.onend = () => {
      setIsListening(false);
      // Only send buffered transcript if it wasn't already sent as a final result
      if (!sentFinalRef.current && latestTranscriptRef.current.trim() && onTranscript) {
        onTranscript(latestTranscriptRef.current, true);
      }
      latestTranscriptRef.current = '';
      sentFinalRef.current = false;
    };

    recognition.onerror = (err) => {
      console.error("Speech recognition error:", err);
      setIsListening(false);
      
      if (err.error === 'not-allowed') {
        alert("Microphone access is blocked. If you are previewing SAGE inside an IDE panel (like Google IDX), you must open the preview in a new browser tab to grant microphone permission.");
      } else if (err.error === 'service-not-allowed') {
        alert("Speech recognition service is blocked by iframe policy. Please open this app in a dedicated browser tab.");
      } else if (err.error !== 'no-speech') {
        console.warn("Speech recognition error status:", err.error);
      }
    };

    try {
      recognition.start();
      recognitionRef.current = recognition;
      setIsListening(true);
    } catch (e) {
      console.error("Failed to start speech recognition:", e);
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    setIsListening(false);
  };

  const speak = (text) => {
    if (!window.speechSynthesis) return;

    window.speechSynthesis.cancel();
    
    // Remove JSON block if Gemini speaks the final output
    let cleanText = text;
    if (text.trim().startsWith('{') && text.trim().endsWith('}')) {
      try {
        const parsed = JSON.parse(text);
        cleanText = parsed.message || "Session summary prepared. Let's look at the results.";
      } catch (e) {
        cleanText = "I have compiled a summary of our session.";
      }
    } else if (text.includes('{') && text.includes('}')) {
      // If it contains JSON amongst other things
      cleanText = text.replace(/\{[^]*\}/g, '').trim() || "I have finalized our session.";
    }

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 0.9;
    utterance.pitch = 0.95;
    utterance.volume = 1;
    
    // Choose a premium female voice if available
    const preferred = voices.find(v => 
      v.name.includes('Samantha') || 
      v.name.includes('Google UK English Female') || 
      v.name.includes('Microsoft Zira') || 
      v.name.includes('Victoria')
    );
    
    if (preferred) {
      utterance.voice = preferred;
    }
    
    utterance.onend = () => {
      setIsSpeaking(false);
      if (onSpeakEnd) onSpeakEnd();
    };

    utterance.onerror = (err) => {
      console.error("Speech synthesis error:", err);
      setIsSpeaking(false);
    };

    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  return { 
    startListening, 
    stopListening, 
    speak, 
    stopSpeaking, 
    isListening, 
    isSpeaking,
    hasSpeechSupport: !!(window.SpeechRecognition || window.webkitSpeechRecognition)
  };
}
