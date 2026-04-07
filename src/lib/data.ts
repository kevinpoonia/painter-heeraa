export interface Service {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  features: string[];
  process: { step: string; title: string; desc: string }[];
}

export interface PortfolioItem {
  id: number;
  cat: string;
  img: string;
  title: string;
  description?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  date: string;
  img: string;
  excerpt: string;
  content: string;
  readTime: string;
  author: string;
}

export interface Expertise {
  slug: string;
  title: string;
  cat: string;
  icon: string;
  img: string;
  desc: string;
  details: string[];
}

export const EXPERTISE: Expertise[] = [
  {
    slug: "monumental-murals",
    title: "Monumental Murals",
    cat: "Architectural",
    icon: "01",
    img: "/images/pichwai_mural_2.jpg",
    desc: "Large-scale architectural storytelling that transforms skylines.",
    details: [
      "Digital spatial mapping for perfect scale.",
      "Weather-resistant industrial pigments.",
      "UV-protective clear coats for 10-year durability."
    ]
  },
  {
    slug: "bespoke-interiors",
    title: "Bespoke Interiors",
    cat: "Luxury Living",
    icon: "02",
    img: "/images/home_interior.jpg",
    desc: "Tailored fine art for ultra-luxury residential spaces.",
    details: [
      "Custom textures and gold-leaf integration.",
      "Collaborations with interior architects.",
      "Fine-art grade canvas and wall finishes."
    ]
  },
  {
    slug: "urban-narrative",
    title: "Urban Narrative",
    cat: "Street Culture",
    icon: "03",
    img: "/images/cafe_graffiti.jpg",
    desc: "Aggressive, high-energy graffiti and street branding.",
    details: [
      "Fast-turnover commercial graffiti.",
      "Neon and blacklight reactive pigments.",
      "Authentic urban tags and lettering."
    ]
  }
];

