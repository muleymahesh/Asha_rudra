import { ProductCategory, Review } from "./types";

export const CATEGORIES: ProductCategory[] = [
  {
    id: "grains-cereals",
    title: "Grains & Cereals",
    shortDesc: "Premium quality grains including Wheat, Maize, and Millet sourced directly from trusted Indian farmlands.",
    longDesc: "We export high-grade grains cultivated using natural and modern agricultural standards. Our grain processing utilizes advanced sortex cleaning to meet the stringent phytosanitary norms of major global importing terminals.",
    icon: "grass",
    image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&q=80&w=600",
    products: [
      {
        name: "Premium Sharbati Wheat",
        variety: "Lok-1 / Sharbati Golden",
        moq: "24 MT (1x20ft Container)",
        packaging: "50kg Jute or PP Bags",
        origin: "Madhya Pradesh, India",
        specs: [
          "Moisture: Max 12%",
          "Foreign Matter: Max 0.5%",
          "Protein Content: Min 11.5% - 13%",
          "Gluten Content: Min 26% (wet basis)",
          "Damaged Kernels: Max 1.5%"
        ]
      },
      {
        name: "Yellow Maize (Animal & Human Grade)",
        variety: "Non-GMO Hybrid",
        moq: "24 MT",
        packaging: "50kg White Bulk PP Bags",
        origin: "Maharashtra / Iowa Alternative",
        specs: [
          "Moisture: Max 14%",
          "Admixture: Max 2%",
          "Aflatoxin: Max 20 PPB",
          "Broken Kernels: Max 3%"
        ]
      },
      {
        name: "Pearl Millet (Bajra)",
        variety: "Hybrid Bold Pearl Grains",
        moq: "20 MT",
        packaging: "25kg / 50kg PP Bags",
        origin: "Rajasthan, India",
        specs: [
          "Purity: Min 99%",
          "Moisture: Max 12%",
          "Shriveled / Immature: Max 2%",
          "Free from live weevils and molds"
        ]
      }
    ]
  },
  {
    id: "basmati-non-basmati-rice",
    title: "Basmati & Non-Basmati Rice",
    shortDesc: "Fragrant, long-grain Basmati and a variety of non-basmati rice grades tailored for international palates.",
    longDesc: "Sourced from the fertile foothills of the Himalayas and major river deltas. From long-grain aged 1121 Steam Basmati to high-grade IR-64 parboiled rice, each batch carries the authentic flavor, elongation, and rich aroma demanded globally.",
    icon: "rice_bowl",
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=600",
    products: [
      {
        name: "1121 XXXL Steam Basmati Rice",
        variety: "Aged 2 Years Premium Long-Grain",
        moq: "19 MT (1x20ft Container)",
        packaging: "10kg, 20kg Non-Woven or Jute Bags",
        origin: "Haryana / Punjab, India",
        specs: [
          "Average Grain Length: 8.35 - 8.40 mm",
          "Elongation Ratio: More than twice upon cooking",
          "Broken Percentage: Max 1%",
          "Moisture Level: Max 12.5%",
          "Damaged / Discolored: Nil"
        ]
      },
      {
        name: "Golden Sella Basmati Rice",
        variety: "Sella Parboiled Long-Grain",
        moq: "20 MT",
        packaging: "25kg PP Bags / Custom brand packing",
        origin: "Uttar Pradesh & foothills of Himalayas",
        specs: [
          "Average Grain Length: 8.2 mm",
          "Moisture: Max 12.0%",
          "Broken: Max 0.5%",
          "Aroma: Naturally rich and strong"
        ]
      },
      {
        name: "IR-64 Long Grain Parboiled Rice",
        variety: "5% Broken Export Standard",
        moq: "25 MT",
        packaging: "50kg Double Layer PP Bags",
        origin: "Andhra Pradesh, India",
        specs: [
          "Broken: Max 5%",
          "Moisture: Max 14.0%",
          "Chalky Kernels: Max 4%",
          "Damaged / Yellow: Max 1.5%"
        ]
      }
    ]
  },
  {
    id: "pulses-lentils",
    title: "Pulses & Lentils",
    shortDesc: "High-protein pulses and lentils processed with precision to maintain nutritional value and shelf life.",
    longDesc: "Our high-yield pulses undergo multi-stage optical sorter cleaning and grading to remove foreign elements without losing vital nutrients, ensuring pristine quality upon destination customs clearance.",
    icon: "eco",
    image: "https://images.unsplash.com/photo-1547058886-af3aa5e322d1?auto=format&fit=crop&q=80&w=600",
    products: [
      {
        name: "Premium Chickpeas (Kabuli Chana)",
        variety: "75/80 count (9mm / 10mm Bold Sizes)",
        moq: "24 MT",
        packaging: "25kg / 50kg Multi-wall Paper or PP Bags",
        origin: "Madhya Pradesh, India",
        specs: [
          "Count: 75-80 grains per ounce",
          "Moisture: Max 11%",
          "Foreign Matter: Max 0.2%",
          "Weeviled Grains: Nil",
          "Under-sized grains: Max 3%"
        ]
      },
      {
        name: "Red Lentils (Masoor Dal)",
        variety: "Football Whole Premium Cleaned",
        moq: "22 MT",
        packaging: "50kg Tough PP Bags",
        origin: "Madhya Pradesh, India",
        specs: [
          "Purity: Min 99.5%",
          "Foreign Matter: Max 0.1%",
          "Unhusked Grains: Max 0.5%",
          "Moisture: Max 12%"
        ]
      },
      {
        name: "Split Red Gram (Toor Dal)",
        variety: "Polished & Oiled Options",
        moq: "24 MT",
        packaging: "25kg PP Bags",
        origin: "Maharashtra / Karnataka",
        specs: [
          "Moisture: Max 11.5%",
          "Foreign Matter: Max 0.5%",
          "De-hulled purity: Min 99%",
          "Color: Natural bright yellow"
        ]
      }
    ]
  },
  {
    id: "spices-condiments",
    title: "Spices & Condiments",
    shortDesc: "Authentic Indian spices known for their rich aroma and medicinal properties, available in whole and powder forms.",
    longDesc: "India produces more than 70% of the world's spices. Our partnerships with rural Nashik and Sangli farmers bring you high-piperine black pepper, premium curcumene turmeric, and high-ASTA red chili products.",
    icon: "spa",
    image: "https://images.unsplash.com/photo-1596790011462-8430396f27e5?auto=format&fit=crop&q=80&w=600",
    products: [
      {
        name: "Premium Turmeric Finger (Selam / Cudapa)",
        variety: "Double Polished Bold Gold Fingers",
        moq: "15 MT (1x20ft)",
        packaging: "50kg Jute Bags with inner liner",
        origin: "Sangli, Maharashtra / Erode, Tamil Nadu",
        specs: [
          "Curcumin Content: Min 2.8% - 4.2%",
          "Moisture: Max 10%",
          "Admixture: Max 1%",
          "Defective/Bulbous: Max 3%",
          "Free from Sudan Dyes and Lead chromate"
        ]
      },
      {
        name: "Dry Red Chilli (Teja / Sanam)",
        variety: "S17 Teja with/without Stem",
        moq: "12 MT (high-volume nature)",
        packaging: "10kg / 25kg Gunny Bags",
        origin: "Guntur, Andhra Pradesh",
        specs: [
          "Color Value (ASTA): 80 - 120",
          "Heat Value: 40,000 - 80,000 SHU",
          "Moisture: Max 11%",
          "Broken Chilli: Max 4%"
        ]
      },
      {
        name: "Cumin Seeds (Jeera)",
        variety: "Singapore Quality (99.5% Purity)",
        moq: "15 MT",
        packaging: "25kg PP Bags or Craft Paper Bags",
        origin: "Gujarat / Rajasthan, India",
        specs: [
          "Purity Match: Min 99.5%",
          "Moisture: Max 9.0%",
          "Total Ash: Max 8.5%",
          "Free from Salmonella & E.Coli"
        ]
      }
    ]
  },
  {
    id: "oilseeds",
    title: "Oilseeds",
    shortDesc: "High-quality oilseeds for healthy oil extraction, including groundnuts, sesame, and mustard seeds.",
    longDesc: "Sourced with rigorous moisture control standards to eliminate any dynamic rancidity. Tested extensively for aflatoxins, ideal for high-yield edible oil extractions or baking decoration markets worldwide.",
    icon: "oil_barrel",
    image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=600",
    products: [
      {
        name: "Bold Peanuts / Groundnut Kernels",
        variety: "40/50, 50/60 Count Bold Seeds",
        moq: "19 MT",
        packaging: "20kg, 25kg Vacuum Packed / Jute Bags",
        origin: "Gujarat / Maharashtra, India",
        specs: [
          "Count per Ounce: 40-50, 50-60",
          "Aflatoxin: Max 2 - 4 PPB (EU Standard Comp)",
          "Moisture: Max 7.0%",
          "Damaged Kernels: Max 1.0%"
        ]
      },
      {
        name: "Natural White Sesame Seeds",
        variety: "Premium Sortex Cleaned (99.9% Purity)",
        moq: "20 MT",
        packaging: "25kg Multiwall Paper Bags",
        origin: "Gujarat, India",
        specs: [
          "Purity: Min 99.9%",
          "Moisture: Max 5.5%",
          "FFA (Free Fatty Acids): Max 1.5%",
          "Oil Content: Min 48% - 52%"
        ]
      }
    ]
  },
  {
    id: "fresh-produce",
    title: "Fresh Produce",
    shortDesc: "Farm-fresh fruits and vegetables, including onions and grapes from the heart of Nashik’s fertile belts.",
    longDesc: "Based right in Nashik, Maharashtra—the agricultural horticultural capital of India. We utilize temperature-controlled supply chains to pack and dispatch farm-fresh export onions, red grapes, and pomegranates directly to regional and European warehouses.",
    icon: "nutrition",
    image: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&q=80&w=600",
    products: [
      {
        name: "Nashik Red Onions",
        variety: "Dark Red / Medium Red Globular",
        moq: "29 MT (1x40ft Reefer)",
        packaging: "10kg / 20kg Red Mesh Net Bags",
        origin: "Nashik, Maharashtra, India",
        specs: [
          "Sizes Available: 45mm+, 50mm+, 55mm+",
          "Skin Quality: Well-cured 3 layer dry skin",
          "Moisture level on packing: strictly cured",
          "Free from splits, rot, and soil cling"
        ]
      },
      {
        name: "Thomson Seedless Green Grapes",
        variety: "Vitis Vinifera Export Grade",
        moq: "14 MT (1x40ft Reefer Container)",
        packaging: "5kg Carton Box containing 500g carry bags",
        origin: "Nashik Belt, India",
        specs: [
          "Berry Size: 16mm - 22mm",
          "Sugar Level (Brix): Min 16 - 18",
          "Sulphur Level: In strict conformance with MRL specifications",
          "Pre-cooled to 0°C under 4 hours from harvest"
        ]
      },
      {
        name: "Premium Bhagwa Pomegranate",
        variety: "Deep Red Saffron Rich Seeds",
        moq: "12 MT Reefer",
        packaging: "3kg / 4kg Corr. Fibre Board Boxes",
        origin: "Ahmednagar & Nashik, India",
        specs: [
          "Unit Weight: 250g - 350g, 350g+",
          "Skin: Glossy rich red, scratch-free",
          "Arils: Deep red, sweet, succulent and premium soft seed core"
        ]
      }
    ]
  }
];

export const REVIEWS: Review[] = [
  {
    id: 1,
    stars: 5,
    text: "Asha Rudra Globals has been our trusted partner for quality agri products from India. Their professionalism and consistency are truly commendable. When shipping high volume maize, they kept communication clear and documents transparent.",
    author: "Ahmed Al Mansoori",
    role: "Director of Agribusiness",
    country: "Importer, UAE"
  },
  {
    id: 2,
    stars: 5,
    text: "We have been importing pulses and spices for years. The quality, premium packaging and timely delivery are always outstanding. Highly recommended for bulk buyers seeking ISO grade Indian exporters.",
    author: "Maria Fernandes",
    role: "Senior Supply Procurement Officer",
    country: "Food Processor, Portugal"
  },
  {
    id: 3,
    stars: 5,
    text: "Reliable, transparent and customer-focused team. They understand our chemical regulatory standards, and deliver beyond expectations every time. Pre-cooled fruit containers arrive pristine.",
    author: "John Peterson",
    role: "Head Category Buyer",
    country: "Retailer, USA"
  }
];
