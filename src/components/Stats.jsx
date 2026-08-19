import React, { useState, useEffect, useRef } from 'react';
import { Smile, Folder, Coffee, Star } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Stats() {
  const [hasAnimated, setHasAnimated] = useState(false);
  const [counts, setCounts] = useState({ 0: 0, 1: 0, 2: 0, 3: 0 });
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);

          portfolioData.stats.forEach((stat, idx) => {
            const target = stat.numeric;
            const duration = 1200;
            const stepTime = 20;
            const steps = duration / stepTime;
            const increment = target / steps;
            let current = 0;

            const timer = setInterval(() => {
              current += increment;
              if (current >= target) {
                current = target;
                clearInterval(timer);
              }
              setCounts((prev) => ({
                ...prev,
                [idx]: Math.floor(current)
              }));
            }, stepTime);
          });
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  const getStatIcon = (iconName) => {
    switch (iconName) {
      case 'Smile':
        return <Smile size={28} strokeWidth={1.4} className="stat-icon" />;
      case 'FolderOpen':
        return <Folder size={28} strokeWidth={1.4} className="stat-icon" />;
      case 'Coffee':
        return <Coffee size={28} strokeWidth={1.4} className="stat-icon" />;
      case 'Star':
        return <Star size={28} strokeWidth={1.4} className="stat-icon" />;
      default:
        return <Smile size={28} strokeWidth={1.4} className="stat-icon" />;
    }
  };

  return (
    <section ref={sectionRef} className="stats-banner-section">
      <div className="container">
        <div className="stats-container">
          {portfolioData.stats.map((stat, idx) => {
            const displayValue = hasAnimated
              ? idx === 3
                ? `${counts[idx]}%`
                : `${counts[idx]}+`
              : stat.value;

            return (
              <div key={stat.label} className="stat-item">
                {getStatIcon(stat.icon)}
                <div className="stat-info">
                  <span className="stat-value">{displayValue}</span>
                  <span className="stat-label">{stat.label}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
