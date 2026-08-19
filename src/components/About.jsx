import React from 'react';
import { DotGrid } from './BotanicalAssets';
import { Eye, Feather, Heart } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function About({ onOpenAboutDetails }) {
  const getFeatureIcon = (iconName) => {
    switch (iconName) {
      case 'Eye':
        return <Eye size={20} />;
      case 'Feather':
        return <Feather size={20} />;
      case 'Heart':
        return <Heart size={20} />;
      default:
        return <Eye size={20} />;
    }
  };

  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="about-grid">
          {/* Left Column: Portrait, Dot Matrix & Signature */}
          <div className="about-portrait-wrap">
            <DotGrid className="about-dot-grid" rows={6} cols={4} />
            
            <div className="about-photo-frame">
              <img
                src="/images/about-ava.jpg"
                alt="Aumveda Ayurvedic practitioner portrait"
                loading="lazy"
              />
            </div>

            <div className="about-signature-text">
              Aumveda
            </div>
          </div>

          {/* Middle Column: Headline, Bio & Action */}
          <div className="about-main-content">
            <span className="tag-label">{portfolioData.about.tag}</span>

            <h2 className="about-title serif-display">
              I'm an Ayurvedic herbalist who loves{' '}
              <span className="serif-italic">clean, calm &amp; holistic</span> healing.
            </h2>

            <p className="about-desc">
              {portfolioData.about.description}
            </p>

            <button
              type="button"
              className="btn-primary"
              onClick={onOpenAboutDetails}
            >
              Read My Journey
            </button>
          </div>

          {/* Right Column: 3 Feature Cards */}
          <div className="about-features-stack">
            {portfolioData.about.features.map((feat) => (
              <div key={feat.id} className="about-feature-item">
                <div className="feature-icon-circle">
                  {getFeatureIcon(feat.icon)}
                </div>
                <div className="feature-info">
                  <h3 className="feature-heading">{feat.title}</h3>
                  <p className="feature-desc">{feat.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
