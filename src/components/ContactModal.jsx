import React, { useState } from 'react';
import { X, Send, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function ContactModal({ isOpen, onClose, initialService = null, onShowToast }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: initialService ? initialService.title : 'Prakriti & Dosha Consultation',
    budget: 'Consultation ($150 - $250)',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const projectTypes = [
    'Prakriti & Dosha Consultation',
    'Custom Herbal Formulations',
    'Abhyanga & Marma Therapy',
    'Dinacharya & Seasonal Cleanse',
    'Ayurvedic Sanctuary Consultation'
  ];

  const budgetRanges = [
    'Consultation ($150 - $250)',
    'Custom Herbal Plan ($300 - $600)',
    'Holistic Healing Program ($800 - $1,500)',
    'Retreat & Sanctuary Curation ($2,500+)'
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      onShowToast('Please fill out all required fields.');
      return;
    }

    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {
      // ignore
    }

    setIsSubmitted(true);
    onShowToast('Consultation inquiry received! Aumveda will reply within 24 hours.');
  };

  const handleReset = () => {
    setIsSubmitted(false);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="tag-label">SACRED INQUIRY</span>
            <h3 className="serif-display" style={{ fontSize: '1.85rem' }}>
              {isSubmitted ? 'Consultation Request Received!' : "Book Ayurvedic Consultation"}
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
          {isSubmitted ? (
            <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
              <div
                style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--green-light)',
                  color: 'var(--green-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1.5rem'
                }}
              >
                <CheckCircle2 size={36} />
              </div>
              <h4 className="serif-display" style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>
                Namaste, {formData.name}!
              </h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '2rem' }}>
                Your inquiry for <strong>{formData.projectType}</strong> has been received. Aumveda reviews every case personally with deep clinical care and will reach out with intake details within 24 hours.
              </p>
              <button
                type="button"
                className="btn-primary"
                onClick={handleReset}
              >
                Return to Sanctuary
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                Share your current dosha concerns, health goals, or bespoke herbal inquiries. I look forward to guiding your path to balance.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-heading)', marginBottom: '0.35rem' }}>
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Maya Lin"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border-light)',
                      backgroundColor: 'var(--bg-card-subtle)',
                      fontFamily: 'inherit',
                      fontSize: '0.9rem',
                      outline: 'none'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-heading)', marginBottom: '0.35rem' }}>
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="maya@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border-light)',
                      backgroundColor: 'var(--bg-card-subtle)',
                      fontFamily: 'inherit',
                      fontSize: '0.9rem',
                      outline: 'none'
                    }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-heading)', marginBottom: '0.5rem' }}>
                  Project Interest
                </label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {projectTypes.map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setFormData({ ...formData, projectType: type })}
                      style={{
                        padding: '0.45rem 0.9rem',
                        borderRadius: 'var(--radius-pill)',
                        fontSize: '0.82rem',
                        border: formData.projectType === type ? '1px solid var(--green-primary)' : '1px solid var(--border-light)',
                        backgroundColor: formData.projectType === type ? 'var(--green-primary)' : 'var(--bg-card-subtle)',
                        color: formData.projectType === type ? '#FFFFFF' : 'var(--text-main)',
                        transition: 'all 0.2s ease'
                      }}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-heading)', marginBottom: '0.5rem' }}>
                  Estimated Budget
                </label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {budgetRanges.map((range) => (
                    <button
                      key={range}
                      type="button"
                      onClick={() => setFormData({ ...formData, budget: range })}
                      style={{
                        padding: '0.45rem 0.9rem',
                        borderRadius: 'var(--radius-pill)',
                        fontSize: '0.82rem',
                        border: formData.budget === range ? '1px solid var(--green-primary)' : '1px solid var(--border-light)',
                        backgroundColor: formData.budget === range ? 'var(--green-primary)' : 'var(--bg-card-subtle)',
                        color: formData.budget === range ? '#FFFFFF' : 'var(--text-main)',
                        transition: 'all 0.2s ease'
                      }}
                    >
                      {range}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-heading)', marginBottom: '0.35rem' }}>
                  Project Overview &amp; Goals *
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Share a short summary of your project, target audience, and ideal launch timeline..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '0.75rem 1rem',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-light)',
                    backgroundColor: 'var(--bg-card-subtle)',
                    fontFamily: 'inherit',
                    fontSize: '0.9rem',
                    outline: 'none',
                    resize: 'vertical'
                  }}
                />
              </div>

              <button
                type="submit"
                className="btn-primary"
                style={{ width: '100%', padding: '0.9rem', marginTop: '0.5rem' }}
              >
                Send Project Inquiry <Send size={16} />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
