import React from 'react';
import { X, Compass, HeartHandshake } from 'lucide-react';

export default function AboutModal({ isOpen, onClose, onOpenContact }) {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-container" style={{ maxWidth: '740px' }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="tag-label">VAIDYA LINEAGE &amp; PHILOSOPHY</span>
            <h3 className="serif-display" style={{ fontSize: '2rem' }}>
              Aumveda — Ayurvedic Herbalist
            </h3>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '2rem', marginBottom: '2rem', alignItems: 'center' }}>
            <div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.7', marginBottom: '1rem' }}>
                I am an Ayurvedic herbalist and botanical alchemist based in Portland, OR. Trained in classical Ayurvedic pharmacology (Dravyaguna), pulse reading (Nadi Pariksha), and Marma point therapy in Kerala, India, I formulate pure herbal remedies that honor the ancient Ayurvedic pharmacopeia.
              </p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.7' }}>
                My mission is to bring sacred Ayurvedic living to modern life—using solarized herbal oils, adaptogenic tonics, and restorative circadian rituals (Dinacharya) to balance Vata, Pitta, and Kapha from the root.
              </p>
            </div>
            
            <div style={{ position: 'relative' }}>
              <div style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', height: '240px' }}>
                <img src="/images/about-ava.jpg" alt="Aumveda in botanical workshop" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            </div>
          </div>

          <div style={{ padding: '1.5rem', backgroundColor: 'var(--bg-card-subtle)', borderRadius: 'var(--radius-lg)', marginBottom: '2rem' }}>
            <h4 className="serif-display" style={{ fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--text-heading)' }}>
              Ayurvedic Healing Pillars
            </h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                <Compass size={20} color="var(--green-primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong style={{ fontSize: '0.88rem', display: 'block', color: 'var(--text-heading)' }}>Tridoshic Harmony</strong>
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Tailoring every formulation to your unique constitution (Prakriti).</span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                <HeartHandshake size={20} color="var(--green-primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong style={{ fontSize: '0.88rem', display: 'block', color: 'var(--text-heading)' }}>Wildcrafted Potency</strong>
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>100% organic herbs harvested respecting lunar &amp; seasonal cycles.</span>
                </div>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
            <button
              type="button"
              className="btn-primary"
              onClick={() => {
                onClose();
                onOpenContact();
              }}
            >
              Book Consultation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