export const SERVICES: Service[] = [
  {
    slug: "murals",
    title: "Grand Scale Murals",
    tagline: "Monumental storytelling for architectural shells.",
    description: "Turning cold architectural shells into immersive living stories. Our murals are designed to endure the Noida climate while commanding attention from every angle.",
    image: "/images/pichwai_mural_1.jpg",
    features: [
      "Premium Weather-Resistant Pigments",
      "Digital Mockup & Spatial Analysis",
      "10-Year Anti-Fade Guarantee",
      "On-Site Completion within 72h"
    ],
    process: [
      { step: "01", title: "Site Audit", desc: "Technical analysis of wall substrate and environmental exposure." },
      { step: "02", title: "Creative Draft", desc: "Digital render of the artwork projected onto your actual space." },
      { step: "03", title: "Execution", desc: "Industrial-grade application by our elite team of street artists." }
    ]
  },
  {
    slug: "graffiti",
    title: "Urban & Street Art",
    tagline: "Energy-driven visuals for retail and modern branding.",
    description: "Infusing spaces with the pulse of the street. Our graffiti work combines raw energy with corporate-grade precision, perfect for cafes, retail hubs, and high-tech offices.",
    image: "/images/cafe_graffiti.jpg",
    features: [
      "Signature Street-Style Techniques",
      "Fast-Drying Low-Odor Aerosols",
      "Noida/NCR Local Vibe Integration",
      "Dynamic Fluid Compositions"
    ],
    process: [
      { step: "01", title: "Style Briefing", desc: "Selecting the right energy and color palette for your brand." },
      { step: "02", title: "Sketch Phase", desc: "Refining the flow and typography of the graffiti tags." },
      { step: "03", title: "Rapid Blast", desc: "High-speed execution with professional-grade spray gear." }
    ]
  },
  {
    slug: "interior",
    title: "Bespoke Interiors",
    tagline: "Fine-art treatments for luxury residences.",
    description: "Elevating the mundane into the extraordinary. From textured accent walls to intricate Pichwai-inspired ceilings, we create residential masterpieces.",
    image: "/images/home_interior.jpg",
    features: [
      "Fine Art Precision Brushing",
      "Custom Texture Development",
      "Luxury Gold & Silver Leafing",
      "Seamless Integration with Decor"
    ],
    process: [
      { step: "01", title: "Moodboard", desc: "Aligning with your interior designer's vision and textures." },
      { step: "02", title: "Swatch Test", desc: "Verifying colors under your specific home lighting." },
      { step: "03", title: "Masterstroke", desc: "Detail-heavy application with surgical precision." }
    ]
  }
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  { id: 1, cat: "mural", img: "/images/pichwai_mural_1.jpg", title: "Pichwai Mural", description: "Large scale traditional pichwai on modern facade." },
  { id: 2, cat: "mural", img: "/images/pichwai_mural_2.jpg", title: "Signature Mural", description: "Minimalist brand-first mural for tech HQ." },
  { id: 3, cat: "graffiti", img: "/images/cafe_graffiti.jpg", title: "Cafe Vibe", description: "Energetic street art for a high-traffic cafe." },
  { id: 4, cat: "graffiti", img: "/images/car_showroom_graffiti.jpg", title: "Showroom Tag", description: "Sleek automotive-inspired graffiti." },
  { id: 5, cat: "interior", img: "/images/home_interior.jpg", title: "Luxury Living", description: "Soft accent wall for a boutique penthouse." },
  { id: 6, cat: "interior", img: "/images/office_studio.jpg", title: "Creative Workspace", description: "Motivational art for a startup studio." },
  { id: 7, cat: "graffiti", img: "/images/neon_wall.jpg", title: "Neon Glow", description: "UV-responsive graffiti for a nightlife venue." },
  { id: 8, cat: "canvas", img: "/images/acrylic_canvas.jpg", title: "Acrylic Masterpiece", description: "Studio-grade canvas for private collection." },
  { id: 9, cat: "portrait", img: "/images/bw_portrait_1.jpg", title: "Realism Study", description: "Hyper-realistic charcoal-style wall portrait." },
  { id: 10, cat: "portrait", img: "/images/bw_portrait_2.jpg", title: "Contrast Profile", description: "High-contrast study in light and shadow." },
  { id: 11, cat: "mural", img: "/images/full_portfolio_justdial.jpg", title: "Civic Landmark", description: "Massive public infrastructure mural project." },
  { id: 12, cat: "graffiti", img: "/images/pub_graffiti.jpg", title: "Bistro Energetics", description: "Warm-toned urban art for a leisure spot." },
  { id: 13, cat: "portrait", img: "/images/bw_portrait_3.jpg", title: "Ethereal Study", description: "Soft-edged charcoal portrait with misty textures." },
  { id: 14, cat: "portrait", img: "/images/bw_portrait_4.jpg", title: "Street Soul", description: "Gritty, expressive portrait of an urban wanderer." },
  { id: 15, cat: "mural", img: "/images/pichwai_mural_2.jpg", title: "Divine Scale", description: "Traditional pichwai scaled for a modern atrium." },
  { id: 16, cat: "graffiti", img: "/images/vibrant_graffiti.jpg", title: "Vibrant Chaos", description: "High-energy color blast for a creative hub." },
  { id: 17, cat: "interior", img: "/images/home_interior.jpg", title: "Lobby Luxury", description: "Sophisticated wall treatment for a corporate lobby." },
  { id: 18, cat: "canvas", img: "/images/acrylic_canvas.jpg", title: "Ethereal Flow", description: "Abstract acrylic study in movement." },
  { id: 19, cat: "mural", img: "/images/full_portfolio_justdial.jpg", title: "Urban Landmark", description: "Commemorative mural for a city park." },
  { id: 20, cat: "portrait", img: "/images/bw_portrait_1.jpg", title: "Timeless Gaze", description: "Detailed portrait study on architectural scale." }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "paint-physics",
    title: "The Physics of Paint: Why Prep Matters",
    category: "Studio Tips",
    date: "April 1, 2026",
    img: "/images/pichwai_mural_1.jpg",
    excerpt: "Exploring the intersection of tradition and modern scale in this deep dive into environmental chemistry...",
    content: "Art on an architectural scale isn't just about vision—it's about environmental chemistry. In the high-humidity climate of Noida and NCR, the choice of pigment and binder determines whether a mural lasts a decade or a season.\n\nAt FastArt Pro, we specialize in industrial-grade applications that preserve the 'Raw Excellence' of every stroke. We utilize specialized UV-resistant coatings and moisture-wicking primers that allow the substrate to 'breathe' while locking in the vibrancy of the pigments.\n\nEvery wall has a personality. A brick façade in a Gurgaon corporate park requires a different technical approach than a smooth, plastered showroom wall in New Delhi.",
    readTime: "8 Min Read",
    author: "FastArt Studio Elite"
  },
  {
    slug: "graffiti-boardrooms",
    title: "Graffiti: From Alleyways to Boardrooms",
    category: "Culture",
    date: "March 25, 2026",
    img: "/images/pub_graffiti.jpg",
    excerpt: "How street art transitioned from counter-culture to the ultimate brand differentiator...",
    content: "The boardroom used to be a place of beige walls and framed certificates. Today, it's a canvas for disruption. Graffiti is no longer viewed as vandalism; it's the visual language of innovation.\n\nWe've seen a massive shift in how corporate India views spatial identity. In Noida's tech hubs, companies are ditching stock photography for custom graffiti pieces that reflect their brand's 'Unfiltered' energy. This article explores why the street aesthetic is winning in the corporate world.",
    readTime: "6 Min Read",
    author: "Artist Heera"
  },
  {
    slug: "pichwai-history",
    title: "Modern Pichwai: A Journey in Scale",
    category: "Heritage",
    date: "March 15, 2026",
    img: "/images/pichwai_mural_1.jpg",
    excerpt: "Scaling 400 years of tradition onto 40-foot architectural canvases...",
    content: "Pichwai traditionally lives on cloth, small enough to be portable, detailed enough to be divine. But what happens when you take that detail and stretch it across a three-story residential facade?\n\nThe challenge is maintaining the 'Divine Precision' while managing the sheer physical scale. Our team uses specialized projection mapping to ensure every lotus flower and gopi profile is anatomically perfect, even when viewed from a kilometer away.",
    readTime: "10 Min Read",
    author: "Heritage Lead"
  },
  {
    slug: "color-theory-2026",
    title: "Terracotta & Gold: The 2026 Palette",
    category: "Trends",
    date: "March 10, 2026",
    img: "/images/home_interior.jpg",
    excerpt: "Why the earth-tone revival is dominating luxury architectural finishes this year...",
    content: "As we move further into a digital-first era, our physical spaces are seeking grounding. The 2026 palette is dominated by 'Earthly Sovereignty'—deep terracottas, muted ochres, and high-contrast gold leaf accents.\n\nIn our latest projects across Noida, we've integrated these tones to create warmth in otherwise cold, modern architectural shells. This trend isn't just about color; it's about the texture of the pigment itself.",
    readTime: "5 Min Read",
    author: "Design Lead"
  }
];
