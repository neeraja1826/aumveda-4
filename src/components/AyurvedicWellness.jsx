import React, { useState } from 'react';
import { LeafBranchLeft, LeafBranchRight } from './BotanicalAssets';
import {
  Star,
  ShoppingBag,
  Sparkles,
  Search,
  BookOpen,
  Sun,
  Moon,
  Leaf,
  Calendar,
  ShieldCheck,
  Flame,
  Target,
  Coffee,
  Utensils,
  Wind,
  Music,
  CheckCircle2,
  ChevronRight
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function AyurvedicWellness({ onSelectProduct, onAddToCart, onOpenDoshaQuiz }) {
  const [activeTab, setActiveTab] = useState('catalog'); // 'catalog' | 'herbLibrary' | 'diet' | 'pranayama' | 'agni' | 'dinacharya'
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeDoshaFilter, setActiveDoshaFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDietDosha, setSelectedDietDosha] = useState('Vata');
  const [selectedAgniId, setSelectedAgniId] = useState('samagni');
  const [activeMarmaId, setActiveMarmaId] = useState('sthapani');

  const categories = [
    'All',
    'Facial Care',
    'Herbal Remedies',
    'Wellness Rituals',
    'Body Rituals',
    'Hair Care',
    'Superfoods & Rasayanas',
    'Oral & Nasal Care',
    'Incense & Aromatherapy',
    'Kansa & Copper Tools',
    'Herbal Infusions & Teas',
    'Spiritual Ritual Kits',
    'Baby & Family Rituals',
    'Elixirs & Tinctures',
    'Copper Hydration & Vessels',
    'Sacred Oils & Attars'
  ];
  const doshas = ['All', 'Vata', 'Pitta', 'Kapha', 'Tridoshic'];

  const filteredProducts = portfolioData.ayurvedicProducts.filter((product) => {
    const matchesCat = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesDosha =
      activeDoshaFilter === 'All' ||
      product.dosha.toLowerCase().includes(activeDoshaFilter.toLowerCase());
    const matchesSearch =
      searchQuery.trim() === '' ||
      product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.shortDesc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.keyIngredients.some((ing) => ing.name.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCat && matchesDosha && matchesSearch;
  });

  const selectedAgni = portfolioData.agniAssessment.types.find((a) => a.id === selectedAgniId);
  const selectedMarma = portfolioData.marmaPoints.find((m) => m.id === activeMarmaId);

  return (
    <section id="wellness" className="ayurvedic-section">
      {/* Decorative Botanical Foliage on sides */}
      <LeafBranchLeft className="ayurvedic-botanical-left" />
      <LeafBranchRight className="ayurvedic-botanical-right" />

      <div className="container">
        {/* Section Header */}
        <div className="section-header-center">
          <span className="tag-label">ANCIENT VEDIC WISDOM • SUPREME WELLNESS PORTAL</span>
          <h2 className="section-title-serif">
            Ayurvedic Sanctuary &amp; Botanical Formulations
          </h2>
          <p className="section-subtitle-text">
            Explore our 30 wildcrafted Himalayan adaptogens, 20-herb Dravyaguna encyclopedia, interactive Dosha diet charts, and sacred breathwork guides.
          </p>

          {/* Dosha Finder Banner Pill */}
          <div className="dosha-quiz-trigger-pill" onClick={onOpenDoshaQuiz}>
            <Sparkles size={16} color="var(--green-primary)" />
            <span>Uncertain which botanical ritual matches your constitution?</span>
            <strong style={{ color: 'var(--green-primary)', textDecoration: 'underline', cursor: 'pointer', marginLeft: '0.4rem' }}>
              Take the 5-Question Dosha Quiz &rarr;
            </strong>
          </div>
        </div>

        {/* Section Main View Navigation Tabs */}
        <div className="ayurvedic-main-tabs">
          <button
            type="button"
            className={`tab-btn ${activeTab === 'catalog' ? 'active' : ''}`}
            onClick={() => setActiveTab('catalog')}
          >
            <ShoppingBag size={16} />
            <span>Formulations ({portfolioData.ayurvedicProducts.length})</span>
          </button>

          <button
            type="button"
            className={`tab-btn ${activeTab === 'herbLibrary' ? 'active' : ''}`}
            onClick={() => setActiveTab('herbLibrary')}
          >
            <BookOpen size={16} />
            <span>Herb Encyclopedia ({portfolioData.botanicalHerbEncyclopedia.length})</span>
          </button>

          <button
            type="button"
            className={`tab-btn ${activeTab === 'diet' ? 'active' : ''}`}
            onClick={() => setActiveTab('diet')}
          >
            <Utensils size={16} />
            <span>Dosha Diet &amp; Foods</span>
          </button>

          <button
            type="button"
            className={`tab-btn ${activeTab === 'pranayama' ? 'active' : ''}`}
            onClick={() => setActiveTab('pranayama')}
          >
            <Wind size={16} />
            <span>Pranayama &amp; Mantras</span>
          </button>

          <button
            type="button"
            className={`tab-btn ${activeTab === 'agni' ? 'active' : ''}`}
            onClick={() => setActiveTab('agni')}
          >
            <Flame size={16} />
            <span>Agni &amp; Marma Tools</span>
          </button>

          <button
            type="button"
            className={`tab-btn ${activeTab === 'dinacharya' ? 'active' : ''}`}
            onClick={() => setActiveTab('dinacharya')}
          >
            <Sun size={16} />
            <span>Circadian Rituals &amp; Recipes</span>
          </button>
        </div>

        {/* TAB 1: BOTANICAL FORMULATIONS CATALOG */}
        {activeTab === 'catalog' && (
          <>
            {/* Search and Filters Header */}
            <div className="catalog-control-panel">
              {/* Live Search Input */}
              <div className="ayurvedic-search-box">
                <Search size={18} color="var(--text-muted)" />
                <input
                  type="text"
                  placeholder="Search 30 formulations by herb, title or benefit (e.g. Saffron, Shilajit, Copper, Hair, Memory)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                {searchQuery && (
                  <button
                    type="button"
                    className="clear-search-btn"
                    onClick={() => setSearchQuery('')}
                  >
                    &times;
                  </button>
                )}
              </div>

              {/* Category Pills */}
              <div className="category-pills" style={{ justifyContent: 'center' }}>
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

              {/* Dosha Filter Row */}
              <div className="category-pills dosha-filter-row">
                <span className="filter-label">Dosha Constitution:</span>
                {doshas.map((d) => (
                  <button
                    key={d}
                    type="button"
                    className={`filter-pill dosha-pill ${activeDoshaFilter === d ? 'active' : ''}`}
                    onClick={() => setActiveDoshaFilter(d)}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            {/* Product Cards Grid */}
            {filteredProducts.length === 0 ? (
              <div className="no-products-state">
                <Leaf size={40} color="var(--green-light)" />
                <h3>No Ayurvedic Formulations Found</h3>
                <p>Try adjusting your search query or selected Dosha filter.</p>
                <button
                  type="button"
                  className="btn-reset-filters"
                  onClick={() => {
                    setSelectedCategory('All');
                    setActiveDoshaFilter('All');
                    setSearchQuery('');
                  }}
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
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

                      {/* Key ingredient tags */}
                      <div className="card-key-ingredients">
                        {product.keyIngredients.slice(0, 2).map((ing, idx) => (
                          <span key={idx} className="ing-tag">
                            🌿 {ing.name.split('(')[0].trim()}
                          </span>
                        ))}
                      </div>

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
                            title="View sacred ritual details"
                          >
                            Ritual
                          </button>
                          <button
                            type="button"
                            className="btn-add-cart"
                            onClick={() => onAddToCart(product)}
                            aria-label={`Add ${product.title} to sacred bag`}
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
            )}
          </>
        )}

        {/* TAB 2: BOTANICAL HERB ENCYCLOPEDIA */}
        {activeTab === 'herbLibrary' && (
          <div className="herb-encyclopedia-container">
            <div className="herb-encyclopedia-intro">
              <h3>Ayurvedic Dravyaguna Botanical Encyclopedia (20 Signature Herbs)</h3>
              <p>
                In classical Ayurveda, every sacred herb is classified by its <strong>Rasa</strong> (Taste), <strong>Virya</strong> (Energetic Temperature), <strong>Vipaka</strong> (Post-digestive Effect), and <strong>Prabhava</strong> (Unique Healing Action).
              </p>
            </div>

            <div className="herb-cards-grid">
              {portfolioData.botanicalHerbEncyclopedia.map((herb) => (
                <div key={herb.id} className="herb-card">
                  <div className="herb-card-header">
                    <div className="herb-names">
                      <h4>{herb.sanskritName}</h4>
                      <span className="botanical-name">{herb.botanicalName} • {herb.commonName}</span>
                    </div>
                    <span className="herb-category-pill">{herb.category}</span>
                  </div>

                  <div className="herb-dosha-badge">
                    <ShieldCheck size={14} color="var(--green-primary)" />
                    <span>{herb.doshaEffect}</span>
                  </div>

                  <p className="herb-description">{herb.description}</p>

                  {/* Energetic Triad: Rasa, Virya, Vipaka */}
                  <div className="energetic-triad-grid">
                    <div className="triad-box">
                      <span className="triad-label">Rasa (Taste)</span>
                      <strong className="triad-val">{herb.rasa}</strong>
                    </div>
                    <div className="triad-box">
                      <span className="triad-label">Virya (Energy)</span>
                      <strong className="triad-val">{herb.virya}</strong>
                    </div>
                    <div className="triad-box">
                      <span className="triad-label">Vipaka (Post-Digest)</span>
                      <strong className="triad-val">{herb.vipaka}</strong>
                    </div>
                  </div>

                  <div className="herb-primary-benefit">
                    <strong>Primary Benefit:</strong> {herb.primaryBenefit}
                  </div>

                  {/* Phytochemicals */}
                  <div className="herb-phytochemicals">
                    <span className="phyto-label">Active Phytochemicals:</span>
                    {herb.keyPhytochemicals.map((phy, i) => (
                      <span key={i} className="phyto-tag">{phy}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: DOSHA DIET & FOOD PAIRING CHART */}
        {activeTab === 'diet' && (
          <div className="diet-chart-container">
            <div className="guide-header">
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--green-primary)', marginBottom: '0.4rem' }}>
                <Utensils size={22} />
                <span className="tag-label">AHARA VEDIC NUTRITION</span>
              </div>
              <h3>{portfolioData.doshaDietChart.title}</h3>
              <p>{portfolioData.doshaDietChart.subtitle}</p>
            </div>

            {/* Dosha Selector Tabs for Diet */}
            <div className="diet-dosha-selector">
              {['Vata', 'Pitta', 'Kapha'].map((d) => (
                <button
                  key={d}
                  type="button"
                  className={`diet-pill ${selectedDietDosha === d ? 'active' : ''}`}
                  onClick={() => setSelectedDietDosha(d)}
                >
                  <span>{d} Pacifying Foods</span>
                </button>
              ))}
            </div>

            {/* Diet Foods Table */}
            <div className="diet-table-wrap">
              <table className="diet-table">
                <thead>
                  <tr>
                    <th>Food Group</th>
                    <th>Optimal {selectedDietDosha} Dietary Guidance &amp; Food Pairings</th>
                  </tr>
                </thead>
                <tbody>
                  {portfolioData.doshaDietChart.categories.map((cat, i) => (
                    <tr key={i}>
                      <td className="food-group-cell">
                        <strong>{cat.foodGroup}</strong>
                      </td>
                      <td className="guidance-cell">
                        <p>{cat[selectedDietDosha]}</p>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 4: PRANAYAMA & MANTRA SOUND GUIDE */}
        {activeTab === 'pranayama' && (
          <div className="pranayama-container">
            <div className="guide-header">
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#6366f1', marginBottom: '0.4rem' }}>
                <Wind size={22} />
                <span className="tag-label" style={{ color: '#6366f1' }}>PRANA &amp; NADI VIBRATION</span>
              </div>
              <h3>Sacred Pranayama Breathwork &amp; Bija Mantras</h3>
              <p>Harness the breath to balance Prana life force and chant sacred Bija seed vibrations.</p>
            </div>

            {/* Pranayama Cards Grid */}
            <div className="pranayama-grid">
              {portfolioData.pranayamaMantraGuide.pranayama.map((p) => (
                <div key={p.id} className="pranayama-card">
                  <div className="pranayama-top">
                    <h4>{p.name}</h4>
                    <span className="pranayama-focus">{p.doshaFocus}</span>
                  </div>
                  <div className="pranayama-block">
                    <strong>🌬️ Technique &amp; Steps:</strong>
                    <p>{p.technique}</p>
                  </div>
                  <div className="pranayama-block highlight">
                    <strong>✨ Therapeutic Benefit:</strong>
                    <p>{p.benefit}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Bija Mantras Sound Vibration Bar */}
            <div className="mantras-section" style={{ marginTop: '3.5rem' }}>
              <div className="guide-header" style={{ marginBottom: '1.5rem' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#8b5cf6' }}>
                  <Music size={20} />
                  <span className="tag-label" style={{ color: '#8b5cf6' }}>SACRED BIJA SEED MANTRAS</span>
                </div>
                <h3>Bija Mantra Vibrational Healing</h3>
              </div>

              <div className="mantras-grid">
                {portfolioData.pranayamaMantraGuide.mantras.map((m, i) => (
                  <div key={i} className="mantra-card">
                    <span className="mantra-bija">{m.bija}</span>
                    <span className="mantra-chakra">{m.chakra}</span>
                    <p className="mantra-effect">{m.effect}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: AGNI & MARMA TOOLS */}
        {activeTab === 'agni' && (
          <div className="tools-tab-wrapper">
            {/* Agni Tool */}
            <div className="agni-tool-container" style={{ marginBottom: '4rem' }}>
              <div className="guide-header">
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#d97706', marginBottom: '0.4rem' }}>
                  <Flame size={22} />
                  <span className="tag-label" style={{ color: '#d97706' }}>DIGESTIVE AGNI ASSESSMENT</span>
                </div>
                <h3>{portfolioData.agniAssessment.title}</h3>
                <p>{portfolioData.agniAssessment.subtitle}</p>
              </div>

              <div className="agni-selector-bar">
                {portfolioData.agniAssessment.types.map((type) => (
                  <button
                    key={type.id}
                    type="button"
                    className={`agni-pill ${selectedAgniId === type.id ? 'active' : ''}`}
                    onClick={() => setSelectedAgniId(type.id)}
                  >
                    <Flame size={15} />
                    <span>{type.name}</span>
                  </button>
                ))}
              </div>

              {selectedAgni && (
                <div className="agni-detail-card">
                  <div className="agni-card-header">
                    <h4>{selectedAgni.name}</h4>
                    <span className="agni-dosha-state">{selectedAgni.doshaState}</span>
                  </div>
                  <div className="agni-grid-two">
                    <div className="agni-box symptoms">
                      <h5>🔍 Associated Symptoms &amp; Signs</h5>
                      <p>{selectedAgni.symptoms}</p>
                    </div>
                    <div className="agni-box remedy">
                      <h5>🌿 Vaidya Recommended Protocol</h5>
                      <p>{selectedAgni.remedy}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Marma Guide */}
            <div className="marma-guide-container">
              <div className="guide-header">
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--green-primary)', marginBottom: '0.4rem' }}>
                  <Target size={22} />
                  <span className="tag-label">107 VITAL MARMA ENERGY CENTERS</span>
                </div>
                <h3>Sacred Marma Point Pressure Therapy</h3>
                <p>Marma points are vital junctions where Prana (life force), muscles, joints, and nerves intersect.</p>
              </div>

              <div className="marma-layout">
                <div className="marma-list">
                  {portfolioData.marmaPoints.map((m) => (
                    <div
                      key={m.id}
                      className={`marma-item ${activeMarmaId === m.id ? 'active' : ''}`}
                      onClick={() => setActiveMarmaId(m.id)}
                    >
                      <div>
                        <strong>{m.name}</strong>
                        <span>{m.location}</span>
                      </div>
                      <ChevronRight size={16} />
                    </div>
                  ))}
                </div>

                {selectedMarma && (
                  <div className="marma-detail-viewer">
                    <span className="tag-label">SELECTED MARMA POINT</span>
                    <h4>{selectedMarma.name}</h4>
                    <p className="marma-loc">📍 <strong>Anatomical Location:</strong> {selectedMarma.location}</p>

                    <div className="marma-info-block">
                      <h5>✨ Governs &amp; Controls</h5>
                      <p>{selectedMarma.governs}</p>
                    </div>

                    <div className="marma-info-block">
                      <h5>💆 Self-Massage Technique</h5>
                      <p>{selectedMarma.massageTechnique}</p>
                    </div>

                    <div className="marma-info-block highlight">
                      <h5>🌿 Therapeutic Benefits</h5>
                      <p>{selectedMarma.benefit}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: CIRCADIAN RITUALS & RECIPES */}
        {activeTab === 'dinacharya' && (
          <div className="rituals-guide-container">
            {/* Dinacharya Daily Routine */}
            <div className="dinacharya-section">
              <div className="guide-header">
                <h3>{portfolioData.dinacharyaGuide.title}</h3>
                <p>{portfolioData.dinacharyaGuide.subtitle}</p>
              </div>

              <div className="dinacharya-phases-grid">
                {portfolioData.dinacharyaGuide.phases.map((phase) => (
                  <div key={phase.id} className="phase-card">
                    <div className="phase-header">
                      {phase.id === 'morning' && <Sun size={24} color="#d97706" />}
                      {phase.id === 'midday' && <Sun size={24} color="#eab308" />}
                      {phase.id === 'evening' && <Moon size={24} color="#6366f1" />}
                      <div>
                        <h4>{phase.title}</h4>
                        <span className="phase-time">{phase.timeRange}</span>
                      </div>
                    </div>

                    <ul className="phase-steps-list">
                      {phase.steps.map((step, idx) => (
                        <li key={idx}>
                          <strong>{step.name}</strong>
                          <p>{step.detail}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Ritucharya Seasonal Guide */}
            <div className="ritucharya-section">
              <div className="guide-header">
                <h3>Seasonal Ritucharya Lifestyle Guidance</h3>
                <p>Adapting your nutrition and herbal formulations with changing seasonal energies.</p>
              </div>

              <div className="ritucharya-grid">
                {portfolioData.ritucharyaGuide.map((season, i) => (
                  <div key={i} className="ritucharya-card">
                    <div className="season-top">
                      <Calendar size={18} color="var(--green-primary)" />
                      <h4>{season.season}</h4>
                      <span className="season-months">{season.months}</span>
                    </div>
                    <div className="dosha-focus-tag">
                      Focus: <strong>{season.doshaFocus}</strong>
                    </div>
                    <p className="season-advice">{season.advice}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Sacred Recipes Section */}
            <div className="recipes-section" style={{ marginTop: '3.5rem' }}>
              <div className="guide-header">
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--green-primary)', marginBottom: '0.4rem' }}>
                  <Coffee size={22} />
                  <span className="tag-label">NOURISHING VEDIC ELIXIRS &amp; MEALS</span>
                </div>
                <h3>Sacred Ayurvedic Recipes &amp; Moon Milk Blends</h3>
                <p>Healing recipes compounded with warm Ghee, adaptogens, and digestive spices.</p>
              </div>

              <div className="recipes-grid">
                {portfolioData.ayurvedicRecipes.map((recipe) => (
                  <div key={recipe.id} className="recipe-card">
                    <div className="recipe-header">
                      <div>
                        <h4>{recipe.title}</h4>
                        <span className="recipe-tagline">{recipe.tagline}</span>
                      </div>
                      <span className="recipe-time">⏱️ {recipe.prepTime}</span>
                    </div>

                    <div className="dosha-focus-tag" style={{ margin: '0.75rem 0' }}>
                      {recipe.dosha}
                    </div>

                    <div className="recipe-ingredients">
                      <strong>Ingredients:</strong>
                      <ul>
                        {recipe.ingredients.map((ing, idx) => (
                          <li key={idx}>• {ing}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="recipe-instructions">
                      <strong>Instructions:</strong>
                      <p>{recipe.instructions}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Bottom Banner: The 3 Ayurvedic Pillars */}
        <div className="ayurvedic-pillars-container" style={{ marginTop: '3rem' }}>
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
