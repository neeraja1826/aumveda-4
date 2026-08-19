import React from 'react';
import { X, Trash2, ShoppingBag } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onShowToast
}) {
  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const freeShippingThreshold = 60;
  const isFreeShipping = subtotal >= freeShippingThreshold;
  const amountToFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  const handleCheckout = () => {
    try {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 }
      });
    } catch {
      // ignore
    }
    onShowToast('🌿 Order confirmed! Your sacred Ayurvedic rituals are on their way.');
    onClearCart();
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="cart-drawer-container"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="cart-drawer-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <ShoppingBag size={20} color="var(--green-primary)" />
            <h3 className="serif-display" style={{ fontSize: '1.45rem' }}>
              Your Sacred Bag ({cartItems.reduce((acc, item) => acc + item.quantity, 0)})
            </h3>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close cart"
          >
            <X size={18} />
          </button>
        </div>

        {/* Free Shipping Progress Indicator */}
        <div style={{ padding: '0.85rem 1.5rem', backgroundColor: 'var(--bg-card-subtle)', borderBottom: '1px solid var(--border-light)' }}>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-main)', marginBottom: '0.35rem' }}>
            {isFreeShipping ? (
              <span style={{ color: 'var(--green-primary)', fontWeight: 600 }}>
                ✨ You've unlocked Complimentary Eco Shipping!
              </span>
            ) : (
              <span>
                Add <strong>${amountToFreeShipping}</strong> more to unlock <strong>Free Shipping</strong>
              </span>
            )}
          </div>
          <div style={{ width: '100%', height: '4px', backgroundColor: '#E5DFD5', borderRadius: '2px', overflow: 'hidden' }}>
            <div
              style={{
                width: `${Math.min(100, (subtotal / freeShippingThreshold) * 100)}%`,
                height: '100%',
                backgroundColor: 'var(--green-primary)',
                transition: 'width 0.3s ease'
              }}
            />
          </div>
        </div>

        {/* Drawer Body: Cart Items List */}
        <div className="cart-drawer-body">
          {cartItems.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem 1.5rem', color: 'var(--text-muted)' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🌿</div>
              <h4 className="serif-display" style={{ fontSize: '1.4rem', marginBottom: '0.5rem', color: 'var(--text-heading)' }}>
                Your bag is empty
              </h4>
              <p style={{ fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                Discover our organic saffron oils, adaptogens, and Kansa wands to begin your daily ritual.
              </p>
              <button
                type="button"
                className="btn-primary"
                onClick={onClose}
              >
                Browse Ayurvedic Shop
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {cartItems.map((item) => (
                <div key={item.id} className="cart-item-row">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="cart-item-image"
                  />
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <h4 style={{ fontSize: '0.92rem', fontWeight: 600, color: 'var(--text-heading)', lineHeight: '1.3' }}>
                        {item.title}
                      </h4>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        style={{ color: 'var(--text-light)', padding: '2px' }}
                        aria-label={`Remove ${item.title}`}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>

                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: '0.2rem 0 0.6rem' }}>
                      {item.volume}
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-pill)', padding: '0.1rem 0.4rem' }}>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                          style={{ padding: '0.1rem 0.4rem', fontSize: '0.9rem', color: 'var(--text-main)' }}
                        >
                          -
                        </button>
                        <span style={{ padding: '0 0.6rem', fontSize: '0.85rem', fontWeight: 600 }}>{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          style={{ padding: '0.1rem 0.4rem', fontSize: '0.9rem', color: 'var(--text-main)' }}
                        >
                          +
                        </button>
                      </div>

                      <span style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--green-primary)' }}>
                        ${item.price * item.quantity}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Drawer Footer: Subtotal & Checkout */}
        {cartItems.length > 0 && (
          <div className="cart-drawer-footer">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Subtotal</span>
              <span style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--text-heading)', fontFamily: 'var(--font-serif)' }}>
                ${subtotal}
              </span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              <span>Shipping</span>
              <span>{isFreeShipping ? 'FREE' : '$6.00'}</span>
            </div>

            <button
              type="button"
              className="btn-primary"
              style={{ width: '100%', padding: '0.9rem' }}
              onClick={handleCheckout}
            >
              Proceed to Sacred Checkout • ${subtotal + (isFreeShipping ? 0 : 6)}
            </button>

            <div style={{ textAlign: 'center', marginTop: '0.75rem', fontSize: '0.75rem', color: 'var(--text-light)' }}>
              🔒 100% Ayurvedic Purity Guarantee • 30-Day Ritual Satisfaction
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
