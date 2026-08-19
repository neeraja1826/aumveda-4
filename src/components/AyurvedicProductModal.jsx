import React, { useState } from 'react';
import { X, Star, ShoppingBag, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function AyurvedicProductModal({ product, onClose, onAddToCart }) {
  const [quantity, setQuantity] = useState(1);
  const [addedAnimation, setAddedAnimation] = useState(false);

  if (!product) return null;

  const handleAdd = () => {
    onAddToCart(product, quantity);
    setAddedAnimation(true);
    try {
      confetti({
        particleCount: 40,
        spread: 50,
        origin: { y: 0.7 }
      });
    } catch {
      // ignore
    }
    setTimeout(() => {
      setAddedAnimation(false);
      onClose();
    }, 800);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-container" style={{ maxWidth: '800px' }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="tag-label">{product.category} • {product.dosha}</span>
            <h3 className="serif-display" style={{ fontSize: '2.1rem' }}>
              {product.title}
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
          {/* Main Grid: Image + Overview */}
          <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
            <div style={{ borderRadius: 'var(--radius-md)', overflow: 'hidden', height: '320px', boxShadow: 'var(--shadow-md)' }}>
              <img
                src={product.image}
                alt={product.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.6rem' }}>
                  <div style={{ display: 'flex', color: 'var(--star-color)' }}>
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={15} fill="currentColor" />
                    ))}
                  </div>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    {product.rating} ({product.reviewsCount} customer reviews)
                  </span>
                </div>

                <div style={{ fontSize: '1.75rem', fontWeight: 600, color: 'var(--green-primary)', fontFamily: 'var(--font-serif)', marginBottom: '0.25rem' }}>
                  ${product.price} <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 400 }}>/ {product.volume}</span>
                </div>

                <p style={{ fontStyle: 'italic', color: 'var(--text-main)', fontSize: '0.92rem', marginBottom: '0.75rem' }}>
                  "{product.tagline}"
                </p>

                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
                  {product.shortDesc}
                </p>
              </div>

              {/* Quantity & Add to Cart Controls */}
              <div style={{ marginTop: '1.5rem', paddingTop: '1.25rem', borderTop: '1px solid var(--border-light)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.75rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-pill)', padding: '0.2rem 0.6rem' }}>
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      style={{ padding: '0.2rem 0.6rem', fontSize: '1.1rem', color: 'var(--text-main)' }}
                    >
                      -
                    </button>
                    <span style={{ padding: '0 0.8rem', fontSize: '0.95rem', fontWeight: 600 }}>{quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity(quantity + 1)}
                      style={{ padding: '0.2rem 0.6rem', fontSize: '1.1rem', color: 'var(--text-main)' }}
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    className="btn-primary"
                    style={{ flex: 1, padding: '0.75rem 1.5rem' }}
                    onClick={handleAdd}
                  >
                    <ShoppingBag size={18} />
                    <span>{addedAnimation ? 'Added to Bag! ✓' : `Add to Bag • $${product.price * quantity}`}</span>
                  </button>
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-light)', textAlign: 'center' }}>
                  🌿 Free eco-conscious shipping on orders over $60
                </div>
              </div>
            </div>
          </div>

          {/* Key Ayurvedic Ingredients */}
          <div style={{ marginBottom: '2rem', padding: '1.4rem', backgroundColor: 'var(--bg-card-subtle)', borderRadius: 'var(--radius-md)' }}>
            <h4 className="serif-display" style={{ fontSize: '1.35rem', marginBottom: '0.85rem', color: 'var(--text-heading)' }}>
              Sacred Botanical Actives
            </h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem' }}>
              {product.keyIngredients.map((item, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                  <Sparkles size={16} color="var(--green-primary)" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <div>
                    <strong style={{ fontSize: '0.88rem', display: 'block', color: 'var(--text-heading)' }}>{item.name}</strong>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{item.benefit}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Ayurvedic Ritual Steps */}
          <div>
            <h4 className="serif-display" style={{ fontSize: '1.35rem', marginBottom: '0.85rem', color: 'var(--text-heading)' }}>
              The Daily Ayurvedic Ritual (Dinacharya)
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {product.ritualSteps.map((step, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', fontSize: '0.88rem', color: 'var(--text-main)', lineHeight: '1.5' }}>
                  <div
                    style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--green-light)',
                      color: 'var(--green-primary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      flexShrink: 0
                    }}
                  >
                    {idx + 1}
                  </div>
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
