import React from 'react';

export function ZaraAvatar({ isSpeaking, isThinking, size = 'md' }) {
  const sizeClass = size === 'sm' ? 'w-8 h-8 text-sm' : 'w-16 h-16 text-2xl';
  
  // Custom styling to avoid external Tailwind, using inline styles for sizes
  const avatarStyle = {
    width: size === 'sm' ? '32px' : '60px',
    height: size === 'sm' ? '32px' : '60px',
    borderRadius: '50%',
    backgroundColor: 'var(--bg-secondary)',
    border: '1px solid var(--gold-border)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'var(--font-display)',
    fontWeight: 'bold',
    color: 'var(--text-gold)',
    overflow: 'hidden',
    position: 'relative',
    transition: 'var(--transition)',
  };

  const containerStyle = {
    position: 'relative',
    display: 'inline-block',
    borderRadius: '50%',
  };

  let extraClass = '';
  if (isSpeaking) {
    extraClass = 'pulsing-ring';
  } else if (isThinking) {
    extraClass = 'animate-pulse'; // standard CSS breathing pulse
  }

  // Portrait image from reference code
  const portraitUrl = "https://lh3.googleusercontent.com/aida-public/AB6AXuCPf1t1OZT7Ozqtq2bJL-krRYcX--Mz7Fja5o0RLngdig5Mmd5bj3MC-EF-gAHunKB-6vbQ2YdRecs3AOtnpjwOrdmTJsYBueh-fnsQ87pRDJ6KtHHw37Qp_Tpk6Mp8vEHtwZ9wuHwswNNkgaDJOLrVysPRLjPUzd66sgDPznIv_d0_KejZKzQgJ1T-9JYpHAJ3CsKAbUsAQ-kbF-PA69e3cNju0SUsh21BlWUJA4Bt3r_MHLkjiAvsuJHIYtVDwR6rgprL_bLbf4g";

  return (
    <div style={containerStyle} className={extraClass}>
      <div style={avatarStyle}>
        <img 
          src={portraitUrl} 
          alt="Zara" 
          style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(1) brightness(0.8)' }}
          onError={(e) => {
            // Fallback to Z monogram if image fails to load
            e.target.style.display = 'none';
            e.target.parentNode.innerHTML = 'Z';
          }}
        />
      </div>
    </div>
  );
}
