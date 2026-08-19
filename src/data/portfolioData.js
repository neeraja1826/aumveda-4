export const portfolioData = {
  designer: {
    name: "Aumveda",
    role: "Ayurvedic Vaidya & Botanical Alchemist",
    subtitle: "AYURVEDIC BOTANICALS & HOLISTIC HEALING",
    tagline: "ANCIENT WISDOM • HOLISTIC VITALITY",
    headline: "I formulate pure Ayurvedic rituals & botanicals",
    heroDescription: "Rooted in 5,000-year-old Vedic wisdom, I blend wildcrafted Himalayan herbs, sacred adaptogens, and holistic rituals to balance your Doshas and restore natural vitality.",
    badgeText: "100% Wildcrafted & Dosha Balanced",
    email: "care@aumveda.wellness",
    phone: "+1 (234) 567-8901",
    location: "Portland Ayurvedic Sanctuary, OR",
    yearsExperience: "8+",
    projectsCount: "1,200+",
    clientsCount: "500+",
    satisfactionRate: "99%"
  },
  
  about: {
    tag: "ABOUT AUMVEDA & AYURVEDA",
    headline: "I'm an Ayurvedic herbalist who loves clean, calm & holistic healing.",
    description: "Trained in classical Ayurvedic pharmacology (Dravyaguna) and pulse diagnosis (Nadi Pariksha), I craft organic botanical formulations and guide seekers toward holistic balance through the timeless science of Tridoshas (Vata, Pitta, Kapha). Every ritual is an invitation to heal from the root.",
    features: [
      {
        id: "dosha",
        icon: "Eye",
        title: "Dosha-Specific Alchemy",
        description: "Formulations tailored specifically to your unique Prakriti constitution and elemental balance."
      },
      {
        id: "wildcrafted",
        icon: "Feather",
        title: "Wildcrafted & Ethical",
        description: "Sustainably harvested herbs from organic biodynamic Himalayan and Western Ghats sanctuaries."
      },
      {
        id: "holistic",
        icon: "Heart",
        title: "Holistic Root Healing",
        description: "Restoring balance across mind, body, and spirit rather than addressing temporary surface symptoms."
      }
    ]
  },

  services: [
    {
      id: "prakriti-consultation",
      icon: "Compass",
      title: "Prakriti & Dosha Consultation",
      description: "In-depth constitution and pulse analysis to identify your root elemental balance and personalized health roadmap.",
      tags: ["Pulse Diagnosis", "Dietary Blueprint", "Herbal Protocol", "Lifestyle Guidance"],
      details: "A comprehensive 75-minute one-on-one Ayurvedic consultation covering pulse reading, tongue analysis, metabolic fire (Agni) evaluation, and a tailored Tridoshic wellness plan."
    },
    {
      id: "custom-herbal-alchemy",
      icon: "Sparkles",
      title: "Custom Herbal Formulations",
      description: "Bespoke adaptogenic tinctures, medicated oils (Tailas), and herbal infusions compounded for your body's needs.",
      tags: ["Adaptogens", "Cold Infusions", "Classical Tailas", "Spagyric Extracts"],
      details: "Individualized herbal preparations freshly compounded in copper and clay vessels adhering to 21-day solar and lunar maceration cycles."
    },
    {
      id: "abhyanga-marma",
      icon: "Heart",
      title: "Abhyanga & Marma Therapy",
      description: "Warm herbal oil therapies and vital Marma point stimulation to unblock stagnant energy and calm the nervous system.",
      tags: ["Lymphatic Drainage", "Kansa Metal Healing", "Warm Herbal Oils", "Nervous System Reset"],
      details: "Classical Ayurvedic bodywork using dosha-specific botanical oils and handcrafted bronze Kansa wands to stimulate 107 vital Marma energy points and release deep cellular toxins (Ama)."
    },
    {
      id: "dinacharya-detox",
      icon: "Layers",
      title: "Dinacharya & Seasonal Cleanse",
      description: "Guided daily circadian routines, Ayurvedic nutritional detoxes, and seasonal transitions (Ritucharya).",
      tags: ["Seasonal Ritucharya", "Agni Ignition", "Pancha Karma Prep", "Holistic Mindset"],
      details: "Structured seasonal detoxification programs designed to gently clear accumulated toxins, reboot digestive fire, and fortify immunity (Ojas) during seasonal transitions."
    }
  ],

  // Dedicated Ayurvedic Wellness Products Catalog
  ayurvedicProducts: [
    {
      id: "kumkumadi-saffron-oil",
      title: "Kumkumadi Miracle Beauty Oil",
      category: "Facial Care",
      dosha: "Tridoshic (Vata, Pitta, Kapha)",
      price: 68,
      rating: 5.0,
      reviewsCount: 48,
      image: "/images/kumkumadi-oil.jpg",
      volume: "30ml / 1.0 fl oz",
      tagline: "The Golden Ayurvedic Elixir for Radiant Skin",
      shortDesc: "Authentic cold-infused saffron oil blended with 26 precious herbs, sandalwood, and lotus extract to deeply nourish, brighten, and restore youthful elasticity.",
      keyIngredients: [
        { name: "Kashmiri Saffron (Kumkuma)", benefit: "Brightens complexion & evens skin tone" },
        { name: "Red Sandalwood (Raktachandan)", benefit: "Cools inflammation & soothes redness" },
        { name: "Manjistha Root", benefit: "Purifies toxins & boosts lymphatic flow" },
        { name: "Lotus Stamen Extract", benefit: "Locks in hydration and cellular vitality" }
      ],
      ritualSteps: [
        "Cleanse face thoroughly and mist with pure Rose Water.",
        "Dispense 3-4 golden drops into palms and warm gently.",
        "Press gently into cheeks, forehead, neck and decolletage in upward circular motions.",
        "Leave overnight for deep restorative cellular rejuvenation."
      ]
    },
    {
      id: "ashwagandha-vitality-elixir",
      title: "Ashwagandha Vitality Tincture",
      category: "Herbal Remedies",
      dosha: "Vata & Pitta Pacifying",
      price: 44,
      rating: 4.9,
      reviewsCount: 36,
      image: "/images/ashwagandha-elixir.jpg",
      volume: "50ml / 1.7 fl oz",
      tagline: "Adaptogenic Nervous System & Cortisol Balance",
      shortDesc: "Potent spagyrically extracted organic Ashwagandha (Withania Somnifera) root blended with Holy Basil (Tulsi) and Pippali for stress resilience and deep rest.",
      keyIngredients: [
        { name: "Organic Ashwagandha Root", benefit: "Modulates stress response and calms mind" },
        { name: "Krishna Holy Basil (Tulsi)", benefit: "Clears mental fog and uplifts spirits" },
        { name: "Long Pepper (Pippali)", benefit: "Enhances bioavailability & digestion (Agni)" }
      ],
      ritualSteps: [
        "Take 1 full dropper (approx 30 drops) directly under tongue or stirred into warm almond milk.",
        "Best taken 30-45 minutes before sleep or during mid-day moments of high stress.",
        "Take a slow 4-count breath to absorb the grounding herbal essence."
      ]
    },
    {
      id: "tulsi-brahmi-herbal-tea",
      title: "Tulsi & Brahmi Meditative Infusion",
      category: "Herbal Remedies",
      dosha: "Kapha & Pitta Balancing",
      price: 32,
      rating: 5.0,
      reviewsCount: 62,
      image: "/images/ayurvedic-tea.jpg",
      volume: "100g / 3.5 oz Loose Leaf",
      tagline: "Ancient Nootropic & Heart-Opening Brew",
      shortDesc: "A sun-dried blend of Rama, Krishna, and Vana Tulsi combined with wildcrafted Brahmi (Gotu Kola), whole green cardamom pods, and Ceylon cinnamon bark.",
      keyIngredients: [
        { name: "Tri-Tulsi Blend", benefit: "Respiratory defense & immune strengthening" },
        { name: "Wildcrafted Brahmi", benefit: "Enhances memory, meditation & mental clarity" },
        { name: "Green Cardamom & Cinnamon", benefit: "Warms circulation and aids gentle digestion" }
      ],
      ritualSteps: [
        "Scoop 1 teaspoon of loose herbal tea into your favorite pot or infuser.",
        "Pour 200ml boiling spring water (95°C) and cover.",
        "Steep for 5-7 minutes while setting an intention for your day.",
        "Sip slowly in quiet mindfulness."
      ]
    },
    {
      id: "kansa-wand-facial-sculptor",
      title: "Handcrafted Bronze Kansa Wand",
      category: "Wellness Rituals",
      dosha: "All Doshas (Deep Detox)",
      price: 56,
      rating: 4.9,
      reviewsCount: 54,
      image: "/images/kansa-wand.jpg",
      volume: "Handcarved Bronze & Teak Wood",
      tagline: "Sacred Ayurvedic Healing Metal for Facial Lymphatic Drainage",
      shortDesc: "Known as India's healing metal (copper & tin alloy), the Kansa wand naturally balances skin pH, reduces acidity, releases jaw tension, and unblocks Marma energy points.",
      keyIngredients: [
        { name: "Pure Kansa Metal Dome", benefit: "Alkalizes skin pH and draws out toxic heat" },
        { name: "Sustainably Harvested Teak Handle", benefit: "Ergonomic grip for smooth gliding pressure" }
      ],
      ritualSteps: [
        "Apply 4-5 drops of Kumkumadi oil to face and neck as a gliding medium.",
        "Gently massage forehead in figure-eight patterns for 2 minutes.",
        "Trace jawline from chin to earlobe to relieve lymphatic stagnation.",
        "Wipe wand clean with soft linen after ritual."
      ]
    },
    {
      id: "mysore-sandalwood-rose-mist",
      title: "Mysore Sandalwood & Rose Hydrosol",
      category: "Facial Care",
      dosha: "Pitta & Vata Soothing",
      price: 38,
      rating: 5.0,
      reviewsCount: 29,
      image: "/images/sandalwood-mist.jpg",
      volume: "100ml / 3.4 fl oz",
      tagline: "Instant Cooling Hydration & Aura Purification",
      shortDesc: "Distilled from wild ethically harvested Mysore Chandan and Indian Damask Rose. A sublime botanical mist that tones pores, reduces internal heat, and pacifies irritated skin.",
      keyIngredients: [
        { name: "Pure Mysore Sandalwood (Chandan)", benefit: "Deeply cools pitta heat and balances sebum" },
        { name: "Kashmiri Rose Hydrosol (Gulabjal)", benefit: "Softens cellular tissue and restores dewiness" },
        { name: "Aloe Vera Leaf Juice", benefit: "Soothes sun-exposed and sensitive skin barriers" }
      ],
      ritualSteps: [
        "Close eyes and mist generously over face and neck before applying oils.",
        "Use as a mid-day refresher during long screen hours or hot climates.",
        "Inhale deeply to invite heart-centered serenity."
      ]
    },
    {
      id: "natura-botanical-lotion",
      title: "Natura Hydrating Daily Botanical Lotion",
      category: "Body Rituals",
      dosha: "Tridoshic",
      price: 42,
      rating: 4.8,
      reviewsCount: 39,
      image: "/images/natura-skincare.jpg",
      volume: "200ml / 6.8 fl oz",
      tagline: "Lavender, Aloe & Organic Cold-Pressed Oils",
      shortDesc: "A lightweight, velvety Ayurvedic body moisturizer formulated with soothing lavender essential oils, aloe vera, and cold-pressed botanical seeds.",
      keyIngredients: [
        { name: "Cold-Pressed Sesame & Jojoba Oil", benefit: "Penetrates all 7 layers of Dhatus (tissues)" },
        { name: "Organic Lavender & Chamomile", benefit: "Calms nervous system and softens dry skin" },
        { name: "Centella Asiatica (Gotu Kola)", benefit: "Strengthens skin collagen and elasticity" }
      ],
      ritualSteps: [
        "Warm lotion between palms immediately after a warm bath or shower.",
        "Massage in long strokes along limbs and circular strokes around joints (Abhyanga).",
        "Allow 2 minutes to fully absorb."
      ]
    }
  ],

  // Interactive Dosha Assessment Data
  doshaQuiz: {
    title: "Discover Your Ayurvedic Dosha",
    subtitle: "Find the personalized botanical formulas tailored to your mind-body constitution.",
    questions: [
      {
        id: "skin",
        question: "How does your skin typically feel?",
        options: [
          { label: "Dry, rough, or cool to the touch", dosha: "Vata" },
          { label: "Sensitive, prone to redness or breakouts", dosha: "Pitta" },
          { label: "Oily, smooth, thick, and well-hydrated", dosha: "Kapha" }
        ]
      },
      {
        id: "mind",
        question: "When under stress, your first reaction is:",
        options: [
          { label: "Anxiety, restlessness, overthinking", dosha: "Vata" },
          { label: "Irritability, impatience, intense focus", dosha: "Pitta" },
          { label: "Withdrawing, sluggishness, resistance to change", dosha: "Kapha" }
        ]
      },
      {
        id: "energy",
        question: "Your daily energy pattern is:",
        options: [
          { label: "Comes in bursts, easily fatigued", dosha: "Vata" },
          { label: "Strong, ambitious, consistent drive", dosha: "Pitta" },
          { label: "Slow to start, steady and enduring", dosha: "Kapha" }
        ]
      }
    ],
    results: {
      Vata: {
        title: "Vata Constitution (Air & Ether)",
        description: "You are creative, intuitive, and quick-minded. When out of balance, you experience dryness, restless sleep, and anxiety.",
        recommendedProductIds: ["kumkumadi-saffron-oil", "ashwagandha-vitality-elixir"],
        routineAdvice: "Ground yourself with warm Abhyanga massage, nourishing herbal oils, and restorative sleep."
      },
      Pitta: {
        title: "Pitta Constitution (Fire & Water)",
        description: "You are sharp, passionate, and visionary. When out of balance, you experience skin inflammation, overheating, and stress.",
        recommendedProductIds: ["mysore-sandalwood-rose-mist", "tulsi-brahmi-herbal-tea"],
        routineAdvice: "Cool your system with floral hydrosols, calming meditation teas, and soothing Kansa wand rituals."
      },
      Kapha: {
        title: "Kapha Constitution (Earth & Water)",
        description: "You are calm, grounded, loyal, and nurturing. When out of balance, you experience sluggishness, stagnation, and heavy skin.",
        recommendedProductIds: ["kansa-wand-facial-sculptor", "tulsi-brahmi-herbal-tea"],
        routineAdvice: "Invigorate your circulation with stimulating lymphatic drainage, active herbal spices, and deep cleansing."
      }
    }
  },

  process: [
    {
      step: 1,
      icon: "MessageCircle",
      title: "1. Nadi & Prakriti",
      description: "I assess your unique baseline constitution, dosha imbalances & digestive fire (Agni)."
    },
    {
      step: 2,
      icon: "ClipboardList",
      title: "2. Dinacharya Plan",
      description: "I design your personalized daily morning, nutritional, and herbal routine."
    },
    {
      step: 3,
      icon: "Pencil",
      title: "3. Herb Compounding",
      description: "I craft and blend organic wild botanicals, adaptogens, and infused oils."
    },
    {
      step: 4,
      icon: "Laptop",
      title: "4. Sacred Rituals",
      description: "You integrate Marma massage, herbal teas, and lymphatic drainage rituals."
    },
    {
      step: 5,
      icon: "Rocket",
      title: "5. Ojas Vitality",
      description: "We evaluate your progress, restore deep radiance, and sustain inner harmony."
    }
  ],

  projects: [
    {
      id: "vata-sleep-restoration",
      title: "Vata Sleep & Nervous System Healing",
      category: "Herbal Medicine Case Study",
      image: "/images/salt-stone.jpg",
      client: "Elena R. — Chronic Insomnia & Vata Imbalance",
      year: "2024",
      summary: "A 12-week clinical Ayurvedic protocol combining spagyric Ashwagandha root tincture, warm Brahmi scalp Abhyanga, and evening Golden Milk rituals to cure chronic sleep fragmentation.",
      deliverables: ["Nadi Pulse Assessment", "Custom Ashwagandha Elixir", "Brahmi Head Oil (Shiro Abhyanga)", "Vata Dinacharya Routine"],
      challenge: "High Vata aggravation causing racing nighttime thoughts, hyper-cortisol spikes at 3 AM, and severe tissue dehydration.",
      solution: "Grounding warm herbal oil massage, unctuous adaptogens, and calming evening Pranayama breathwork to restore deep circadian REM sleep."
    },
    {
      id: "pitta-skin-alchemy",
      title: "Pitta Saffron & Inflammatory Skin Healing",
      category: "Facial Alchemy Case Study",
      image: "/images/blossom-studio.jpg",
      client: "Maya S. — Hormonal Acne & Pitta Heat",
      year: "2024",
      summary: "Complete reversal of reactive skin inflammation using 26-herb Kumkumadi Saffron oil, cooling Mysore Sandalwood hydrosol, and Pitta-pacifying anti-inflammatory nutrition.",
      deliverables: ["Kumkumadi Saffron Infusion", "Mysore Chandan Hydrosol", "Pitta-Cooling Nutritional Blueprint", "Bronze Kansa Sculpting"],
      challenge: "Excess Pitta heat in the blood tissue (Rakta Dhatu) manifesting as redness, rosacea, and reactive breakouts.",
      solution: "Cooled internal liver and blood fire through bitter herbs and pure Kashmiri saffron extract, restoring a radiant, calm skin barrier."
    },
    {
      id: "kapha-metabolic-agni",
      title: "Kapha Agni & Lymphatic Revival",
      category: "Detoxification Case Study",
      image: "/images/natura-skincare.jpg",
      client: "David K. — Sluggish Metabolism & Stagnation",
      year: "2023",
      summary: "Revitalizing metabolic fire and lymphatic flow through daily Bronze Kansa wand massage, Tulsi Brahmi digestive tea, and dry herbal powder body scrubs (Udvartana).",
      deliverables: ["Triphala Detox Protocol", "Tulsi Brahmi Agni Infusion", "Bronze Kansa Lymphatic Drainage", "Udvartana Herbal Scrub"],
      challenge: "Sluggish digestive fire (Mandaagni), heavy water retention, and mental lethargy from Kapha accumulation.",
      solution: "Stimulated lymphatic channels with Kansa metal and warming herbal spices, boosting metabolism by 40%."
    },
    {
      id: "calm-sanctuary-retreat",
      title: "Holistic Sanctuary & Herbal Apothecary",
      category: "Ayurvedic Retreat Case Study",
      image: "/images/calm-space.jpg",
      client: "Calm Space Ayurvedic Retreat Center",
      year: "2023",
      summary: "End-to-end design of an authentic Ayurvedic apothecary pantry, treatment rooms, and seasonal Ritucharya detox curriculum for a 20-bed holistic healing sanctuary.",
      deliverables: ["Herbal Dispensary Architecture", "Abhyanga Treatment Protocol", "Seasonal Ritucharya Detox Manual", "Vaidya Staff Training"],
      challenge: "Translating ancient Vedic temple medicine into a serene modern sanctuary without losing therapeutic authenticity.",
      solution: "Built a sacred healing environment with copper distillation stills, warm herbal oil stations, and meditative soundscapes."
    }
  ],

  stats: [
    {
      icon: "Smile",
      value: "500+",
      label: "Dosha Consultations",
      numeric: 500
    },
    {
      icon: "FolderOpen",
      value: "1,200+",
      label: "Formulations Compounded",
      numeric: 1200
    },
    {
      icon: "Coffee",
      value: "8+",
      label: "Years Ayurvedic Practice",
      numeric: 8
    },
    {
      icon: "Star",
      value: "99%",
      label: "Patient Satisfaction",
      numeric: 99
    }
  ],

  testimonials: [
    {
      id: 1,
      quote: "Aumveda's Kumkumadi miracle oil and personalized Vata herbal protocol completely healed my chronic fatigue and skin dryness. Their Ayurvedic intuition and deep herbal knowledge are extraordinary.",
      author: "Dr. Ananya Sharma",
      role: "Integrative Physician & Yoga Acharya",
      avatar: "/images/sarah-johnson.jpg",
      rating: 5
    },
    {
      id: 2,
      quote: "After years of dealing with digestive distress and high Pitta heat, Aumveda's custom herbal tincture and daily Dinacharya routine brought me back to effortless vitality within weeks.",
      author: "Sarah Johnson",
      role: "Founder, Blossom Botanical Sanctuary",
      avatar: "/images/sarah-johnson.jpg",
      rating: 5
    },
    {
      id: 3,
      quote: "The bronze Kansa wand and Sandalwood hydrosol ritual has become the most sacred part of my morning. Aumveda's formulations are pure medicinal poetry.",
      author: "Elena Rostova",
      role: "Holistic Wellness Practitioner",
      avatar: "/images/sarah-johnson.jpg",
      rating: 5
    }
  ],

  navLinks: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Offerings", href: "#services" },
    { label: "Process", href: "#process" },
    { label: "Case Studies", href: "#projects" },
    { label: "Formulations", href: "#wellness" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Consultation", href: "#contact" }
  ]
};
