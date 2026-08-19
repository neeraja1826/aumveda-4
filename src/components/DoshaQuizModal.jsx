import React, { useState } from 'react';
import { X, Sparkles, RefreshCw, ShoppingBag, ArrowRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function DoshaQuizModal({ isOpen, onClose, onSelectProduct, onAddToCart }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [resultDosha, setResultDosha] = useState(null);

  if (!isOpen) return null;

  const quiz = portfolioData.doshaQuiz;

  const handleSelectOption = (dosha) => {
    const updatedAnswers = { ...answers, [currentQuestion]: dosha };
    setAnswers(updatedAnswers);

    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Calculate dominant dosha
      const counts = { Vata: 0, Pitta: 0, Kapha: 0 };
      Object.values(updatedAnswers).forEach((d) => {
        if (counts[d] !== undefined) counts[d]++;
      });
      let dominant = 'Vata';
      let maxCount = -1;
      for (const [d, count] of Object.entries(counts)) {
        if (count > maxCount) {
          maxCount = count;
          dominant = d;
        }
      }
      setResultDosha(dominant);
    }
  };

  const handleReset = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setResultDosha(null);
  };

  const resultData = resultDosha ? quiz.results[resultDosha] : null;
  const recommendedProducts = resultData
    ? portfolioData.ayurvedicProducts.filter((p) =>
        resultData.recommendedProductIds.includes(p.id)
      )
    : [];

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-container" style={{ maxWidth: '700px' }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="tag-label">AYURVEDIC PRAKRITI ASSESSMENT</span>
            <h3 className="serif-display" style={{ fontSize: '1.9rem' }}>
              {resultDosha ? 'Your Ayurvedic Profile' : 'Discover Your Dosha'}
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
          {!resultDosha ? (
            <div>
              <div style={{ marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
                  <span>Question {currentQuestion + 1} of {quiz.questions.length}</span>
                  <span>{Math.round(((currentQuestion + 1) / quiz.questions.length) * 100)}%</span>
                </div>
                <div style={{ width: '100%', height: '4px', backgroundColor: 'var(--bg-cream)', borderRadius: '2px' }}>
                  <div
                    style={{
                      width: `${((currentQuestion + 1) / quiz.questions.length) * 100}%`,
                      height: '100%',
                      backgroundColor: 'var(--green-primary)',
                      borderRadius: '2px',
                      transition: 'width 0.3s ease'
                    }}
                  />
                </div>
              </div>

              <h4 className="serif-display" style={{ fontSize: '1.45rem', marginBottom: '1.5rem', color: 'var(--text-heading)' }}>
                {quiz.questions[currentQuestion].question}
              </h4>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {quiz.questions[currentQuestion].options.map((opt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSelectOption(opt.dosha)}
                    style={{
                      padding: '1.1rem 1.25rem',
                      textAlign: 'left',
                      backgroundColor: 'var(--bg-card-subtle)',
                      border: '1px solid var(--border-light)',
                      borderRadius: 'var(--radius-md)',
                      fontSize: '0.95rem',
                      color: 'var(--text-main)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      transition: 'all 0.2s ease',
                      cursor: 'pointer'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = 'var(--green-primary)';
                      e.currentTarget.style.backgroundColor = 'var(--green-light)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = 'var(--border-light)';
                      e.currentTarget.style.backgroundColor = 'var(--bg-card-subtle)';
                    }}
                  >
                    <span>{opt.label}</span>
                    <ArrowRight size={16} color="var(--green-primary)" />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div>
              {/* Result Badge */}
              <div
                style={{
                  padding: '1.5rem',
                  backgroundColor: 'var(--green-light)',
                  borderRadius: 'var(--radius-md)',
                  marginBottom: '1.75rem',
                  border: '1px solid rgba(87, 102, 84, 0.15)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
                  <Sparkles size={18} color="var(--green-primary)" />
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--green-primary)' }}>
                    DOMINANT ENERGY
                  </span>
                </div>
                <h4 className="serif-display" style={{ fontSize: '1.65rem', color: 'var(--text-heading)', marginBottom: '0.5rem' }}>
                  {resultData.title}
                </h4>
                <p style={{ fontSize: '0.92rem', color: 'var(--text-main)', lineHeight: '1.6', marginBottom: '0.75rem' }}>
                  {resultData.description}
                </p>
                <div style={{ fontSize: '0.85rem', color: 'var(--green-primary)', fontWeight: 600 }}>
                  💡 <em>Daily Ritual Tip: {resultData.routineAdvice}</em>
                </div>
              </div>

              {/* Recommended Formulations */}
              <h5 className="serif-display" style={{ fontSize: '1.3rem', marginBottom: '1rem', color: 'var(--text-heading)' }}>
                Your Recommended Ayurvedic Formulations
              </h5>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.75rem' }}>
                {recommendedProducts.map((prod) => (
                  <div
                    key={prod.id}
                    style={{
                      border: '1px solid var(--border-light)',
                      borderRadius: 'var(--radius-md)',
                      padding: '1rem',
                      display: 'flex',
                      gap: '0.75rem',
                      backgroundColor: 'var(--bg-card-subtle)'
                    }}
                  >
                    <img
                      src={prod.image}
                      alt={prod.title}
                      onClick={() => {
                        onSelectProduct(prod);
                        onClose();
                      }}
                      style={{ width: '65px', height: '65px', borderRadius: 'var(--radius-sm)', objectFit: 'cover', cursor: 'pointer' }}
                    />
                    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flex: 1 }}>
                      <div>
                        <div
                          style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-heading)', cursor: 'pointer' }}
                          onClick={() => {
                            onSelectProduct(prod);
                            onClose();
                          }}
                        >
                          {prod.title}
                        </div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--green-primary)', fontWeight: 600 }}>${prod.price}</div>
                      </div>
                      <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.4rem' }}>
                        <button
                          type="button"
                          onClick={() => {
                            onSelectProduct(prod);
                            onClose();
                          }}
                          style={{
                            fontSize: '0.75rem',
                            color: 'var(--text-muted)',
                            textDecoration: 'underline'
                          }}
                        >
                          View Ritual
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onAddToCart(prod);
                            onClose();
                          }}
                          style={{
                            fontSize: '0.78rem',
                            color: 'var(--green-primary)',
                            fontWeight: 600,
                            textAlign: 'left',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.3rem'
                          }}
                        >
                          <ShoppingBag size={13} /> Add to Bag
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <button
                  type="button"
                  onClick={handleReset}
                  style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}
                >
                  <RefreshCw size={14} /> Retake Quiz
                </button>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={onClose}
                >
                  Explore All Formulations
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
