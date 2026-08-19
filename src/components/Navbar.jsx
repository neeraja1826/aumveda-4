import React, { useState, useEffect } from 'react';
import { LogoLeaf } from './BotanicalAssets';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Navbar({ onOpenContact, onOpenCart, cartCount = 0 }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Track active section
      const sections = ['home', 'about', 'services', 'wellness', 'process', 'projects', 'testimonials', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className={`site-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        {/* Brand Logo */}
        <a href="#home" className="brand-logo" onClick={(e) => handleNavClick(e, '#home')}>
          <div className="brand-name">
            <span>Aumveda</span>
            <LogoLeaf size={18} className="leaf-motif" />
          </div>
          <span className="brand-subtitle">AYURVEDIC BOTANICALS &amp; HEALING</span>
        </a>

        {/* Desktop Navigation */}
        <nav>
          <ul className="nav-menu">
            {portfolioData.navLinks.map((link) => {
              const sectionId = link.href.replace('#', '');
              const isActive = activeSection === sectionId;
              return (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className={`nav-link ${isActive ? 'active' : ''}`}
                    onClick={(e) => handleNavClick(e, link.href)}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Action Buttons: Cart + Book Consultation + Mobile Toggle */}
        <div className="nav-actions">
          {/* Shopping Bag Button */}
          <button
            type="button"
            className="btn-cart-toggle"
            onClick={onOpenCart}
            aria-label="Open sacred shopping bag"
          >
            <ShoppingBag size={18} />
            {cartCount > 0 && <span className="cart-badge-count">{cartCount}</span>}
          </button>

          <button
            type="button"
            className="btn-header-cta"
            onClick={onOpenContact}
          >
            Book Consultation
          </button>

          <button
            type="button"
            className="mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`mobile-drawer ${mobileMenuOpen ? 'open' : ''}`}>
        <ul className="mobile-nav-list">
          {portfolioData.navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="nav-link"
                onClick={(e) => handleNavClick(e, link.href)}
                style={{ fontSize: '1.1rem' }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <button
            type="button"
            className="btn-primary"
            style={{ width: '100%' }}
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenContact();
            }}
          >
            Book Consultation
          </button>
        </div>
      </div>
    </header>
  );
}
