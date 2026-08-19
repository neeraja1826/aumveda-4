import React, { useState } from 'react';
import { LeafBranchLeft, LeafBranchRight } from './BotanicalAssets';
import { Star, ShoppingBag, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function AyurvedicWellness({ onSelectProduct, onAddToCart, onOpenDoshaQuiz }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeDoshaFilter, setActiveDoshaFilter] = useState('All');

  const categories = ['All', 'Facial Care', 'Herbal Remedies', 'Wellness Rituals', 'Body Rituals'];
  const doshas = ['All', 'Vata', 'Pitta', 'Kapha', 'Tridoshic'];

  const filteredProducts = portfolioData.ayurvedicProducts.filter((product) => {
    const matchesCat = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesDosha =
      activeDoshaFilter === 'All' ||
      product.dosha.toLowerCase().includes(activeDoshaFilter.toLowerCase());
    return matchesCat && matchesDosha;
  });

  return (
    <section id="wellness" className="ayurvedic-section">
      {/* Decorative Botanical Foliage on sides */}
      <LeafBranchLeft className="ayurvedic-botanical-left" />
      <LeafBranchRight className="ayurvedic-botanical-right" />

      <div className="container">
        {/* Section Header */}
        <div className="section-header-center">
          <span className="tag-label">ANCIENT WISDOM • MODERN RITUALS</span>
          <h2 className="section-title-serif">
            Ayurvedic Wellness &amp; Botanical Formulations
          </h2>
          <p className="section-subtitle-text">
            Handcrafted with organic wild-harvested herbs, saffron, and adaptogens to bring harmony to your Mind, Body, and Spirit (Tridoshas).
          </p>

          {/* Dosha Finder Banner Pill */}
          <div className="dosha-quiz-trigger-pill" onClick={onOpenDoshaQuiz}>
            <Sparkles size={16} color="var(--green-primary)" />
            <span>Not sure which ritual matches your constitution?</span>
            <strong style={{ color: 'var(--green-primary)', textDecoration: 'underline', cursor: 'pointer' }}>
              Take the 1-Min Dosha Quiz &rarr;
            </strong>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="ayurvedic-filter-bar" style={{ flexDirection: 'column', gap: '0.85rem', alignItems: 'center' }}>
          <div className="category-pills">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-pill ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="category-pills" style={{ opacity: 0.9 }}>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', alignSelf: 'center', marginRight: '0.3rem', fontWeight: 600 }}>Dosha:</span>
            {doshas.map((d) => (
              <button
                key={d}
                type="button"
                className={`filter-pill ${activeDoshaFilter === d ? 'active' : ''}`}
                style={{ padding: '0.35rem 0.9rem', fontSize: '0.78rem' }}
                onClick={() => setActiveDoshaFilter(d)}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="ayurvedic-products-grid">
          {filteredProducts.map((product) => (
            <div key={product.id} className="ayurvedic-card">
              {/* Product Image Frame */}
              <div
                className="ayurvedic-image-wrap"
                onClick={() => onSelectProduct(product)}
                role="button"
                tabIndex={0}
              >
                <img
                  src={product.image}
                  alt={product.title}
                  loading="lazy"
                />
                <span className="dosha-pill-tag">
                  {product.dosha.split('(')[0].trim()}
                </span>
              </div>

              {/* Product Info */}
              <div className="ayurvedic-card-body">
                <div className="product-category-row">
                  <span className="product-cat">{product.category}</span>
                  <div className="product-rating">
                    <Star size={13} fill="currentColor" color="var(--star-color)" />
                    <span>{product.rating} ({product.reviewsCount})</span>
                  </div>
                </div>

                <h3
                  className="product-title"
                  onClick={() => onSelectProduct(product)}
                >
                  {product.title}
                </h3>

                <p className="product-short-desc">
                  {product.shortDesc}
                </p>

                {/* Card Footer: Price & Add to Bag */}
                <div className="product-footer-row">
                  <div className="product-price-block">
                    <span className="product-price">${product.price}</span>
                    <span className="product-volume">{product.volume}</span>
                  </div>

                  <div className="product-actions-group">
                    <button
                      type="button"
                      className="btn-ritual-view"
                      onClick={() => onSelectProduct(product)}
                      title="View ritual details"
                    >
                      Ritual
                    </button>
                    <button
                      type="button"
                      className="btn-add-cart"
                      onClick={() => onAddToCart(product)}
                      aria-label={`Add ${product.title} to bag`}
                    >
                      <ShoppingBag size={16} />
                      <span>Add</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner: The 3 Ayurvedic Pillars */}
        <div className="ayurvedic-pillars-container">
          <div className="pillar-box">
            <div className="pillar-icon">🌿</div>
            <h4>100% Wildcrafted Botanicals</h4>
            <p>Directly sourced from organic biodynamic farms in the Himalayas &amp; Western Ghats.</p>
          </div>
          <div className="pillar-box">
            <div className="pillar-icon">☀️</div>
            <h4>Solar &amp; Lunar Infusions</h4>
            <p>Traditional 21-day copper vessel macerations respecting Ayurvedic astrological rhythms.</p>
          </div>
          <div className="pillar-box">
            <div className="pillar-icon">✨</div>
            <h4>Tridoshic Balance</h4>
            <p>Engineered to soothe inflammation, nourish dry tissues, and energize sluggish circulation.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
