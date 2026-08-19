import React from 'react';
import { LeafBranchLeft, LogoLeaf } from './BotanicalAssets';
import { Download } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Hero({ onOpenResume }) {
  return (
    <section id="home" className="hero-section">
      {/* Botanical line-art decoration on far left border */}
      <LeafBranchLeft className="hero-botanical-left" />

      <div className="container">
        <div className="hero-grid">
          {/* Left Column: Headline and Actions */}
          <div className="hero-content">
            <span className="tag-label">{portfolioData.designer.tagline}</span>
            
            <h1 className="hero-title serif-display">
              I formulate <span className="serif-italic">pure Ayurvedic</span><br />
              rituals &amp; botanicals
            </h1>

            <p className="hero-desc">
              {portfolioData.designer.heroDescription}
            </p>

            <div className="hero-buttons">
              <a
                href="#wellness"
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.getElementById('wellness');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn-primary"
              >
                Explore Formulations
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="btn-link-download"
              >
                Ayurvedic Lineage &amp; Guide <Download size={16} />
              </button>
            </div>
          </div>

          {/* Right Column: Hero Visual Frame & Floating Badge */}
          <div className="hero-visual-wrapper">
            {/* Organic Beige Backdrop Shape */}
            <div className="hero-organic-backdrop" aria-hidden="true" />

            {/* Photo Container */}
            <div className="hero-image-frame">
              <img
                src="/images/hero-ava.jpg"
                alt="Aumveda Ayurvedic practitioner and botanical alchemist"
                loading="eager"
              />
            </div>

            {/* Floating Pebble Badge */}
            <div className="hero-floating-badge">
              <LogoLeaf size={22} className="badge-leaf-icon" />
              <span className="badge-text">{portfolioData.designer.badgeText}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
