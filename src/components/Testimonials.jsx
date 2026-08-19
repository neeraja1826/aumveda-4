import React, { useState } from 'react';
import { LeafBranchRight } from './BotanicalAssets';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const current = portfolioData.testimonials[currentIndex];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? portfolioData.testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === portfolioData.testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="testimonials" className="testimonials-section">
      {/* Botanical branch on right border */}
      <LeafBranchRight className="testimonials-botanical-right" />

      <div className="container">
        <div className="testimonial-card-layout">
          {/* Left: Big Quote Symbol */}
          <div className="quote-symbol" aria-hidden="true">
            “
          </div>

          {/* Center: Tag & Quote */}
          <div className="testimonial-center-content">
            <span className="tag-label">WHAT CLIENTS SAY</span>
            <blockquote className="testimonial-quote-text">
              {current.quote}
            </blockquote>
          </div>

          {/* Right: Avatar, Author, Rating & Optional Switcher */}
          <div className="testimonial-author-block">
            <div className="testimonial-avatar">
              <img
                src={current.avatar}
                alt={`${current.author} portrait`}
                loading="lazy"
              />
            </div>

            <div className="testimonial-author-details">
              <h4 className="author-name">{current.author}</h4>
              <span className="author-role">{current.role}</span>
              <div className="star-rating" aria-label={`${current.rating} out of 5 stars`}>
                {[...Array(current.rating)].map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" />
                ))}
              </div>
            </div>

            {/* Subtle Carousel Controls */}
            {portfolioData.testimonials.length > 1 && (
              <div style={{ display: 'flex', gap: '4px', marginLeft: '0.5rem' }}>
                <button
                  type="button"
                  onClick={handlePrev}
                  className="social-icon-btn"
                  style={{ width: '28px', height: '28px', color: 'var(--green-primary)', borderColor: 'rgba(87, 102, 84, 0.2)' }}
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="social-icon-btn"
                  style={{ width: '28px', height: '28px', color: 'var(--green-primary)', borderColor: 'rgba(87, 102, 84, 0.2)' }}
                  aria-label="Next testimonial"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
