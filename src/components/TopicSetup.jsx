import React, { useState, useRef } from 'react';

export function TopicSetup({ isOpen, onClose, onSubmit }) {
  const [mode, setMode] = useState('topic'); // 'topic' or 'pdf'
  const [topicText, setTopicText] = useState('');
  const [pdfText, setPdfText] = useState('');
  const [fileName, setFileName] = useState('');
  const [isParsing, setIsParsing] = useState(false);
  const fileRef = useRef(null);

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      alert('Please upload a PDF file.');
      return;
    }

    setIsParsing(true);
    setFileName(file.name);

    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdfjsLib = window.pdfjsLib;
      if (!pdfjsLib) {
        throw new Error('PDF.js not loaded');
      }
      pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.4.120/pdf.worker.min.js';

      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      let fullText = '';
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const content = await page.getTextContent();
        fullText += content.items.map(item => item.str).join(' ') + '\n';
      }
      setPdfText(fullText.trim());
    } catch (err) {
      console.error('PDF parse failed:', err);
      alert('Could not read this PDF. Make sure it has selectable text (not scanned images).');
      setFileName('');
      setPdfText('');
    } finally {
      setIsParsing(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (mode === 'topic') {
      if (!topicText.trim()) {
        alert('Please describe what you want to study.');
        return;
      }
      onSubmit(topicText.trim(), '');
    } else {
      if (!pdfText) {
        alert('Please upload a PDF first.');
        return;
      }
      onSubmit('', pdfText);
    }
  };

  if (!isOpen) return null;

  return (
    <div className={`modal-overlay ${isOpen ? 'open' : ''}`} onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close">
          <span className="material-symbols-outlined">close</span>
        </button>

        <h3 className="modal-title">Begin Your Inquiry</h3>
        <p className="modal-subtitle">Choose how you want to study. Zara will ask you Socratic questions.</p>

        {/* Mode Tabs */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
          <button
            type="button"
            onClick={() => setMode('topic')}
            style={{
              flex: 1,
              padding: '12px',
              fontSize: '13px',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              border: '1px solid',
              borderColor: mode === 'topic' ? 'var(--gold-primary)' : 'var(--gold-border)',
              backgroundColor: mode === 'topic' ? 'var(--gold-subtle)' : 'transparent',
              color: mode === 'topic' ? 'var(--text-gold)' : 'var(--text-secondary)',
              cursor: 'pointer',
              transition: 'var(--transition)',
              borderRadius: 'var(--radius-sm)',
            }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: '18px', verticalAlign: 'middle', marginRight: '6px' }}>edit_note</span>
            Explain a Topic
          </button>
          <button
            type="button"
            onClick={() => setMode('pdf')}
            style={{
              flex: 1,
              padding: '12px',
              fontSize: '13px',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              border: '1px solid',
              borderColor: mode === 'pdf' ? 'var(--gold-primary)' : 'var(--gold-border)',
              backgroundColor: mode === 'pdf' ? 'var(--gold-subtle)' : 'transparent',
              color: mode === 'pdf' ? 'var(--text-gold)' : 'var(--text-secondary)',
              cursor: 'pointer',
              transition: 'var(--transition)',
              borderRadius: 'var(--radius-sm)',
            }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: '18px', verticalAlign: 'middle', marginRight: '6px' }}>upload_file</span>
            Upload a PDF
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {mode === 'topic' && (
            <div className="form-group">
              <label className="form-label" htmlFor="topic-text">What do you want to study?</label>
              <textarea
                id="topic-text"
                className="form-textarea"
                placeholder="e.g. I have a physics exam tomorrow on circuits, Ohm's Law, and voltage. Help me understand these concepts."
                value={topicText}
                onChange={(e) => setTopicText(e.target.value)}
                style={{ minHeight: '120px' }}
              />
            </div>
          )}

          {mode === 'pdf' && (
            <div className="form-group">
              <label className="form-label" htmlFor="pdf-upload">Upload your study material</label>
              <div
                onClick={() => fileRef.current?.click()}
                style={{
                  border: '2px dashed var(--gold-border)',
                  borderRadius: 'var(--radius-md)',
                  padding: '32px',
                  textAlign: 'center',
                  cursor: 'pointer',
                  transition: 'var(--transition)',
                  backgroundColor: fileName ? 'rgba(76, 201, 140, 0.05)' : 'transparent',
                  borderColor: fileName ? 'rgba(76, 201, 140, 0.3)' : 'var(--gold-border)',
                }}
              >
                {isParsing ? (
                  <>
                    <div className="spinner" style={{ margin: '0 auto 12px' }}></div>
                    <p style={{ color: 'var(--text-gold)', fontSize: '13px' }}>Extracting text from PDF...</p>
                  </>
                ) : fileName ? (
                  <>
                    <span className="material-symbols-outlined" style={{ fontSize: '32px', color: '#4cc98c', display: 'block', marginBottom: '8px' }}>check_circle</span>
                    <p style={{ color: '#4cc98c', fontSize: '14px', fontWeight: 600 }}>{fileName}</p>
                    <p style={{ color: 'var(--text-muted)', fontSize: '11px', marginTop: '4px' }}>
                      {pdfText.length} characters extracted · Click to change file
                    </p>
                  </>
                ) : (
                  <>
                    <span className="material-symbols-outlined" style={{ fontSize: '40px', color: 'var(--text-muted)', display: 'block', marginBottom: '8px' }}>cloud_upload</span>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Click to select a PDF file</p>
                    <p style={{ color: 'var(--text-muted)', fontSize: '11px', marginTop: '4px' }}>Zara will quiz you on its contents</p>
                  </>
                )}
              </div>
              <input
                ref={fileRef}
                id="pdf-upload"
                type="file"
                accept=".pdf"
                onChange={handleFileChange}
                style={{ display: 'none' }}
              />
            </div>
          )}

          <button
            type="submit"
            className="btn-gold-filled form-submit-btn"
            disabled={isParsing}
          >
            Start Session with Zara
          </button>
        </form>
      </div>
    </div>
  );
}
