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
    },
    {
      id: "bhringraj-neem-hair-taila",
      title: "Bhringraj & Neem Rejuvenating Hair Taila",
      category: "Hair Care",
      dosha: "Pitta & Vata Pacifying",
      price: 46,
      rating: 4.9,
      reviewsCount: 41,
      image: "/images/salt-stone.jpg",
      volume: "100ml / 3.4 fl oz",
      tagline: "The King of Hair Therapy for Scalp Vitality & Follicle Strength",
      shortDesc: "Ancient herbal scalp oil brewed with wild Bhringraj (Eclipta Alba), detoxifying Neem, Amla, and organic sesame seed oil to promote thick growth and reduce premature graying.",
      keyIngredients: [
        { name: "Organic Bhringraj Herb", benefit: "Known as 'King of Hair' to stimulate follicle growth" },
        { name: "Raw Himalayan Neem", benefit: "Purifies scalp, eliminates dandruff & soothes itchiness" },
        { name: "Wild Indian Gooseberry (Amla)", benefit: "Rich in Vitamin C & antioxidants to darken & strengthen root core" }
      ],
      ritualSteps: [
        "Warm 1 tablespoon of oil by placing bottle in warm water for 3 minutes.",
        "Section hair and massage gently into scalp using circular fingertip motions (Shiro Abhyanga).",
        "Leave on for at least 45 minutes or overnight before washing with mild herbal cleanser."
      ]
    },
    {
      id: "triphala-digestive-churna",
      title: "Triphala Organic Detox & Cleansing Churna",
      category: "Herbal Remedies",
      dosha: "Tridoshic (Vata, Pitta, Kapha)",
      price: 36,
      rating: 5.0,
      reviewsCount: 58,
      image: "/images/ayurvedic-tea.jpg",
      volume: "150g / 5.3 oz Powder",
      tagline: "The Sovereign Three-Fruit Colon & Metabolism Cleanser",
      shortDesc: "The revered cornerstone of Ayurvedic herbalism. Equal parts Amalaki, Bibhitaki, and Haritaki to cleanse the digestive tract, ignite Agni, and gently eliminate cellular toxins (Ama).",
      keyIngredients: [
        { name: "Amalaki (Emblica Officinalis)", benefit: "Cools Pitta, builds immunity & regenerates tissues" },
        { name: "Bibhitaki (Terminalia Bellirica)", benefit: "Balances Kapha, clears mucus & fortifies lungs" },
        { name: "Haritaki (Terminalia Chebula)", benefit: "Pacifies Vata, regulates bowel elimination & clears gut" }
      ],
      ritualSteps: [
        "Mix 1/2 teaspoon of Triphala powder into a cup of warm water.",
        "Let sit for 5 minutes, then drink before bedtime on an empty stomach.",
        "Follow with a small sip of plain warm water."
      ]
    },
    {
      id: "chyawanprash-ojas-rasayana",
      title: "Chyawanprash Sacred Ojas Rejuvenating Jam",
      category: "Superfoods & Rasayanas",
      dosha: "Tridoshic Vitality Booster",
      price: 52,
      rating: 5.0,
      reviewsCount: 73,
      image: "/images/ashwagandha-elixir.jpg",
      volume: "250g / 8.8 oz Jar",
      tagline: "5,000-Year-Old Herbal Rasayana for Immune & Cellular Longevity",
      shortDesc: "Hand-cooked in wild raw honey, Desi A2 Ghee, and fresh organic Amalaki fruits combined with 40 Ayurvedic herbs including Cardamom, Saffron, and Long Pepper.",
      keyIngredients: [
        { name: "Fresh Amla Fruit Base", benefit: "Unmatched natural Vitamin C concentrate for cellular immunity" },
        { name: "Grass-Fed Cultured A2 Ghee", benefit: "Yogavahi vehicle delivering herbs deep into body tissues" },
        { name: "Raw Himalayan Forest Honey", benefit: "Natural catalytic carrier (Anupana) for vital energy" }
      ],
      ritualSteps: [
        "Take 1 rounded teaspoon (10g) daily in the morning.",
        "Eat directly off spoon or dissolve into warm organic milk or herbal tea.",
        "Savor the 5 distinct Ayurvedic tastes (Rasa) as it warms your chest."
      ]
    },
    {
      id: "ubtan-turmeric-face-scrub",
      title: "Ubtan Golden Turmeric & Chickpea Exfoliant",
      category: "Facial Care",
      dosha: "Kapha & Pitta Balancing",
      price: 38,
      rating: 4.8,
      reviewsCount: 33,
      image: "/images/kumkumadi-oil.jpg",
      volume: "100g / 3.5 oz Powder",
      tagline: "Traditional Royal Wedding Facial Polisher & Pore Purifier",
      shortDesc: "A sun-dried herbal face mask and micro-exfoliant crafted from heirloom Wild Turmeric (Kasturi Manjal), organic chickpea flour, vetiver root, and fragrant Kashmiri rose petals.",
      keyIngredients: [
        { name: "Kasturi Wild Turmeric", benefit: "Non-staining natural antibacterial agent for clear skin" },
        { name: "Organic Chickpea Powder (Besan)", benefit: "Gently lifts excess oils and dead skin cells" },
        { name: "Wild Vetiver Root (Khus)", benefit: "Tightens enlarged pores and imparts earthy calming scent" }
      ],
      ritualSteps: [
        "Mix 1 tablespoon of Ubtan powder with Rose Water (for Pitta) or Raw Milk (for Vata).",
        "Form a smooth paste and spread evenly over face avoiding eye contours.",
        "Allow to dry for 10 minutes, then scrub gently in circular upward motions and rinse."
      ]
    },
    {
      id: "shatavari-hormonal-elixir",
      title: "Shatavari & Rose Divine Feminine Elixir",
      category: "Herbal Remedies",
      dosha: "Vata & Pitta Balancing",
      price: 48,
      rating: 4.9,
      reviewsCount: 45,
      image: "/images/blossom-studio.jpg",
      volume: "50ml / 1.7 fl oz",
      tagline: "Sacred Adaptogen for Endocrine Balance, Grace & Fluid Renewal",
      shortDesc: "Known as 'She Who Possesses a Hundred Husbands', Shatavari (Asparagus Racemosus) root extract infused with Damask Rose and Cardamom for female hormonal harmony and emotional grounding.",
      keyIngredients: [
        { name: "Organic Shatavari Root", benefit: "Nourishes reproductive tissues, balances hormones & restores fluid balance" },
        { name: "Indian Damask Rose Petals", benefit: "Soothes heart chakra, eases emotional heat & uplifts mood" },
        { name: "Organic Shatapushpa (Fennel)", benefit: "Cools digestive heat and relieves abdominal tightness" }
      ],
      ritualSteps: [
        "Take 25-30 drops in warm almond milk or water morning and evening.",
        "Pause and take 3 deep belly breaths to connect with intuitive inner calm."
      ]
    },
    {
      id: "jasmine-vetiver-bath-soak",
      title: "Sacred Jasmine & Vetiver Aura Bath Salts",
      category: "Body Rituals",
      dosha: "Tridoshic Aura Purifier",
      price: 40,
      rating: 5.0,
      reviewsCount: 27,
      image: "/images/calm-space.jpg",
      volume: "350g / 12.3 oz",
      tagline: "Himalayan Pink Salt, Sacred Jasmine & Grounding Vetiver Root",
      shortDesc: "Immerse your body in pure mineral bath salts harvested from Himalayan pink crystal deposits, infused with nocturnal Jasmine blossom essential oils and grounding Vetiver grass roots.",
      keyIngredients: [
        { name: "Himalayan Pink Salt Crystals", benefit: "Detoxifies bio-magnetic field and relaxes tight muscles" },
        { name: "Pure Night-Blooming Jasmine", benefit: "Uplifts emotional aura and dissolves nervous stress" },
        { name: "Wild Vetiver Root Essential Oil", benefit: "Grounds erratic Vata air energy and calms hyperactive thoughts" }
      ],
      ritualSteps: [
        "Add 3-4 generous handfuls into running warm bath water.",
        "Soak for 20 minutes while focusing on release of accumulated physical stress.",
        "Rinse under lukewarm shower and pat skin dry."
      ]
    },
    {
      id: "copper-tongue-scraper-set",
      title: "Handcrafted Copper Tongue Scraper & Oral Kit",
      category: "Oral & Nasal Care",
      dosha: "Tridoshic (Daily Ama Cleansing)",
      price: 24,
      rating: 5.0,
      reviewsCount: 89,
      image: "/images/kansa-wand.jpg",
      volume: "Pure 100% Antimicrobial Copper",
      tagline: "The Essential Morning Jihva Nirlekhana Hygiene Tool",
      shortDesc: "Traditional curved pure copper tongue scraper designed to remove overnight metabolic waste (Ama), eliminate bacteria, stimulate digestive organs, and refresh taste buds.",
      keyIngredients: [
        { name: "100% Pure Virgin Copper", benefit: "Naturally antibacterial metal that destroys oral pathogens on contact" },
        { name: "Ergonomic Flex Handles", benefit: "Contoured grip for comfortable pressure control without gagging" }
      ],
      ritualSteps: [
        "Perform first thing upon waking before drinking water or brushing teeth.",
        "Extend tongue and place scraper as far back as comfortable.",
        "Gently pull forward 5-7 times, rinsing scraper under warm water between strokes."
      ]
    },
    {
      id: "anu-tailam-nasal-drops",
      title: "Anu Tailam Medicated Nasal Drops",
      category: "Oral & Nasal Care",
      dosha: "Kapha & Vata Balancing",
      price: 28,
      rating: 4.9,
      reviewsCount: 64,
      image: "/images/ashwagandha-elixir.jpg",
      volume: "30ml / 1.0 fl oz",
      tagline: "Classical Nasya Formulation for Sinus, Mental Clarity & Headache Relief",
      shortDesc: "Formulated with 28 Ayurvedic botanicals including Sesame Oil, Goat Milk, Sacred Lotus, Sandalwood, and Bilva. Clears sinus channels (Pranavaha Srotas) and sharpens sensory perception.",
      keyIngredients: [
        { name: "Medicated Sesame Taila Base", benefit: "Lubricates delicate nasal mucosa and protects against airborne allergens" },
        { name: "Kashmiri Sandalwood & Lotus", benefit: "Cools cranial heat and calms sinus pressure headaches" },
        { name: "Wild Indian Licorice (Yasthimadhu)", benefit: "Soothes throat tissue and clears vocal cord congestion" }
      ],
      ritualSteps: [
        "Lie flat on back with head tilted back slightly.",
        "Instill 2-3 warm drops into each nostril in the morning.",
        "Inhale gently and massage sides of nose upwards toward forehead."
      ]
    },
    {
      id: "sambrani-dhoop-incense-cones",
      title: "Sacred Sambrani & Frankincense Dhoop Cones",
      category: "Incense & Aromatherapy",
      dosha: "Space & Aura Purifier",
      price: 30,
      rating: 5.0,
      reviewsCount: 52,
      image: "/images/calm-space.jpg",
      volume: "24 Handmade Charcoal-Free Cones",
      tagline: "Temple Resins, Benzoin & Desi Cow Ghee Aromatherapy",
      shortDesc: "Hand-pressed dhoop cones crafted from pure Himalayan Sambrani resin (Benzoin), Boswellia Frankincense, Guggulu, dried Rose petals, and A2 Ghee. Clears stagnant energy and deepens meditation.",
      keyIngredients: [
        { name: "Pure Himalayan Sambrani Resin", benefit: "Purifies indoor environment and removes heavy emotional stagnant energy" },
        { name: "Sacred Guggulu Resin", benefit: "Calms erratic Vata air energy and induces meditative tranquility" }
      ],
      ritualSteps: [
        "Light tip of cone until flame catches, then gently blow out flame.",
        "Place on heat-resistant brass or clay holder.",
        "Allow aromatic smoke to waft through living space during meditation or twilight hours."
      ]
    },
    {
      id: "kansa-foot-marma-bowl",
      title: "Bronze Kansa Foot & Marma Detox Bowl",
      category: "Kansa & Copper Tools",
      dosha: "Pitta & Vata Cooling",
      price: 64,
      rating: 5.0,
      reviewsCount: 47,
      image: "/images/salt-stone.jpg",
      volume: "Pure Kansa Dome (Copper & Tin Alloy)",
      tagline: "Sacred Padabhyanga Foot Massage Metal for Heat Release",
      shortDesc: "Hand-hammered bronze Kansa foot bowl. Massaging the soles of feet (Padabhyanga) draws out excess internal Pitta heat, relieves eye strain, relaxes exhausted muscles, and induces deep sleep.",
      keyIngredients: [
        { name: "Sacred Kansa Metal Alloy", benefit: "Restores natural body alkalinity through foot sole Marma points" }
      ],
      ritualSteps: [
        "Apply 1-2 teaspoons of warm Dhanwantharam or Ghee oil to soles of feet.",
        "Gently rub Kansa bowl dome in circular motions over heels, arches, and toes for 15 minutes.",
        "Notice the dark toxin oxidation drawing out excess heat, then wipe feet clean with warm towel."
      ]
    },
    {
      id: "gotu-kola-brain-infusion",
      title: "Gotu Kola & Shankhpushpi Memory Tea",
      category: "Herbal Infusions & Teas",
      dosha: "Pitta & Vata Cognitive Support",
      price: 34,
      rating: 4.9,
      reviewsCount: 38,
      image: "/images/ayurvedic-tea.jpg",
      volume: "100g / 3.5 oz Loose Tea",
      tagline: "Nootropic Ayurvedic Mind & Memory Tonic Brew",
      shortDesc: "A sun-dried herbal synergy of organic Gotu Kola, Shankhpushpi flowers, Jyotishmati seeds, and Ceylon Cinnamon. Enhances focus, calms exam/work anxiety, and aids neural plasticity.",
      keyIngredients: [
        { name: "Organic Shankhpushpi Flowers", benefit: "Revered Nootropic herb for memory recall and mental endurance" },
        { name: "Gotu Kola (Centella Asiatica)", benefit: "Balances brain hemispheres and improves micro-vascular circulation" },
        { name: "Celastrus Seeds (Jyotishmati)", benefit: "Known as 'Intellect Tree' to sharpen cognitive processing speed" }
      ],
      ritualSteps: [
        "Steep 1 rounded teaspoon in boiling water for 6-8 minutes.",
        "Sip during morning study or intense creative work hours."
      ]
    },
    {
      id: "panchakarma-home-detox-kit",
      title: "Panchakarma Home Seasonal Detox Box",
      category: "Spiritual Ritual Kits",
      dosha: "Complete 7-Day Tridoshic Reset",
      price: 120,
      rating: 5.0,
      reviewsCount: 31,
      image: "/images/cta-desk.jpg",
      volume: "Curated 7-Day Protocol Box",
      tagline: "Complete Guided At-Home Panchakarma Rejuvenation Package",
      shortDesc: "A comprehensive 7-day Ayurvedic detox box containing Organic Kitchari Grain Blend, Triphala Powder, Medicated Ghee, Abhyanga Oil, Copper Scraper, and a 20-Page Step-by-Step Vaidya Protocol Manual.",
      keyIngredients: [
        { name: "Organic Mung & Basmati Kitchari", benefit: "Monodiet staple that rests the digestive tract while sustaining energy" },
        { name: "Medicated Herbal Ghee (Snehana)", benefit: "Binds fat-soluble Ama toxins in deep tissues for elimination" }
      ],
      ritualSteps: [
        "Follow the enclosed 7-day Vaidya manual for daily Kitchari meals, morning oil pulling, evening Triphala, and gentle sweat therapy."
      ]
    },
    {
      id: "kumkumadi-brightening-night-cream",
      title: "Kumkumadi Saffron & Lotus Radiance Night Cream",
      category: "Facial Care",
      dosha: "Tridoshic Rejuvenation",
      price: 74,
      rating: 5.0,
      reviewsCount: 56,
      image: "/images/kumkumadi-oil.jpg",
      volume: "50g / 1.7 oz Jar",
      tagline: "Ultra-Rich Botanical Cellular Renewal Cream",
      shortDesc: "Decadent whipped night cream combining 100% Kashmiri Kumkuma Saffron, Sacred Blue Lotus, Shata Dhauta Ghrita (100-times washed Ghee), and Rosehip seed oil to erase dark spots overnight.",
      keyIngredients: [
        { name: "Kashmiri Saffron (Kumkuma)", benefit: "Brightens dull skin tone and reduces hyperpigmentation" },
        { name: "Shata Dhauta Ghrita (Washed Ghee)", benefit: "Ancient 100-step purified ghee that penetrates all skin layers" },
        { name: "Sacred Blue Lotus Extract", benefit: "Locks in cellular moisture barrier and promotes smooth elasticity" }
      ],
      ritualSteps: [
        "Warm a pea-sized portion between fingertips.",
        "Gently smooth over face and neck in upward sweeping motions after cleansing and misting."
      ]
    },
    {
      id: "abhyanga-warm-sesame-body-oil",
      title: "Dhanwantharam Warm Abhyanga Body Oil",
      category: "Body Rituals",
      dosha: "Vata & Kapha Pacifying",
      price: 45,
      rating: 4.9,
      reviewsCount: 68,
      image: "/images/natura-skincare.jpg",
      volume: "250ml / 8.5 fl oz",
      tagline: "Classical 28-Herb Medicated Body Massage Oil",
      shortDesc: "Formulated according to the classical Ashtanga Hrudaya text. 28 herbs including Bala root, Ashwagandha, Sesame Taila, and Dashamula roots. Strengthens muscles, bones, and joints.",
      keyIngredients: [
        { name: "Organic Bala Root (Sida Cordifolia)", benefit: "Gives strength (Bala) to muscle tissue, nerves, and joints" },
        { name: "Dashamula (Ten Sacred Roots)", benefit: "Calms aggravated Vata wind and relieves body soreness" }
      ],
      ritualSteps: [
        "Place oil bottle in hot water bath for 5 minutes until pleasantly warm.",
        "Massage generously over whole body in long strokes over bones and circular strokes around joints.",
        "Wait 15-20 minutes before taking a warm bath or shower."
      ]
    },
    {
      id: "shata-dhauta-ghrita-family-balm",
      title: "Shata Dhauta Ghrita 100-Washed Ghee Balm",
      category: "Baby & Family Rituals",
      dosha: "Tridoshic Ultra-Pure Barrier",
      price: 58,
      rating: 5.0,
      reviewsCount: 77,
      image: "/images/natura-skincare.jpg",
      volume: "100g / 3.5 oz Glass Jar",
      tagline: "100-Times Copper Water Washed Ghee Rejuvenation Cream",
      shortDesc: "Hand-whipped according to the classical Charaka Samhita. Pure Desi A2 cow ghee washed 100 times in copper vessels with purified spring water until it transforms into a cooling, velvety soothing cream.",
      keyIngredients: [
        { name: "100-Times Washed A2 Ghee", benefit: "Deeply penetrates through all 7 layers of Dhatus to cool inflammation" },
        { name: "Infused Copper Trace Minerals", benefit: "Restores damaged tissue barrier, diaper rash & severe eczema" }
      ],
      ritualSteps: [
        "Smooth a thin layer over irritated skin, dry patches, or baby bottom.",
        "Safe for sensitive skin, infants, mothers, and mature skin barriers."
      ]
    },
    {
      id: "tulsi-holy-basil-tincture",
      title: "Sacred Tulsi Organic Adaptogenic Tincture",
      category: "Elixirs & Tinctures",
      dosha: "Kapha & Vata Respiratory Defense",
      price: 38,
      rating: 4.9,
      reviewsCount: 62,
      image: "/images/ashwagandha-elixir.jpg",
      volume: "50ml / 1.7 fl oz",
      tagline: "Triple Tulsi Quadruple Spagyric Extraction",
      shortDesc: "A potent spagyric extraction of Rama, Krishna, and Vana Holy Basil leaves. Clears brain fog, fortifies respiratory Prana channels, and acts as an emotional armor against daily stress.",
      keyIngredients: [
        { name: "Organic Rama & Krishna Tulsi", benefit: "Enhances oxygen uptake, modulates cortisol & lifts depression" },
        { name: "Wild Vana Tulsi", benefit: "Strengthens lungs and protects against environmental toxins" }
      ],
      ritualSteps: [
        "Take 20-30 drops in warm water or directly under tongue twice daily.",
        "Pause to inhale the sacred herbal aroma."
      ]
    },
    {
      id: "copper-hammered-water-pitcher",
      title: "Pure Copper Hammered Tamra Jal Pitcher",
      category: "Copper Hydration & Vessels",
      dosha: "Alkalizing Tamra Jal Hydration",
      price: 68,
      rating: 5.0,
      reviewsCount: 94,
      image: "/images/salt-stone.jpg",
      volume: "1.5 Liter Handcrafted Vessel",
      tagline: "Ancient Ayurvedic Tamra Jal Copper Water Charging Pitcher",
      shortDesc: "Hand-hammered pure heavy-gauge copper jug. Storing drinking water overnight in copper (Tamra Jal) naturally alkalizes water pH, releases trace copper minerals, and destroys harmful pathogens.",
      keyIngredients: [
        { name: "100% Pure Virgin Copper", benefit: "Alkalizes water pH and infuses essential trace copper ions for Agni" }
      ],
      ritualSteps: [
        "Fill pitcher with fresh filtered water before bed.",
        "Allow water to charge overnight for 6-8 hours.",
        "Drink 1-2 glasses first thing in the morning on an empty stomach to ignite digestion."
      ]
    },
    {
      id: "mysore-sandalwood-attar",
      title: "Pure Mysore Sandalwood & Rose Botanical Attar",
      category: "Sacred Oils & Attars",
      dosha: "Pitta Cooling & Aura Elevating",
      price: 85,
      rating: 5.0,
      reviewsCount: 43,
      image: "/images/sandalwood-mist.jpg",
      volume: "10ml Concentrated Perfume Oil",
      tagline: "Classical Hydro-Distilled Natural Anointing Perfume",
      shortDesc: "Artisanal natural attar hydro-distilled in traditional copper stills (Deg & Bhapka). Pure Mysore Sandalwood heartwood oil infused with Indian Damask Rose. 100% alcohol-free and sacred.",
      keyIngredients: [
        { name: "Ethical Mysore Sandalwood Oil", benefit: "Cools mental heat, lowers heart rate & grounds Pitta fire" },
        { name: "Kashmiri Damask Rose Essence", benefit: "Opens the Heart Chakra (Anahata) and instills feelings of unconditional love" }
      ],
      ritualSteps: [
        "Apply a tiny drop to pulse points (wrists, neck, behind ears, and center of chest).",
        "Inhale deeply during prayer, yoga, or moments of sacred reflection."
      ]
    },
    {
      id: "moringa-superfood-powder",
      title: "Organic Himalayan Moringa Leaf Superfood",
      category: "Superfoods & Rasayanas",
      dosha: "Tridoshic Nutrient Rejuvenator",
      price: 32,
      rating: 4.8,
      reviewsCount: 51,
      image: "/images/ayurvedic-tea.jpg",
      volume: "200g / 7.0 oz Powder",
      tagline: "Nature's Miracle Tree - 92 Nutrients & 46 Antioxidants",
      shortDesc: "Shade-dried organic Moringa Oleifera leaves harvested from wild Himalayan foothills. Packed with natural Iron, Calcium, Amino Acids, and Chlorophyll to combat chronic fatigue.",
      keyIngredients: [
        { name: "100% Organic Moringa Leaf", benefit: "Contains 7x Vitamin C of oranges & 4x Calcium of milk for bone & blood strength" }
      ],
      ritualSteps: [
        "Stir 1 teaspoon into morning green smoothies, warm lemon water, or savory soups.",
        "Consume daily to maintain high energy without caffeine jitter."
      ]
    },
    {
      id: "guduchi-immunity-elixir",
      title: "Guduchi Immunity & Blood Cleansing Elixir",
      category: "Elixirs & Tinctures",
      dosha: "Tridoshic Amrita Rejuvenator",
      price: 42,
      rating: 5.0,
      reviewsCount: 39,
      image: "/images/ashwagandha-elixir.jpg",
      volume: "50ml / 1.7 fl oz",
      tagline: "Divine Nectar of Immortality for Deep Cellular Immunity",
      shortDesc: "Spagyric extraction of Guduchi (Tinospora Cordifolia) vine. Known as 'Amrita' (Immortal Nectar), it burns away metabolic toxins (Ama) from blood, liver, and spleen while protecting tissue cells.",
      keyIngredients: [
        { name: "Wild Guduchi Stem Extract", benefit: "Master immune-modulator that normalizes white blood cell activity" },
        { name: "Pippali (Long Pepper)", benefit: "Bio-enhancer that carries Guduchi deep into lymphatic channels" }
      ],
      ritualSteps: [
        "Take 30 drops twice daily in warm water, especially during seasonal weather shifts."
      ]
    },
    {
      id: "brahmi-scalp-rejuvenation-oil",
      title: "Classical Brahmi & Jatamansi Scalp Rejuvenation Oil",
      category: "Hair Care",
      dosha: "Vata & Pitta Cooling",
      price: 44,
      rating: 4.9,
      reviewsCount: 58,
      image: "/images/salt-stone.jpg",
      volume: "100ml / 3.4 fl oz",
      tagline: "Deep Neural Calming & Hair Follicle Nourishing Taila",
      shortDesc: "A cooling Ayurvedic head oil brewed with Brahmi, Jatamansi, Gotu Kola, and Sesame oil. Calms hyperactive brainwaves, relieves tension headaches, and thickens thinning hair roots.",
      keyIngredients: [
        { name: "Organic Brahmi & Gotu Kola", benefit: "Calms central nervous system and increases scalp micro-circulation" },
        { name: "Himalayan Jatamansi", benefit: "Induces deep restful sleep and stops stress-induced hair loss" }
      ],
      ritualSteps: [
        "Warm 1-2 tablespoons of oil.",
        "Massage gently into scalp and crown (Adhipati Marma) for 10 minutes before bed.",
        "Leave overnight for maximum mental calm and follicle nourishment."
      ]
    },
    {
      id: "amla-vitamin-c-hair-mask",
      title: "Organic Amla & Hibiscus Conditioning Hair Mask",
      category: "Hair Care",
      dosha: "Pitta & Kapha Cleansing",
      price: 36,
      rating: 4.8,
      reviewsCount: 46,
      image: "/images/blossom-studio.jpg",
      volume: "150g / 5.3 oz Powder",
      tagline: "Natural Phytoprotein & Vitamin C Scalp Restorer",
      shortDesc: "A sun-dried herbal hair treatment powder combining raw Amla fruit, Red Hibiscus blossoms, Shikakai, and Reetha. Restores hair shine, prevents premature graying, and defines natural curl patterns.",
      keyIngredients: [
        { name: "Raw Himalayan Amla Powder", benefit: "Rich in antioxidants to darken hair shade and prevent roots from thinning" },
        { name: "Red Hibiscus Petals (Japapushpa)", benefit: "Natural mucilage that conditions split ends and smooths frizzy cuticles" }
      ],
      ritualSteps: [
        "Mix 2-3 tablespoons with warm water or Coconut milk to form a thick paste.",
        "Apply from roots to tips, leave for 30 minutes, then rinse thoroughly."
      ]
    },
    {
      id: "shilajit-himalayan-resin",
      title: "Pure Himalayan Gold Grade Shilajit Mineral Resin",
      category: "Superfoods & Rasayanas",
      dosha: "Tridoshic Ojas & Stamina Maximizer",
      price: 88,
      rating: 5.0,
      reviewsCount: 112,
      image: "/images/salt-stone.jpg",
      volume: "30g Pure Resin Jar",
      tagline: "Conqueror of Mountains - 84+ Ionic Minerals & Fulvic Acid",
      shortDesc: "Purified Himalayan Shilajit resin harvested at 18,000+ feet altitude. Rich in Fulvic acid, Humic compounds, and 84+ trace ionic minerals. Boosts cellular ATP energy, testosterone, and stamina.",
      keyIngredients: [
        { name: "100% Pure Purified Gold Shilajit", benefit: "Transports minerals directly into mitochondria for cellular energy and libido" }
      ],
      ritualSteps: [
        "Dissolve a pea-sized portion (approx 300mg) into warm milk, green tea, or warm water.",
        "Drink daily in the morning to feel revitalized stamina and focus."
      ]
    },
    {
      id: "ayurvedic-massage-kansa-wand-set",
      title: "Professional 3-Piece Kansa Wand Face & Body Set",
      category: "Kansa & Copper Tools",
      dosha: "All Doshas (Complete Lymphatic Detox)",
      price: 135,
      rating: 5.0,
      reviewsCount: 61,
      image: "/images/kansa-wand.jpg",
      volume: "Set of 3 Handcarved Kansa Tools",
      tagline: "Facial Sculptor, Body Massager & Foot Detox Bowl Collection",
      shortDesc: "Complete professional Ayurvedic practitioner tool set containing 1 Facial Kansa Sculpting Wand, 1 Medium Body Marma Wand, and 1 Large Foot Detox Bowl crafted from pure bronze Kansa metal and Teak wood.",
      keyIngredients: [
        { name: "Pure Bronze Kansa Metal Alloys", benefit: "Alkalizes body tissue pH, reduces facial acidity, and unblocks Marma energy" }
      ],
      ritualSteps: [
        "Use Facial Wand with Kumkumadi oil for cheekbone sculpting.",
        "Use Body Wand with Dhanwantharam oil along back and shoulders.",
        "Use Foot Bowl for relaxing Padabhyanga foot massage before sleep."
      ]
    }
  ],

  // Interactive Botanical Herb Encyclopedia Data
  botanicalHerbEncyclopedia: [
    {
      id: "ashwagandha",
      sanskritName: "Ashwagandha (अश्वगंधा)",
      botanicalName: "Withania Somnifera",
      commonName: "Indian Ginseng",
      category: "Adaptogen & Rasayana",
      doshaEffect: "Pacifies Vata & Kapha, Balances Pitta in moderation",
      rasa: "Tikta (Bitter), Katu (Pungent), Madhura (Sweet)",
      virya: "Ushna (Warming)",
      vipaka: "Madhura (Sweet)",
      primaryBenefit: "Nervous system strengthening, cortisol modulation & physical stamina",
      description: "Meaning 'Strength of a Horse', Ashwagandha is Ayurveda's supreme adaptogen. It fortifies nervous system resilience, improves sleep quality, and restores vitality without causing over-stimulation.",
      keyPhytochemicals: ["Withanolides", "Sitoindosides", "Alkaloids"]
    },
    {
      id: "shatavari",
      sanskritName: "Shatavari (शतावरी)",
      botanicalName: "Asparagus Racemosus",
      commonName: "Queen of Herbs",
      category: "Rejuvenative & Tonic",
      doshaEffect: "Pacifies Vata & Pitta, May increase Kapha in excess",
      rasa: "Madhura (Sweet), Tikta (Bitter)",
      virya: "Shita (Cooling)",
      vipaka: "Madhura (Sweet)",
      primaryBenefit: "Hormonal balance, tissue hydration & heart-centered emotional nourishment",
      description: "Shatavari is revered for its cooling, moistening, and sweet properties. It deeply nourishes Rasa Dhatu (plasma tissue) and restores vital fluids across all body tissues.",
      keyPhytochemicals: ["Shatavarins", "Steroidal Saponins", "Isoflavones"]
    },
    {
      id: "brahmi",
      sanskritName: "Brahmi / Gotu Kola (ब्राह्मी)",
      botanicalName: "Bacopa Monnieri / Centella Asiatica",
      commonName: "Herb of Grace",
      category: "Medhya Rasayana (Brain Tonic)",
      doshaEffect: "Tridoshic (Balances Vata, Pitta & Kapha)",
      rasa: "Tikta (Bitter), Kashaya (Astringent), Madhura (Sweet)",
      virya: "Shita (Cooling)",
      vipaka: "Madhura (Sweet)",
      primaryBenefit: "Enhances memory, cognitive focus, crown chakra meditation & nervous calm",
      description: "Named after Brahma (creator of universe), Brahmi is the premier Ayurvedic herb for mental clarity. It calms erratic brainwaves, reduces mental fatigue, and improves memory consolidation.",
      keyPhytochemicals: ["Bacosides A & B", "Triterpenoid Saponins", "Flavonoids"]
    },
    {
      id: "triphala",
      sanskritName: "Triphala (त्रिफला)",
      botanicalName: "Amalaki + Bibhitaki + Haritaki",
      commonName: "Three Sacred Fruits",
      category: "Deep Detoxifier & Digestive Agni Balancer",
      doshaEffect: "Tridoshic (Equalized for all constitutions)",
      rasa: "Contains 5 of 6 Tastes (Bitter, Sour, Sweet, Pungent, Astringent)",
      virya: "Anushnasheetala (Neutral / Balanced)",
      vipaka: "Madhura (Sweet)",
      primaryBenefit: "Colon cleansing, gentle detoxification, gut microbiome balance & eye health",
      description: "Triphala is Ayurveda's most universal formulation. It gently tones the digestive tract, removes metabolic wastes (Ama), and strengthens nutrient absorption across all Dhatus.",
      keyPhytochemicals: ["Gallic Acid", "Ellagic Acid", "Chebulinic Acid"]
    },
    {
      id: "kumkuma",
      sanskritName: "Kumkuma / Keshar (कुङ्कुम)",
      botanicalName: "Crocus Sativus",
      commonName: "Kashmiri Saffron",
      category: "Varnya (Complexion Rejuvenator)",
      doshaEffect: "Tridoshic (Harmonizes Vata, Pitta & Kapha)",
      rasa: "Tikta (Bitter), Katu (Pungent)",
      virya: "Ushna (Warming)",
      vipaka: "Madhura (Sweet)",
      primaryBenefit: "Skin hyperpigmentation reduction, radiant glow & emotional mood elevation",
      description: "Red saffron stigmas harvested by hand in Kashmir. Saffron stimulates micro-circulation, purifies blood tissue, and gives skin a golden translucent glow.",
      keyPhytochemicals: ["Crocin", "Crocetin", "Safranal"]
    },
    {
      id: "chandan",
      sanskritName: "Chandan (चन्दन)",
      botanicalName: "Santalum Album",
      commonName: "Mysore Sandalwood",
      category: "Dahaprashamana (Cooling Agent)",
      doshaEffect: "Pacifies Pitta & Vata",
      rasa: "Tikta (Bitter), Madhura (Sweet)",
      virya: "Shita (Cooling)",
      vipaka: "Katu (Pungent)",
      primaryBenefit: "Cooling facial heat, sebum regulation, soothing acne inflammation & meditative aroma",
      description: "Sacred heartwood of Mysore Sandalwood trees. Known for its unmatched cooling, anti-inflammatory, and aromatic calming properties on mind and skin.",
      keyPhytochemicals: ["Alpha-Santalol", "Beta-Santalol", "Santalic Acid"]
    },
    {
      id: "neem",
      sanskritName: "Neem / Nimba (निम्ब)",
      botanicalName: "Azadirachta Indica",
      commonName: "Sacred Neem",
      category: "Raktashodhaka (Blood Purifier)",
      doshaEffect: "Pacifies Pitta & Kapha, May increase Vata",
      rasa: "Tikta (Bitter), Kashaya (Astringent)",
      virya: "Shita (Cooling)",
      vipaka: "Katu (Pungent)",
      primaryBenefit: "Blood purification, scalp acne treatment, antibacterial barrier & liver support",
      description: "Nature's pharmacy tree in India. Neem contains intense bitter compounds that clear skin breakouts, eliminate unwanted scalp microbes, and cool excess liver fire.",
      keyPhytochemicals: ["Nimbin", "Azadirachtin", "Nimbidin"]
    },
    {
      id: "tulsi",
      sanskritName: "Tulsi (तुलसी)",
      botanicalName: "Ocimum Sanctum",
      commonName: "Holy Basil",
      category: "Pranavaha Srotas (Respiratory & Spirit Shield)",
      doshaEffect: "Pacifies Kapha & Vata, May increase Pitta if excessive",
      rasa: "Katu (Pungent), Tikta (Bitter)",
      virya: "Ushna (Warming)",
      vipaka: "Katu (Pungent)",
      primaryBenefit: "Immune fortification, clearing lung congestion, adaptogenic stress defense & spiritual aura",
      description: "Worshipped as a goddess in Indian homes, Holy Basil protects against environmental stressors, opens the lungs, and elevates heart-mind clarity.",
      keyPhytochemicals: ["Eugenol", "Ursolic Acid", "Rosmarinic Acid"]
    },
    {
      id: "shankhpushpi",
      sanskritName: "Shankhpushpi (शंखपुष्पी)",
      botanicalName: "Convolvulus Pluricaulis",
      commonName: "Morning Glory Nootropic",
      category: "Medhya Rasayana (Brain & Memory)",
      doshaEffect: "Tridoshic (Calms Vata & Pitta nervous heat)",
      rasa: "Tikta (Bitter)",
      virya: "Shita (Cooling)",
      vipaka: "Madhura (Sweet)",
      primaryBenefit: "Deep nervous calming, memory retention & combatting mental fatigue",
      description: "Conch-shell shaped white flowers. Shankhpushpi is famous for rejuvenating memory, easing insomnia, and instilling profound mental stillness.",
      keyPhytochemicals: ["Convolvine", "Phytosterols", "Scopoletin"]
    },
    {
      id: "giloy",
      sanskritName: "Guduchi / Giloy (गिलोय)",
      botanicalName: "Tinospora Cordifolia",
      commonName: "Amrita (Amrit / Nectar of Immortality)",
      category: "Rasayana & Immunity",
      doshaEffect: "Tridoshic (Equalizes Vata, Pitta & Kapha)",
      rasa: "Tikta (Bitter), Kashaya (Astringent)",
      virya: "Ushna (Warming)",
      vipaka: "Madhura (Sweet)",
      primaryBenefit: "Autoimmune balance, chronic fever relief, liver detox & Ojas building",
      description: "Known as 'Amrita' (Divine Nectar), Giloy is a supreme immune-modulator that destroys deep-seated Ama toxins without overheating the system.",
      keyPhytochemicals: ["Tinosporide", "Cordifolioside", "Berberine"]
    },
    {
      id: "manjistha",
      sanskritName: "Manjistha (मंजीठ)",
      botanicalName: "Rubia Cordifolia",
      commonName: "Indian Madder Root",
      category: "Raktashodhaka (Blood Cleanser)",
      doshaEffect: "Pacifies Pitta & Kapha",
      rasa: "Tikta (Bitter), Kashaya (Astringent), Madhura (Sweet)",
      virya: "Shita (Cooling)",
      vipaka: "Katu (Pungent)",
      primaryBenefit: "Lymphatic drainage, hyperpigmentation clearing & liver-blood detox",
      description: "Deep red root. Manjistha is Ayurveda's supreme lymphatic cleanser. It dissolves stagnant fluid, purifies blood tissue (Rakta Dhatu), and clears stubborn blemishes.",
      keyPhytochemicals: ["Purpurin", "Alizarin", "Anthraquinones"]
    },
    {
      id: "jatamansi",
      sanskritName: "Jatamansi (जटामांसी)",
      botanicalName: "Nardostachys Jatamansi",
      commonName: "Spikenard",
      category: "Nidra-janana (Sleep & Calm)",
      doshaEffect: "Pacifies Vata & Pitta",
      rasa: "Tikta (Bitter), Kashaya (Astringent), Madhura (Sweet)",
      virya: "Shita (Cooling)",
      vipaka: "Katu (Pungent)",
      primaryBenefit: "Restores REM sleep, calms erratic panic thoughts & grounds Vata wind",
      description: "Rhizomatous roots from high Himalayan peaks. Jatamansi acts directly on the nervous system to soothe panic, calm palpitations, and induce deep dreamless sleep.",
      keyPhytochemicals: ["Jatamansone", "Valeranal", "Sesquiterpenes"]
    },
    {
      id: "amla",
      sanskritName: "Amalaki / Amla (आमला)",
      botanicalName: "Emblica Officinalis",
      commonName: "Indian Gooseberry",
      category: "Rasayana & Vitamin C Superfruit",
      doshaEffect: "Tridoshic (Pacifies all 3 Doshas, especially Pitta)",
      rasa: "Contains 5 Tastes except Salty (Sour, Sweet, Bitter, Pungent, Astringent)",
      virya: "Shita (Cooling)",
      vipaka: "Madhura (Sweet)",
      primaryBenefit: "Cellular rejuvenation, hair root darkening, acid reflux cooling & eye vitality",
      description: "The ultimate Ayurvedic superfruit. Amla contains the highest concentration of heat-stable Vitamin C in nature, protecting cells against oxidation and premature aging.",
      keyPhytochemicals: ["Ascorbic Acid", "Emblicanin A & B", "Gallotannins"]
    },
    {
      id: "bala",
      sanskritName: "Bala (बला)",
      botanicalName: "Sida Cordifolia",
      commonName: "Country Mallow",
      category: "Balya (Strength Builder)",
      doshaEffect: "Pacifies Vata & Pitta",
      rasa: "Madhura (Sweet)",
      virya: "Shita (Cooling)",
      vipaka: "Madhura (Sweet)",
      primaryBenefit: "Muscle stamina, nerve repair, joint lubrication & postpartum recovery",
      description: "Meaning 'Strength', Bala is used in classical Tailas to tone weak muscles, repair demyelinated nerves, and fortify joint cartilage against Vata degeneration.",
      keyPhytochemicals: ["Ephedrine", "Vasicine", "Phytosterols"]
    },
    {
      id: "shilajit",
      sanskritName: "Shilajit (शिलाजीत)",
      botanicalName: "Asphaltum Punjabianum",
      commonName: "Conqueror of Mountains",
      category: "Master Rasayana & Mineralizer",
      doshaEffect: "Tridoshic (Balances Vata, Pitta & Kapha)",
      rasa: "Katu (Pungent), Tikta (Bitter), Kashaya (Astringent)",
      virya: "Ushna (Warming)",
      vipaka: "Katu (Pungent)",
      primaryBenefit: "Cellular ATP production, stamina, 84+ trace mineral absorption & longevity",
      description: "Exuded from high Himalayan rock fissures under intense summer solar heat. Shilajit contains Fulvic acid that transports 84+ minerals directly into cell mitochondria.",
      keyPhytochemicals: ["Fulvic Acid", "Humic Acid", "Dibenzo-alpha-pyrones"]
    },
    {
      id: "moringa",
      sanskritName: "Sigru / Moringa (शिग्रु)",
      botanicalName: "Moringa Oleifera",
      commonName: "Miracle Superfood Tree",
      category: "Sothahara (Anti-inflammatory)",
      doshaEffect: "Pacifies Kapha & Vata, Balances Pitta",
      rasa: "Katu (Pungent), Tikta (Bitter)",
      virya: "Ushna (Warming)",
      vipaka: "Katu (Pungent)",
      primaryBenefit: "Blood sugar regulation, joint inflammation relief & natural bio-vitamins",
      description: "Packed with 92 nutrients and 46 antioxidants, Moringa clears joint stiffness, improves iron blood levels, and energizes sluggish digestion.",
      keyPhytochemicals: ["Isothiocyanates", "Quercetin", "Chlorogenic Acid"]
    },
    {
      id: "guggulu",
      sanskritName: "Guggulu (गुग्गुलु)",
      botanicalName: "Commiphora Mukul",
      commonName: "Indian Bdellium Myrrh",
      category: "Lekhana (Scraper of Fat & Ama)",
      doshaEffect: "Pacifies Kapha & Vata",
      rasa: "Tikta (Bitter), Katu (Pungent), Kashaya (Astringent)",
      virya: "Ushna (Warming)",
      vipaka: "Katu (Pungent)",
      primaryBenefit: "Cholesterol scraping, joint mobility, thyroid support & deep tissue detox",
      description: "Sacred gum resin of the Mukul tree. Guggulu scrapes away arterial plaque, clears stagnant Kapha fat deposits, and lubricates stiff joints.",
      keyPhytochemicals: ["Guggulsterones E & Z", "Myrcene", "Ferulic Acid"]
    },
    {
      id: "dashamula",
      sanskritName: "Dashamula (दशमूल)",
      botanicalName: "Ten Sacred Roots Synergy",
      commonName: "Ten Roots Remedy",
      category: "Vata-hara (Supreme Wind Neutralizer)",
      doshaEffect: "Pacifies Vata & Kapha",
      rasa: "Katu (Pungent), Tikta (Bitter), Kashaya (Astringent)",
      virya: "Ushna (Warming)",
      vipaka: "Katu (Pungent)",
      primaryBenefit: "Nervous system grounding, chronic back stiffness relief & postpartum vitality",
      description: "A classical synergy of 5 tree roots and 5 shrub roots. Dashamula is Ayurveda's most potent natural compound for relieving severe Vata aches, tremors, and spasms.",
      keyPhytochemicals: ["Lupeol", "Beta-Sitosterol", "Flavonoids"]
    },
    {
      id: "haridra",
      sanskritName: "Haridra (हरिद्रा)",
      botanicalName: "Curcuma Longa",
      commonName: "Golden Turmeric",
      category: "Krimighna & Varnya (Antibacterial & Glow)",
      doshaEffect: "Tridoshic (Pacifies Kapha & Vata, Pitta in moderation)",
      rasa: "Tikta (Bitter), Katu (Pungent)",
      virya: "Ushna (Warming)",
      vipaka: "Katu (Pungent)",
      primaryBenefit: "Anti-inflammatory, blood purification, joint protection & radiant skin barrier",
      description: "The revered golden rhizome. Turmeric purifies blood, enhances liver detoxification, heals skin wounds, and lowers systemic inflammatory markers.",
      keyPhytochemicals: ["Curcuminoids", "Curcumin", "Turmerone"]
    },
    {
      id: "yasthimadhu",
      sanskritName: "Yasthimadhu (यष्टिमधु)",
      botanicalName: "Glycyrrhiza Glabra",
      commonName: "Indian Sweet Licorice Root",
      category: "Rasayana & Mucosal Shield",
      doshaEffect: "Pacifies Pitta & Vata, May increase Kapha",
      rasa: "Madhura (Sweet)",
      virya: "Shita (Cooling)",
      vipaka: "Madhura (Sweet)",
      primaryBenefit: "Adrenal support, throat lining soothing, stomach ulcer protection & voice clarity",
      description: "Sweet soothing root. Yasthimadhu coats irritated stomach mucosal linings, cools hyperacidic Pitta heat, and builds resilient vocal cord resonance.",
      keyPhytochemicals: ["Glycyrrhizin", "Glabridin", "Liquiritin"]
    }
  ],

  // Interactive Dosha Diet & Food Pairing Chart Data
  doshaDietChart: {
    title: "Comprehensive Ayurvedic Tridoshic Diet Guide",
    subtitle: "In Ayurveda, food is medicine (Ahara). Select your dominant Dosha to view optimal food pairings.",
    categories: [
      {
        foodGroup: "Grains & Cereals",
        Vata: "FAVOR: Warm Basmati rice, cooked Oats, Quinoa, Wheat. REDUCE: Dry rice cakes, raw corn, cold millet.",
        Pitta: "FAVOR: Basmati rice, Barley, Oats, Wheat. REDUCE: Corn, Rye, Buckwheat.",
        Kapha: "FAVOR: Barley, Millet, Buckwheat, Quinoa, Corn. REDUCE: Heavy Wheat, White Rice."
      },
      {
        foodGroup: "Fruits & Berries",
        Vata: "FAVOR: Sweet ripe Mangoes, Bananas, Avocados, Stewed Apples, Dates. REDUCE: Sour apples, raw cranberries, unripe bananas.",
        Pitta: "FAVOR: Sweet Melons, Pomegranates, Sweet Cherries, Figs, Grapes. REDUCE: Sour citrus, unripe berries, pineapples.",
        Kapha: "FAVOR: Astringent Apples, Pears, Pomegranates, Dried Cranberries. REDUCE: Heavy Avocados, Bananas, Dates, Coconut."
      },
      {
        foodGroup: "Vegetables & Greens",
        Vata: "FAVOR: Cooked Sweet Potatoes, Carrots, Zucchini, Beets with Ghee. REDUCE: Raw leafy salads, raw broccoli, cold cabbage.",
        Pitta: "FAVOR: Sweet Cucumbers, Leafy Greens, Broccoli, Cauliflower, Squash. REDUCE: Pungent Chilies, Garlic, Raw Onions, Tomatoes.",
        Kapha: "FAVOR: Pungent Leafy Greens, Broccoli, Radishes, Garlic, Peppers. REDUCE: Sweet Potatoes, Squash, Zucchini, Cucumbers."
      },
      {
        foodGroup: "Spices & Herbs",
        Vata: "FAVOR: Warming Ginger, Cinnamon, Cardamom, Cumin, Asafoetida (Hing). REDUCE: Extremely hot cayenne peppers.",
        Pitta: "FAVOR: Cooling Coriander, Fennel, Mint, Turmeric, Cardamom. REDUCE: Hot Chilies, Mustard seeds, Raw Garlic, Black Pepper.",
        Kapha: "FAVOR: All Pungent Spices: Black Pepper, Ginger, Mustard, Cayenne, Cloves. REDUCE: Excessive Salt."
      },
      {
        foodGroup: "Oils & Dairy",
        Vata: "FAVOR: Warm Sesame Oil, Cultured Ghee, Almond Milk, Fresh Organic Milk. REDUCE: Cold processed vegetable oils.",
        Pitta: "FAVOR: Cooling Ghee, Coconut Oil, Sunflower Oil, Sweet Butter. REDUCE: Pungent Mustard Oil, Salted Cheese.",
        Kapha: "FAVOR: Small amounts of Mustard Oil, Sunflower Oil, Warm Goat Milk. REDUCE: Heavy Cheese, Cream, Ice Cream, Butter."
      }
    ]
  },

  // Pranayama & Mantra Sacred Sound Vibration Guide
  pranayamaMantraGuide: {
    pranayama: [
      {
        id: "nadi-shodhana",
        name: "Nadi Shodhana (Alternate Nostril Breath)",
        doshaFocus: "Tridoshic Balance & Hemisphere Harmony",
        technique: "Close right nostril with thumb, inhale left for 4s. Close left, exhale right for 4s. Inhale right for 4s, exhale left for 4s.",
        benefit: "Clears 72,000 Nadi energy channels, reduces acute Vata anxiety, and balances blood pressure within 5 minutes."
      },
      {
        id: "sheetali",
        name: "Sheetali Pranayama (Cooling Breath)",
        doshaFocus: "Pitta Heat & Anger Pacifier",
        technique: "Roll tongue into a tube protruding past lips. Inhale deeply through tongue tube like a straw. Close mouth, exhale slowly through nose.",
        benefit: "Instantly lowers core body temperature, calms hyper-acidity, reduces skin flushes, and pacifies intense anger."
      },
      {
        id: "kapalabhati",
        name: "Kapalabhati (Skull Shining Breath)",
        doshaFocus: "Kapha Lethargy & Mucus Destroyer",
        technique: "Perform rapid, forceful abdominal exhalations while keeping inhalations automatic and passive. Do 30 quick strokes.",
        benefit: "Clears frontal brain sinuses, burns sluggish Kapha phlegm, ignites digestive Agni, and sharpens mental focus."
      },
      {
        id: "bhramari",
        name: "Bhramari (Humming Bee Breath)",
        doshaFocus: "Nervous System & Insomnia Relief",
        technique: "Cover ears with thumbs and eyes with fingers. Take deep breath and hum like a honeybee on a steady low pitch while exhaling.",
        benefit: "Stimulates nitric oxide production, soothes central nervous system, and induces deep parasympathetic relaxation."
      }
    ],
    mantras: [
      { bija: "OM (ॐ)", chakra: "Ajna (Third Eye)", effect: "Universal Cosmic Vibration & Pure Mind Clarity" },
      { bija: "RAM (रं)", chakra: "Manipura (Solar Plexus)", effect: "Ignites Digestive Agni & Inner Courage" },
      { bija: "SHREEM (श्रीं)", chakra: "Anahata (Heart)", effect: "Attracts Divine Beauty, Ojas & Radiance" },
      { bija: "HUM (हुं)", chakra: "Vishuddha (Throat)", effect: "Destroys Negative Toxins (Ama) & Aura Shield" }
    ]
  },

  // Agni (Digestive Fire) Assessment Data
  agniAssessment: {
    title: "Understanding Your Agni (Digestive Fire)",
    subtitle: "In Ayurveda, Agni is the source of life, immunity (Ojas), and longevity. Identify your Agni state below.",
    types: [
      {
        id: "samagni",
        name: "Samagni (Balanced Fire)",
        doshaState: "Tridoshic Balance",
        symptoms: "Smooth digestion in 4 hours, steady appetite, regular clean elimination, vibrant energy, clear skin.",
        remedy: "Maintain seasonal Ritucharya meals, sip warm water, and enjoy balanced fresh organic foods."
      },
      {
        id: "vishamagni",
        name: "Vishamagni (Irregular Fire)",
        doshaState: "Aggravated Vata Air",
        symptoms: "Fluctuating hunger, sudden gas, abdominal bloating, constipation alternating with loose stool, dry mouth.",
        remedy: "Warm cooked unctuous foods with Ghee, warm Ginger-Cinnamon tea, and Hingvastak churna before meals."
      },
      {
        id: "tikshnagni",
        name: "Tikshnagni (Sharp Intense Fire)",
        doshaState: "Aggravated Pitta Fire",
        symptoms: "Burning acid reflux, excessive intense hunger, irritability if meal delayed, loose burning stools, hot flushing.",
        remedy: "Cooling foods, Coriander-Fennel tea, Aloe vera juice, Ghee, and avoiding spicy/fried/sour foods."
      },
      {
        id: "mandagni",
        name: "Mandagni (Sluggish Slow Fire)",
        doshaState: "Aggravated Kapha Earth",
        symptoms: "Heavy weight after small meals, lack of appetite, tongue coated with thick white Ama, lethargy, cold body.",
        remedy: "Trikatu spice blend (Black Pepper, Long Pepper, Dry Ginger), Triphala tea, warm dry light meals, fasting."
      }
    ]
  },

  // Marma Points Vital Energy Guide Data
  marmaPoints: [
    {
      id: "sthapani",
      name: "Sthapani Marma (Third Eye Point)",
      location: "Between eyebrows at center of forehead",
      governs: "Mind, Mind-Body Coordination, Pineal Gland & Sleep Rhythms",
      massageTechnique: "Apply 1 drop of Brahmi or Sandalwood oil. Gently press in clockwise circles for 2 minutes while taking slow diaphragmatic breaths.",
      benefit: "Soothes racing thoughts, headaches, eye strain, and nervous exhaustion."
    },
    {
      id: "hridaya",
      name: "Hridaya Marma (Heart Energy Center)",
      location: "Center of chest over sternum",
      governs: "Prana (Life Force), Ojas, Emotional Balance & Sadhaka Pitta",
      massageTechnique: "Apply 2 drops of Kashmiri Rose Hydrosol or Shatavari oil. Place right palm over center of chest and rub clockwise gently.",
      benefit: "Dissolves emotional grief, opens heart chakra, and balances cardiac blood flow."
    },
    {
      id: "nabhi",
      name: "Nabhi Marma (Navel Solar Plexus)",
      location: "Center of abdomen around navel",
      governs: "Agni (Digestive Fire), Samana Vayu & Nutrient Assimilation",
      massageTechnique: "Apply 3 drops of warm Sesame Taila or Ghee. Massage outward in spiral circles expanding across abdomen.",
      benefit: "Ignites sluggish digestion, releases gut anxiety, and relieves bloating."
    },
    {
      id: "kshipra",
      name: "Kshipra Marma (Hand Webbing Point)",
      location: "Webbing between thumb and index finger on both hands",
      governs: "Pranavaha Srotas (Lungs, Respiration & Heart Rhythm)",
      massageTechnique: "Pinch webbing firmly between opposite thumb and index finger for 60 seconds while taking deep breaths.",
      benefit: "Provides rapid relief for sinus blockage, respiratory tightness, and acute headache pressure."
    },
    {
      id: "phana",
      name: "Phana Marma (Nasal Aperture Points)",
      location: "Outer base of nostrils on left and right sides",
      governs: "Olfactory Nerves, Sinus Drainage & Prana Flow to Brain",
      massageTechnique: "Apply 1 drop of Anu Tailam nasal oil. Press both sides gently upwards toward eyes for 90 seconds.",
      benefit: "Clears chronic congestion, improves smell perception, and relieves cranial tension."
    }
  ],

  // Sacred Ayurvedic Recipes & Blends
  ayurvedicRecipes: [
    {
      id: "golden-moon-milk",
      title: "Sacred Ashwagandha Golden Moon Milk",
      prepTime: "10 mins",
      dosha: "Vata & Pitta Restorative",
      tagline: "The Ultimate Bedtime Circadian REM Sleep Elixir",
      ingredients: [
        "1 cup Almond milk (or organic whole milk)",
        "1/2 tsp Organic Ashwagandha root powder",
        "1/2 tsp Turmeric (Haldi) powder",
        "1/4 tsp Ground Cardamom & Nutmeg",
        "1 tsp Cultured A2 Ghee & Raw Honey"
      ],
      instructions: "Simmer milk with Ashwagandha, Turmeric, Cardamom, and Nutmeg over low heat for 5 minutes. Remove from heat, whisk in Ghee and honey. Sip warm 30 minutes before sleep."
    },
    {
      id: "tridoshic-kitchari",
      title: "Tridoshic Healing Mung Bean Kitchari Bowl",
      prepTime: "25 mins",
      dosha: "Universal 3-Dosha Detox Meal",
      tagline: "The Cornerstone Panchakarma Monodiet Cleansing Bowl",
      ingredients: [
        "1/2 cup Organic Split Yellow Mung Dhal",
        "1/2 cup Basmati Rice",
        "1 tbsp Ghee, 1/2 tsp Cumin, Mustard seeds, Turmeric & Hing",
        "1 tsp Fresh grated Ginger & Pink Himalayan Salt"
      ],
      instructions: "Rinse mung dhal and rice together. Sauté spices in warm Ghee until fragrant, add dhal and rice with 4 cups water. Cover and simmer 20 minutes until soft and creamy."
    },
    {
      id: "pitta-rose-almond-drink",
      title: "Pitta-Cooling Rose & Almond Hydrator",
      prepTime: "5 mins",
      dosha: "Pitta Heat Pacifying",
      tagline: "Refreshing Midday Liver & Blood Fire Cooler",
      ingredients: [
        "1 cup Cold Coconut water or Almond milk",
        "1 tbsp Pure Organic Rose Water (Gulabjal)",
        "1 tsp Soaked peeled Almond paste",
        "Pinch of Saffron threads & Maple syrup"
      ],
      instructions: "Blend all ingredients until silky and frothy. Pour into glass and garnish with crushed rose petals. Drink during hot midday Pitta hours."
    }
  ],

  // Dinacharya & Ritucharya Daily & Seasonal Guides
  dinacharyaGuide: {
    title: "Sacred Dinacharya Circadian Rituals",
    subtitle: "Aligning your daily lifestyle with nature's 24-hour elemental rhythms.",
    phases: [
      {
        id: "morning",
        timeRange: "6:00 AM – 10:00 AM (Kapha Time)",
        title: "Brahma Muhurta & Morning Ignition",
        icon: "Sun",
        steps: [
          { name: "Jihva Nirlekhana (Tongue Scraping)", detail: "Gently scrape tongue 7-10 times with pure copper scraper to remove overnight Ama toxins." },
          { name: "Gandusha (Oil Pulling)", detail: "Swish 1 tablespoon of organic warm sesame or coconut oil for 5-10 minutes to fortify teeth & gums." },
          { name: "Abhyanga (Self Warm Oil Massage)", detail: "Massage warm dosha-specific botanical taila over whole body before warm shower to calm nervous system." },
          { name: "Agni Sip", detail: "Drink 250ml warm water with lemon juice and a pinch of dry ginger to ignite digestive fire." }
        ]
      },
      {
        id: "midday",
        timeRange: "10:00 AM – 2:00 PM (Pitta Time)",
        title: "Solar Fire & Main Nourishment",
        icon: "SunMedium",
        steps: [
          { name: "Main Nourishing Meal", detail: "Eat your largest, most nutrient-dense meal when solar digestive Agni is at peak strength." },
          { name: "Post-Meal Walk (Shatapadi)", detail: "Take 100 gentle relaxed steps after eating to assist gastric movement." },
          { name: "Hydrosol Mist Refresh", detail: "Spritz Sandalwood or Rose Hydrosol to cool midday mental work strain." }
        ]
      },
      {
        id: "evening",
        timeRange: "6:00 PM – 10:00 PM (Kapha & Vata Transition)",
        title: "Twilight Wind-Down & Ojas Rest",
        icon: "Moon",
        steps: [
          { name: "Light Dinner Before 7 PM", detail: "Consume easily digestible soups, Kitchari, or stewed grains to allow deep nighttime gut repair." },
          { name: "Shiro Abhyanga & Marma Pressure", detail: "Massage Brahmi scalp oil and press Third Eye (Sthapani Marma) for 2 minutes." },
          { name: "Ashwagandha Moon Milk", detail: "Sip warm milk infused with Ashwagandha, Nutmeg, Cardamom, and Ghee 30 mins before sleep." }
        ]
      }
    ]
  },

  ritucharyaGuide: [
    {
      season: "Vasant (Spring)",
      months: "March – April",
      doshaFocus: "Kapha Detoxification",
      advice: "As nature thaws, Kapha liquefies in the body. Consume bitter, astringent, and pungent herbs like Neem and Triphala, and practice dry powder scrub massage (Udvartana)."
    },
    {
      season: "Greeshma (Summer)",
      months: "May – June",
      doshaFocus: "Pitta Cooling",
      advice: "External heat inflames Pitta fire. Stay hydrated with Mysore Sandalwood hydrosol, sweet fruits, coconut water, and soothing Jasmine bath soaks."
    },
    {
      season: "Sharad (Autumn)",
      months: "September – October",
      doshaFocus: "Pitta Cleansing & Blood Purification",
      advice: "Accumulated Pitta heat must be safely purged. Take cooling Bitters, Kumkumadi saffron oils, and gentle digestive cleansers."
    },
    {
      season: "Hemanta (Winter)",
      months: "November – February",
      doshaFocus: "Vata Nourishing & Agni Strengthening",
      advice: "Internal Agni burns hot to counteract cold weather. Eat rich warm stews, warm Ashwagandha elixirs, and daily sesame oil Abhyanga."
    }
  ],

  // Interactive Dosha Assessment Data (5 Diagnostic Questions)
  doshaQuiz: {
    title: "Discover Your Ayurvedic Prakriti & Dosha",
    subtitle: "Take our 5-question holistic assessment to uncover your elemental constitution.",
    questions: [
      {
        id: "skin",
        question: "How does your skin typically behave?",
        options: [
          { label: "Dry, rough, thin, easily cold or prone to cracking", dosha: "Vata" },
          { label: "Sensitive, warm, prone to redness, oiliness or rosacea", dosha: "Pitta" },
          { label: "Smooth, thick, well-hydrated, prone to large pores & excess oil", dosha: "Kapha" }
        ]
      },
      {
        id: "mind",
        question: "When facing high stress, your mental state is:",
        options: [
          { label: "Anxious, restless, racing thoughts, overthinking", dosha: "Vata" },
          { label: "Irritable, critical, impatient, intense hyper-focus", dosha: "Pitta" },
          { label: "Withdrawn, resistant to change, sluggish or complacent", dosha: "Kapha" }
        ]
      },
      {
        id: "energy",
        question: "Your daily energy pattern is best described as:",
        options: [
          { label: "Comes in sudden bursts, easily exhausted by afternoon", dosha: "Vata" },
          { label: "Strong, ambitious, consistent drive, hard to turn off", dosha: "Pitta" },
          { label: "Slow to wake up, steady stamina that endures all day", dosha: "Kapha" }
        ]
      },
      {
        id: "digestion",
        question: "Your digestive fire (Agni) and appetite are:",
        options: [
          { label: "Irregular, variable hunger, prone to bloating or gas (Vishamagni)", dosha: "Vata" },
          { label: "Intense, sharp hunger, gets irritable if meals are late (Tikshnagni)", dosha: "Pitta" },
          { label: "Slow, heavy feeling after meals, can comfortably skip eating (Mandagni)", dosha: "Kapha" }
        ]
      },
      {
        id: "sleep",
        question: "Your sleep quality and pattern tend to be:",
        options: [
          { label: "Light, easily awakened, prone to nighttime wakefulness (3 AM)", dosha: "Vata" },
          { label: "Moderate, sound sleep but short, vivid intensity or hot dreams", dosha: "Pitta" },
          { label: "Deep, heavy, prolonged, hard to get out of bed in morning", dosha: "Kapha" }
        ]
      }
    ],
    results: {
      Vata: {
        title: "Vata Constitution (Air & Ether)",
        description: "You are creative, intuitive, quick-minded, and dynamic. When out of balance, Vata causes skin dryness, racing thoughts, irregular digestion, and insomnia.",
        recommendedProductIds: ["kumkumadi-saffron-oil", "ashwagandha-vitality-elixir", "bhringraj-neem-hair-taila", "shatavari-hormonal-elixir"],
        routineAdvice: "Ground yourself with daily warm sesame oil Abhyanga massage, unctuous adaptogen tinctures, warm cooked meals, and evening Ashwagandha moon milk."
      },
      Pitta: {
        title: "Pitta Constitution (Fire & Water)",
        description: "You are sharp, visionary, passionate, and decisive. When out of balance, Pitta causes skin redness, acidity, hyper-irritability, and inflammatory heat.",
        recommendedProductIds: ["mysore-sandalwood-rose-mist", "tulsi-brahmi-herbal-tea", "ubtan-turmeric-face-scrub", "kansa-wand-facial-sculptor"],
        routineAdvice: "Cool your system with floral hydrosols, calming bitter herbal teas, soothing Kansa wand sculpting rituals, and moonlight meditation."
      },
      Kapha: {
        title: "Kapha Constitution (Earth & Water)",
        description: "You are calm, grounded, loyal, compassionate, and steady. When out of balance, Kapha manifests as sluggish digestion, fluid retention, heavy skin, and lethargy.",
        recommendedProductIds: ["triphala-digestive-churna", "kansa-wand-facial-sculptor", "chyawanprash-ojas-rasayana", "jasmine-vetiver-bath-soak"],
        routineAdvice: "Invigorate your body with dry powder Udvartana scrubs, stimulating Triphala colon cleanses, active breathwork (Kapalabhati), and light warm herbal teas."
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
