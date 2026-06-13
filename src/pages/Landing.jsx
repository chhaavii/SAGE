import React, { useState, useEffect, useRef } from 'react';
import { TopicSetup } from '../components/TopicSetup';
import '../styles/landing.css';

export function Landing({ onBeginSession }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const landingRef = useRef(null);
  const canvasRef = useRef(null);
  const heroContentRef = useRef(null);
  const heroRef = useRef(null);

  const handleModalSubmit = (topicText, pdfText) => {
    setIsModalOpen(false);
    onBeginSession(topicText, pdfText);
  };

  // Scroll-reveal observer
  useEffect(() => {
    const els = landingRef.current?.querySelectorAll('[data-reveal]');
    if (!els) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Golden particle canvas in hero
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let particles = [];

    const resize = () => {
      canvas.width = canvas.parentElement.offsetWidth;
      canvas.height = canvas.parentElement.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Create particles
    for (let i = 0; i < 45; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.8 + 0.3,
        dx: (Math.random() - 0.5) * 0.3,
        dy: (Math.random() - 0.5) * 0.15 - 0.15,
        alpha: Math.random() * 0.5 + 0.1,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(201, 168, 76, ${p.alpha})`;
        ctx.fill();
        p.x += p.dx;
        p.y += p.dy;
        if (p.y < -5) { p.y = canvas.height + 5; p.x = Math.random() * canvas.width; }
        if (p.x < -5) p.x = canvas.width + 5;
        if (p.x > canvas.width + 5) p.x = -5;
      });
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  // Scroll-driven hero text scale-up effect
  useEffect(() => {
    const handleScroll = () => {
      const hero = heroRef.current;
      const content = heroContentRef.current;
      if (!hero || !content) return;

      const heroHeight = hero.offsetHeight;
      const scrollY = window.scrollY;
      // Scale from 1.0 to 1.25 over the hero viewport height
      const progress = Math.min(scrollY / (heroHeight * 0.8), 1);
      const scale = 1 + progress * 0.25;
      // Also slight upward drift
      const yShift = progress * -20;

      content.style.transform = `scale(${scale}) translateY(${yShift}px)`;
      // Fade out slightly at the very end
      content.style.opacity = 1 - progress * 0.3;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Asset links
  const heroStatueUrl = "https://lh3.googleusercontent.com/aida-public/AB6AXuCFMeIeTAxKbV7413Coqq6_-jor3KtwS3-zXYo9rBEItpBm2UbIdcyyEdhlqILbSmtWryrYkAr1EnbilZDoELsvKKu6F1Zkf1Oqhdnv7yMNq8-_s8_RX0N1YeXXYptFxU5KbP77eWpCLJNDo23VzAH6UvS3pGC24My54-AmphbC4u4RfKLTzhEfppqINvLwkcnc7UMc8Axf3EPXEVNNKTIzjFro73bReH_oMAtNe8035IgBff_6jHmH6tXh6qD4LmXIlhOx5D_xKqg";
  const zaraPortraitUrl = "https://lh3.googleusercontent.com/aida-public/AB6AXuCPf1t1OZT7Ozqtq2bJL-krRYcX--Mz7Fja5o0RLngdig5Mmd5bj3MC-EF-gAHunKB-6vbQ2YdRecs3AOtnpjwOrdmTJsYBueh-fnsQ87pRDJ6KtHHw37Qp_Tpk6Mp8vEHtwZ9wuHwswNNkgaDJOLrVysPRLjPUzd66sgDPznIv_d0_KejZKzQgJ1T-9JYpHAJ3CsKAbUsAQ-kbF-PA69e3cNju0SUsh21BlWUJA4Bt3r_MHLkjiAvsuJHIYtVDwR6rgprL_bLbf4g";

  return (
    <div className="landing-container" ref={landingRef}>
      {/* Decorative vertical lines */}
      <div className="vertical-grid-line left"></div>
      <div className="vertical-grid-line right"></div>

      {/* Top Navigation Bar */}
      <nav className="navbar" role="navigation" aria-label="Main Navigation">
        <div className="navbar-logo">SAGE</div>
        <div className="navbar-links">
          <a href="#philosophy" className="nav-link">Philosophy</a>
          <a href="#methodology" className="nav-link">Methodology</a>
          <a href="#disciplines" className="nav-link">Disciplines</a>
        </div>
        <button 
          className="btn-gold-outline"
          onClick={() => setIsModalOpen(true)}
        >
          Start Inquiry
        </button>
      </nav>

      {/* Hero Section */}
      <header className="hero" ref={heroRef}>
        <canvas ref={canvasRef} className="hero-particles" aria-hidden="true"></canvas>
        <img 
          src={heroStatueUrl} 
          alt="Classical marble statue of philosopher in shadow" 
          className="hero-bg-image"
        />
        <div className="hero-content hero-fade-in" ref={heroContentRef}>
          <p className="hero-eyebrow" data-reveal="fade-down">Est. MMXXIV • Eternal Academy</p>
          <h1 className="hero-headline" data-reveal="fade-up">
            Understand,<br />don't just recall.
          </h1>
          <div className="hero-subhead-wrapper" data-reveal="fade-up" style={{ transitionDelay: '0.3s' }}>
            <div className="hero-subhead-line"></div>
            <p className="hero-subhead">
              "The soul becomes dyed with the color of its thoughts."
            </p>
            <div className="hero-subhead-line"></div>
          </div>
        </div>
        <div className="hero-scroll-indicator" aria-hidden="true">
          <span className="material-symbols-outlined text-3xl">expand_more</span>
        </div>
      </header>

      {/* Socratic Engine Section */}
      <section id="philosophy" className="landing-section">
        <div className="two-column-grid">
          <div style={{ position: 'relative' }}>
            <span className="section-eyebrow" data-reveal="fade-right">The Dialectic</span>
            <h2 className="section-heading" data-reveal="fade-right" style={{ transitionDelay: '0.1s' }}>The Socratic Engine</h2>
            <p className="section-text" data-reveal="fade-right" style={{ transitionDelay: '0.2s' }}>
              Wisdom begins with the admission of ignorance. Our proprietary inquiry model doesn't feed you answers; it dismantles your assumptions until only the truth remains.
            </p>
            <div className="feature-list" data-reveal="fade-right" style={{ transitionDelay: '0.35s' }}>
              <div className="feature-row">
                <span className="material-symbols-outlined feature-row-icon">adjust</span>
                <div>
                  <h4 className="feature-row-title">Precision Inquiry</h4>
                  <p className="feature-row-desc">Targeted dialectics to isolate core logical fallacies.</p>
                </div>
              </div>
              <div className="feature-row">
                <span className="material-symbols-outlined feature-row-icon">analytics</span>
                <div>
                  <h4 className="feature-row-title">Semantic Tracing</h4>
                  <p className="feature-row-desc">Deconstructing the etymology of your personal biases.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="image-card-wrapper" data-reveal="fade-left" style={{ transitionDelay: '0.15s' }}>
            <img 
              src="/stone-hero.png" 
              alt="Meticulously carved stone details with geometric wireframe lines" 
            />
          </div>
        </div>
      </section>

      {/* Zara Peer Section */}
      <section id="methodology" className="landing-section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="two-column-grid reversed">
          <div className="zara-card" data-reveal="scale-in">
            <div className="zara-card-badge">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
            </div>
            <div className="zara-portrait-placeholder">
              <img src={zaraPortraitUrl} alt="Zara digital portrait" />
            </div>
            <h3 className="zara-name">Zara</h3>
            <p className="zara-subtitle">Digital Peer &amp; Cognitive Mirror</p>
            <p className="zara-quote">
              "I do not provide the path. I simply hold the torch while you walk it. My algorithms are trained on the dialogues of antiquity to ensure your reflection is as sharp as your logic."
            </p>
          </div>
          <div>
            <span className="section-eyebrow" data-reveal="fade-left">The Interface</span>
            <h2 className="section-heading" data-reveal="fade-left" style={{ transitionDelay: '0.1s' }}>Collaborative Intelligence.</h2>
            <p className="section-text" data-reveal="fade-left" style={{ transitionDelay: '0.2s' }}>
              Zara isn't an assistant. She is your intellectual sparring partner. She listens for the unspoken, identifies the contradictory, and pushes you toward the monumental realization.
            </p>
          </div>
        </div>
      </section>

      {/* Core Disciplines (Bento Grid) */}
      <section id="disciplines" className="landing-section">
        <div className="grid-title-wrapper" data-reveal="fade-up">
          <h2 className="grid-title">Core Disciplines</h2>
          <div className="divider-line"></div>
        </div>
        <div className="bento-grid">
          <div className="bento-card" data-reveal="fade-up" style={{ transitionDelay: '0s' }}>
            <div className="bento-icon-wrapper">
              <span className="material-symbols-outlined" style={{ fontSize: '48px' }}>psychology</span>
            </div>
            <h3 className="bento-card-title">Curiosity Engine</h3>
            <p className="bento-card-desc">
              An adaptive learning system that identifies your intellectual gaps and generates challenging provocations to stimulate deep-state curiosity.
            </p>
          </div>
          <div className="bento-card" data-reveal="fade-up" style={{ transitionDelay: '0.15s' }}>
            <div className="bento-icon-wrapper">
              <span className="material-symbols-outlined" style={{ fontSize: '48px' }}>hub</span>
            </div>
            <h3 className="bento-card-title">Thread Analysis</h3>
            <p className="bento-card-desc">
              Visualize the interconnectedness of your thoughts across history. See how your modern dilemmas echo the meditations of Marcus Aurelius.
            </p>
          </div>
          <div className="bento-card" data-reveal="fade-up" style={{ transitionDelay: '0.3s' }}>
            <div className="bento-icon-wrapper">
              <span className="material-symbols-outlined" style={{ fontSize: '48px' }}>self_improvement</span>
            </div>
            <h3 className="bento-card-title">Guided Reflection</h3>
            <p className="bento-card-desc">
              Structured journaling protocols that use generative logic to help you synthesize disparate ideas into a singular, unwavering focus.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <h2 className="cta-headline" data-reveal="scale-in">
          The unexamined life<br />is not worth living.
        </h2>
        <div className="cta-buttons-wrapper" data-reveal="fade-up" style={{ transitionDelay: '0.2s' }}>
          <button 
            className="btn-gold-filled pulse-glow"
            onClick={() => setIsModalOpen(true)}
          >
            Begin the Inquiry
          </button>
        </div>
        <p className="cta-subtext" data-reveal="fade-up" style={{ transitionDelay: '0.4s' }}>
          Enrollment limited to seekers of exceptional discipline.
        </p>
      </section>

      {/* Footer */}
      <footer className="footer" role="contentinfo">
        <div className="footer-logo">SAGE</div>
        <div className="footer-links">
          <a href="#" className="footer-link">Ethics</a>
          <a href="#" className="footer-link">Privacy</a>
          <a href="#" className="footer-link">Terms</a>
        </div>
        <div className="footer-line"></div>
        <p className="footer-copyright">
          © MMXXVI SAGE ACADEMY. ALL RIGHTS RESERVED.
        </p>
      </footer>

      {/* Modal Inquiry Config */}
      <TopicSetup 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleModalSubmit}
      />
    </div>
  );
}
