import React, { useState } from 'react';
import { LogoLeaf } from './BotanicalAssets';
import { Send } from 'lucide-react';
import confetti from 'canvas-confetti';

// Custom Crisp Brand SVGs
const InstagramIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

const DribbbleIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <path d="M19.13 5.09C15.22 9.14 10 10.44 2.25 10.94"/>
    <path d="M21.75 12.84c-6.62-1.41-12.14 1-16.38 6.32"/>
    <path d="M8.56 2.75c4.37 6 6 9.42 8 17.72"/>
  </svg>
);

const LinkedinIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect width="4" height="12" x="2" y="9"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

export default function Footer({ onShowToast }) {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      onShowToast('Please enter a valid email address.');
      return;
    }
    // Confetti effect
    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.85 }
      });
    } catch {
      // ignore
    }
    onShowToast('Thank you for subscribing to seasonal Ayurvedic wisdom & updates!');
    setEmail('');
  };

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const el = document.getElementById(targetId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top-grid">
          {/* Left: Brand & Socials */}
          <div className="footer-brand-column">
            <div className="footer-brand-name">
              <span>Aumveda</span>
              <LogoLeaf size={20} className="leaf-motif" />
            </div>
            <div className="footer-brand-subtitle">AYURVEDIC BOTANICALS &amp; HEALING</div>

            <div className="footer-social-links">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="social-icon-btn"
                aria-label="Instagram Profile"
              >
                <InstagramIcon />
              </a>
              <a
                href="https://dribbble.com"
                target="_blank"
                rel="noreferrer"
                className="social-icon-btn"
                aria-label="Vedic Journal"
              >
                <DribbbleIcon />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="social-icon-btn"
                aria-label="Holistic Network"
              >
                <LinkedinIcon />
              </a>
            </div>
          </div>

          {/* Center: Navigation Links in 2 Columns */}
          <div className="footer-nav-column">
            <h4 className="footer-nav-title">NAVIGATION</h4>
            <ul className="footer-nav-columns">
              <li>
                <a href="#home" onClick={(e) => handleNavClick(e, '#home')} className="footer-link">
                  Home
                </a>
              </li>
              <li>
                <a href="#projects" onClick={(e) => handleNavClick(e, '#projects')} className="footer-link">
                  Case Studies
                </a>
              </li>
              <li>
                <a href="#about" onClick={(e) => handleNavClick(e, '#about')} className="footer-link">
                  About
                </a>
              </li>
              <li>
                <a href="#wellness" onClick={(e) => handleNavClick(e, '#wellness')} className="footer-link">
                  Formulations
                </a>
              </li>
              <li>
                <a href="#services" onClick={(e) => handleNavClick(e, '#services')} className="footer-link">
                  Offerings
                </a>
              </li>
              <li>
                <a href="#contact" onClick={(e) => handleNavClick(e, '#contact')} className="footer-link">
                  Consultation
                </a>
              </li>
            </ul>
          </div>

          {/* Right: Newsletter Subscription */}
          <div className="footer-newsletter-column">
            <h4 className="footer-newsletter-title">VEDIC NEWSLETTER</h4>
            <p className="footer-newsletter-desc">
              Receive seasonal Ayurvedic wisdom, dosha recipes &amp; herbal tips straight to your inbox.
            </p>

            <form onSubmit={handleSubscribe} className="newsletter-form">
              <input
                type="email"
                placeholder="your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="newsletter-input"
                required
                aria-label="Email address for newsletter"
              />
              <button
                type="submit"
                className="newsletter-btn"
                aria-label="Submit newsletter subscription"
              >
                <Send size={14} />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom-bar">
          Traditional Ayurvedic Wisdom • Crafted with reverence for Mother Earth • © {new Date().getFullYear()} Aumveda. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
