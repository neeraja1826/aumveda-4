import React from 'react';
import { LeafBranchWhite } from './BotanicalAssets';
import { Mail, Phone, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function ContactCTA({ onOpenContact }) {
  return (
    <section id="contact" className="cta-section">
      <div className="container">
        <div className="cta-banner-card">
          {/* Left Column: Still Life Photography */}
          <div className="cta-image-wrapper">
            <img
              src="/images/cta-desk.jpg"
              alt="Ayurvedic consultation desk with herbal tea, brass bowl, candle and botanical remedies"
              loading="lazy"
            />
          </div>

          {/* Right Column: CTA Content & Contact Details */}
          <div className="cta-content-wrapper">
            <span className="tag-label">EMBARK ON HEALING</span>

            <h2 className="cta-heading serif-display">
              Ready to restore your inner balance?
            </h2>

            <p className="cta-desc">
              Book a personalized Ayurvedic consultation or inquire about custom herbal formulations crafted for your unique Dosha.
            </p>

            <div className="cta-actions-row">
              <button
                type="button"
                className="btn-primary"
                onClick={onOpenContact}
              >
                Book Consultation
              </button>

              {/* Direct Contact Info */}
              <div className="cta-contact-details">
                <a
                  href={`mailto:${portfolioData.designer.email}`}
                  className="cta-contact-item"
                >
                  <Mail size={16} />
                  <span>{portfolioData.designer.email}</span>
                </a>

                <a
                  href={`tel:${portfolioData.designer.phone.replace(/[^0-9+]/g, '')}`}
                  className="cta-contact-item"
                >
                  <Phone size={16} />
                  <span>{portfolioData.designer.phone}</span>
                </a>

                <div className="cta-contact-item">
                  <MapPin size={16} />
                  <span>{portfolioData.designer.location}</span>
                </div>
              </div>
            </div>

            {/* Organic dark green badge in bottom right corner */}
            <div className="cta-corner-accent" aria-hidden="true">
              <LeafBranchWhite className="cta-corner-leaf" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
