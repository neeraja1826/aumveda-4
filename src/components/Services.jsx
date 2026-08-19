import React from 'react';
import { LeafBranchRight } from './BotanicalAssets';
import { Compass, Sparkles, Heart, Layers } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Services({ onSelectService }) {
  const getServiceIcon = (iconName) => {
    switch (iconName) {
      case 'Compass':
        return <Compass size={26} strokeWidth={1.5} />;
      case 'Sparkles':
        return <Sparkles size={26} strokeWidth={1.5} />;
      case 'Heart':
        return <Heart size={26} strokeWidth={1.5} />;
      case 'Layers':
        return <Layers size={26} strokeWidth={1.5} />;
      default:
        return <Compass size={26} strokeWidth={1.5} />;
    }
  };

  return (
    <section id="services" className="services-section">
      {/* Organic background shapes & right foliage */}
      <div className="services-organic-bg" aria-hidden="true" />
      <LeafBranchRight className="services-botanical-right" />

      <div className="container">
        {/* Section Header */}
        <div className="section-header-center">
          <span className="tag-label">SACRED OFFERINGS</span>
          <h2 className="section-title-serif">Holistic Ayurvedic Consultations &amp; Rituals</h2>
        </div>

        {/* 4 Cards Grid */}
        <div className="services-cards-grid">
          {portfolioData.services.map((service) => (
            <div
              key={service.id}
              className="service-card"
              onClick={() => onSelectService(service)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && onSelectService(service)}
            >
              <div className="service-icon-wrap">
                {getServiceIcon(service.icon)}
              </div>
              <h3 className="service-card-title">{service.title}</h3>
              <p className="service-card-desc">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
