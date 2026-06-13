import React from 'react';
import { ConfidenceMap } from '../components/ConfidenceMap';
import '../styles/components.css';

export function Summary({ summary, confidence, onNewSession }) {
  const { solid = [], shaky = [], returnTo = [], message = '' } = summary || {};

  const handleExportSummary = () => {
    window.print();
  };

  // Helper date generators for spaced repetition
  const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000).toLocaleDateString(undefined, { 
    weekday: 'long', 
    month: 'short', 
    day: 'numeric' 
  });
  
  const inTwoDays = new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toLocaleDateString(undefined, { 
    weekday: 'long', 
    month: 'short', 
    day: 'numeric' 
  });

  return (
    <div className="summary-page-container" style={{ padding: '80px var(--margin-desktop)', minHeight: '100vh', position: 'relative' }}>
      
      {/* Decorative vertical lines */}
      <div className="vertical-grid-line left"></div>
      <div className="vertical-grid-line right"></div>

      <div style={{ maxWidth: '1000px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
        
        {/* Header Title */}
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <h1 className="hero-headline" style={{ fontSize: 'clamp(32px, 5vw, 64px)', marginBottom: '16px' }}>
            Session Complete.
          </h1>
          <div className="divider-line" style={{ width: '120px', marginBottom: '24px' }}></div>
          <p className="zara-quote" style={{ maxWidth: '600px', margin: '0 auto', fontSize: '18px' }}>
            {message || "The inquiry has concluded. Let's analyze your cognitive profile."}
          </p>
        </div>

        {/* Visual Map Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '48px', alignItems: 'center', marginBottom: '64px' }}>
          {/* Radar Chart Visual */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <h3 className="form-label" style={{ marginBottom: '16px', color: 'var(--text-gold)' }}>Cognitive Profile Map</h3>
            <ConfidenceMap confidence={confidence} />
          </div>
        </div>

        {/* Three Columns Concept Lists */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px', marginBottom: '64px' }}>
          
          {/* SOLID COLUMN */}
          <div className="bento-card" style={{ borderColor: 'rgba(76, 201, 140, 0.25)', borderTop: '4px solid #4cc98c' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
              <span className="material-symbols-outlined" style={{ color: '#4cc98c' }}>task_alt</span>
              <h3 className="bento-card-title" style={{ fontSize: '20px', marginBottom: 0 }}>Solid Mastery</h3>
            </div>
            {solid.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>No concepts fully validated yet.</p>
            ) : (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {solid.map((concept, idx) => (
                  <span key={idx} style={{ 
                    backgroundColor: 'rgba(76, 201, 140, 0.08)', 
                    border: '1px solid rgba(76, 201, 140, 0.3)', 
                    color: '#4cc98c',
                    padding: '6px 12px',
                    fontSize: '12px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    fontWeight: '600',
                    borderRadius: 'var(--radius-sm)'
                  }}>
                    {concept}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* SHAKY COLUMN */}
          <div className="bento-card" style={{ borderColor: 'var(--gold-border)', borderTop: '4px solid var(--gold-primary)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
              <span className="material-symbols-outlined" style={{ color: 'var(--text-gold)' }}>pending</span>
              <h3 className="bento-card-title" style={{ fontSize: '20px', marginBottom: 0 }}>Shaky Ground</h3>
            </div>
            {shaky.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>No intermediate topics noted.</p>
            ) : (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {shaky.map((concept, idx) => (
                  <span key={idx} style={{ 
                    backgroundColor: 'var(--gold-subtle)', 
                    border: '1px solid var(--gold-border)', 
                    color: 'var(--text-gold)',
                    padding: '6px 12px',
                    fontSize: '12px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    fontWeight: '600',
                    borderRadius: 'var(--radius-sm)'
                  }}>
                    {concept}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* RETURN TO COLUMN */}
          <div className="bento-card" style={{ borderColor: 'rgba(255, 115, 115, 0.25)', borderTop: '4px solid #ff7373' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
              <span className="material-symbols-outlined" style={{ color: '#ff7373' }}>warning</span>
              <h3 className="bento-card-title" style={{ fontSize: '20px', marginBottom: 0 }}>Return To</h3>
            </div>
            {returnTo.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>No urgent revisions needed.</p>
            ) : (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {returnTo.map((concept, idx) => (
                  <span key={idx} style={{ 
                    backgroundColor: 'rgba(255, 115, 115, 0.08)', 
                    border: '1px solid rgba(255, 115, 115, 0.3)', 
                    color: '#ff7373',
                    padding: '6px 12px',
                    fontSize: '12px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    fontWeight: '600',
                    borderRadius: 'var(--radius-sm)'
                  }}>
                    {concept}
                  </span>
                ))}
              </div>
            )}
          </div>

        </div>

        {/* Spaced Repetition Schedule Section */}
        {returnTo.length > 0 && (
          <div className="bento-card" style={{ marginBottom: '64px', backgroundColor: 'var(--bg-secondary)' }}>
            <h3 className="bento-card-title" style={{ fontSize: '22px', borderBottom: '1px solid rgba(201, 168, 76, 0.1)', paddingBottom: '16px', marginBottom: '20px' }}>
              Spaced Repetition Schedule
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', gap: '16px', alignItems: 'center', paddingBottom: '12px', borderBottom: '1px dashed rgba(255,255,255,0.05)' }}>
                <span className="subject-badge" style={{ backgroundColor: 'rgba(255, 115, 115, 0.12)', border: '1px solid rgba(255,115,115,0.2)', color: '#ff7373' }}>
                  TOMORROW — {tomorrow}
                </span>
                <span style={{ color: 'var(--text-secondary)' }}>
                  Revisit: <strong style={{ color: 'var(--text-primary)' }}>{returnTo.join(', ')}</strong>
                </span>
              </div>
              <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                <span className="subject-badge">
                  IN 2 DAYS — {inTwoDays}
                </span>
                <span style={{ color: 'var(--text-secondary)' }}>
                  Reinforce edge cases for: <strong style={{ color: 'var(--text-primary)' }}>{returnTo.join(', ')}</strong>
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Buttons Action Group */}
        <div className="cta-buttons-wrapper" style={{ justifyContent: 'center' }}>
          <button className="btn-gold-filled" onClick={onNewSession}>
            New Inquiry
          </button>
          <button className="btn-gold-outline" onClick={handleExportSummary} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '16px 40px' }}>
            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>download</span>
            Export Summary
          </button>
        </div>

      </div>

      {/* Print PDF specific custom @media rule styles */}
      <style>{`
        @media print {
          body {
            background-color: #ffffff !important;
            color: #000000 !important;
          }
          .vertical-grid-line, .btn-gold-filled, .btn-gold-outline, .cta-buttons-wrapper {
            display: none !important;
          }
          .bento-card {
            border: 1px solid #cccccc !important;
            background-color: #ffffff !important;
            color: #000000 !important;
            page-break-inside: avoid;
            box-shadow: none !important;
          }
          .zara-quote {
            color: #333333 !important;
          }
          .radar-label {
            fill: #000000 !important;
          }
          .radar-grid-line {
            stroke: #dddddd !important;
          }
          .radar-axis-line {
            stroke: #bbbbbb !important;
          }
          .radar-poly-shaky {
            fill: rgba(0, 0, 0, 0.05) !important;
            stroke: #000000 !important;
          }
          .radar-point.shaky {
            stroke: #000000 !important;
            fill: #000000 !important;
          }
        }
      `}</style>

      {/* Background radial glows */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[30%] left-[-10%] w-[500px] h-[500px] ambient-glow"></div>
        <div className="absolute bottom-[20%] right-[-10%] w-[600px] h-[600px] ambient-glow"></div>
      </div>
    </div>
  );
}
