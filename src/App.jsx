import React, { useState } from 'react';
import { Landing } from './pages/Landing';
import { Session } from './pages/Session';
import { Summary } from './pages/Summary';
import './styles/globals.css';

export default function App() {
  const [page, setPage] = useState('landing');
  const [sessionSummary, setSessionSummary] = useState(null);
  const [sessionConfidence, setSessionConfidence] = useState({
    recall: 0,
    concept: 0,
    application: 0,
    edgeCases: 0
  });

  const handleBeginSession = (topicText, pdfText) => {
    sessionStorage.setItem('sage_topic_text', topicText || '');
    sessionStorage.setItem('sage_pdf_text', pdfText || '');
    setPage('session');
  };

  const handleSessionComplete = (summaryData, confidenceData) => {
    setSessionSummary(summaryData);
    setSessionConfidence(confidenceData);
    setPage('summary');
  };

  const handleNewSession = () => {
    sessionStorage.removeItem('sage_subject');
    sessionStorage.removeItem('sage_topics');
    sessionStorage.removeItem('sage_time_limit');
    setSessionSummary(null);
    setSessionConfidence({ recall: 0, concept: 0, application: 0, edgeCases: 0 });
    setPage('landing');
  };

  return (
    <div className="app-container">
      {page === 'landing' && (
        <Landing onBeginSession={handleBeginSession} />
      )}
      
      {page === 'session' && (
        <Session 
          onSessionComplete={handleSessionComplete}
          onNavigateHome={() => setPage('landing')}
        />
      )}
      
      {page === 'summary' && (
        <Summary 
          summary={sessionSummary}
          confidence={sessionConfidence}
          onNewSession={handleNewSession}
        />
      )}
    </div>
  );
}
