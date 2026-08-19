import React from 'react';
import { LeafBranchProcess } from './BotanicalAssets';
import { Compass, ClipboardList, Feather, Heart, Sun } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Process() {
  const getStepIcon = (iconName) => {
    switch (iconName) {
      case 'MessageCircle':
      case 'Compass':
        return <Compass size={22} />;
      case 'ClipboardList':
        return <ClipboardList size={22} />;
      case 'Pencil':
      case 'Feather':
        return <Feather size={22} />;
      case 'Laptop':
      case 'Heart':
        return <Heart size={22} />;
      case 'Rocket':
      case 'Sun':
        return <Sun size={22} />;
      default:
        return <Compass size={22} />;
    }
  };

  return (
    <section id="process" className="process-section">
      {/* Organic top wave */}
      <div className="process-wave-top" aria-hidden="true">
        <svg viewBox="0 0 1440 60" fill="none" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,0 C360,45 720,10 1080,40 C1240,55 1360,20 1440,30 L1440,60 L0,60 Z" fill="var(--green-process)" />
        </svg>
      </div>

      {/* Botanical left accent */}
      <LeafBranchProcess className="process-botanical-left" />

      <div className="container">
        {/* Header */}
        <div className="process-header">
          <span className="tag-label-light">THE HEALING PATH</span>
          <h2 className="process-title serif-display">The Ayurvedic journey to balance</h2>
        </div>

        {/* 5-Step Connected Timeline */}
        <div className="process-steps-container">
          {/* Horizontal Connecting Track */}
          <div className="process-connecting-line" aria-hidden="true" />

          <div className="process-steps-grid">
            {portfolioData.process.map((step) => (
              <div key={step.step} className="process-step-item">
                <div className="step-icon-circle">
                  {getStepIcon(step.icon)}
                </div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-desc">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
