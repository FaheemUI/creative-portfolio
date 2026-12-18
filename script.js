/* ==========================================================================
   Portfolio Interactions, Case Study Modal & Filtering
   ========================================================================== */

document.documentElement.classList.remove('no-js');

/* ==========================================================================
   Theme Toggle — dark (default) <-> light, remembered in localStorage
   ========================================================================== */
const THEME_KEY = 'fj-theme';
const themeToggleBtn = document.getElementById('theme-toggle');

const applyTheme = (theme) => {
  const isLight = theme === 'light';
  const root = document.documentElement;

  if (isLight) root.setAttribute('data-theme', 'light');
  else root.removeAttribute('data-theme');

  if (themeToggleBtn) {
    const label = isLight ? 'Switch to dark theme' : 'Switch to light theme';
    themeToggleBtn.setAttribute('aria-pressed', String(isLight));
    themeToggleBtn.setAttribute('aria-label', label);
    themeToggleBtn.setAttribute('title', label);
  }

  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (err) {
    /* storage unavailable (private mode) — theme still applies for this page */
  }
};

let storedTheme = 'dark';
try {
  storedTheme = localStorage.getItem(THEME_KEY) === 'light' ? 'light' : 'dark';
} catch (err) {
  storedTheme = 'dark';
}
applyTheme(storedTheme);

if (themeToggleBtn) {
  themeToggleBtn.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    applyTheme(next);
  });
}

const CASE_STUDIES = {
  'healthcare-web': {
    live: 'https://www.healthcareinternational.in/',
    title: 'Healthcare Website & Landing Page Design',
    category: 'UI/UX & Web',
    year: 'Selected Project',
    subtitle: 'Structured website and landing-page experiences for healthcare and service-focused clients.',
    image: 'assets/uiux-healthcare.jpg',
    isFullPage: true,
    client: 'Healthcare & Service Clients',
    role: 'UI/UX Designer',
    deliverables: 'Figma, Wireframing, Interactive Prototypes, Responsive Web',
    overview:
      'Planned page hierarchy, content sections, calls to action, navigation patterns, and visual components to make key medical and service information effortless to discover.',
    outcome:
      'Translated design concepts into interactive Figma prototypes with consistent typography, spacing, and visual hierarchy to communicate intended user flows clearly.'
  },
  'dermatology-clinic': {
    live: 'https://drroshniskinclinic.com/',
    title: 'Dermatology Clinic Digital Experience',
    category: 'UI/UX & Web',
    year: 'Selected Project',
    subtitle: 'Accessible clinic website concept centered on clear service presentation and conversion-oriented journeys.',
    image: 'assets/uiux-dermatology.jpg',
    isFullPage: true,
    client: 'Healthcare / Dermatology',
    role: 'UI/UX & Information Architect',
    deliverables: 'Information Architecture, Visual Direction, Interactive Prototype',
    overview:
      'Organized complex clinic treatments into intuitive sections so visitors can quickly understand services, navigate the site, and reach relevant booking or inquiry actions.',
    outcome:
      'Developed a clean, modern healthcare visual direction and interactive prototype demonstrating the complete experience from key entry points through primary user actions.'
  },
  'musical-school': {
    live: 'https://www.rmmusicstudios.net/',
    title: 'Musical School Website Experience',
    category: 'UI/UX & Web',
    year: 'Selected Project',
    subtitle: 'Modern website concept with structured course communication and intuitive navigation.',
    image: 'assets/uiux-music-school.jpg',
    isFullPage: true,
    client: 'Education / Music Academy',
    role: 'Web & UI/UX Designer',
    deliverables: 'Web Design, Responsive Layouts, Interactive Prototype',
    overview:
      'Designed page sections to communicate courses, schedules, and key actions clearly while maintaining a consistent, visually engaging layout system.',
    outcome:
      'Focused on responsive-friendly structure, clear visual hierarchy, and smooth interaction flow, packaged into an interactive prototype for stakeholder presentation.'
  },
  'forest-resort': {
    live: 'https://thewhisperingforest.in/',
    title: 'The Whispering Forest — Farmland & Resorts',
    category: 'UI/UX & Web',
    year: 'Selected Project',
    subtitle: 'Eco-resort and managed farmland web experience showcasing masterplans, site maps, and clubhouse living.',
    image: 'assets/uiux-forest-resort.jpg',
    isFullPage: true,
    client: 'Real Estate & Hospitality',
    role: 'UI/UX & Web Designer',
    deliverables: 'Web Design, Landing Page Architecture, Responsive UI',
    overview:
      'Structured a comprehensive scrolling experience covering vision, site highlights, interactive location maps, image galleries, plot profiles, and clubhouse amenities.',
    outcome:
      'Paired earth-toned visual storytelling with clear architectural sections and inquiry calls to action to drive site-visit bookings and investor trust.'
  },
  'graphic-casa-di-gelatos': {
    title: 'Casa Di Gelatos — Social & Brand Creatives',
    category: 'Graphic Design',
    year: '3 Creatives',
    subtitle: 'Artisanal dessert and gelato campaign visuals designed for appetite appeal and brand recall.',
    image: 'assets/portfolio/graphic/Casa Di Gelatos/01.jpg',
    gallery: [
      'assets/portfolio/graphic/Casa Di Gelatos/01.jpg',
      'assets/portfolio/graphic/Casa Di Gelatos/02.jpg',
      'assets/portfolio/graphic/Casa Di Gelatos/03.jpg'
    ],
    client: 'Casa Di Gelatos',
    role: 'Graphic & Social Media Designer',
    deliverables: 'Adobe Photoshop, Social Campaign Creatives, Visual Direction',
    overview:
      'Crafted rich, food-focused social media creatives highlighting signature gelato flavors with clean typography and cohesive color grading.',
    outcome:
      'Delivered a consistent 3-part social visual series tailored for Instagram engagement and seasonal brand promotions.'
  },
  'graphic-ecoline': {
    title: 'Ecoline Clothing — Apparel & Accessories',
    category: 'Graphic Design',
    year: 'Selected Project',
    subtitle: 'E-commerce product banners, Valentine’s campaign drops, and Luxe Edition accessory creatives.',
    image: 'assets/portfolio/graphic/ecoline clothing/Collared T-Shirt 1.png',
    gallery: [
      'assets/portfolio/graphic/ecoline clothing/Collared T-Shirt 1.png',
      'assets/portfolio/graphic/ecoline clothing/Couple Valentine\'s 3.png',
      'assets/portfolio/graphic/ecoline clothing/Men\'s Valentine\u2019s 2.png',
      'assets/portfolio/graphic/ecoline clothing/Womens\'s Valentine\'s 1.png',
      'assets/portfolio/graphic/ecoline clothing/Quilted Jacket - Men 1 - Ecoline.png',
      'assets/portfolio/graphic/ecoline clothing/Quilted Jacket - Women 3 - Ecoline.png',
      'assets/portfolio/graphic/ecoline clothing/Sweetheart Top with tie Up Bow 2.png',
      'assets/portfolio/graphic/ecoline clothing/Women\'s Cotton Dual Neck Tank Top 2.png',
      'assets/portfolio/graphic/ecoline clothing/Vegan Leather based Adjustable Crossbody Sling Bag - Luxe Edition 5.png',
      'assets/portfolio/graphic/ecoline clothing/Vegan Leather based Laptop Bag - Luxe Edition 3.png',
      'assets/portfolio/graphic/ecoline clothing/Vegan Leather based Statement Floral Office Totes - Luxe Edition 6.png'
    ],
    client: 'Ecoline Clothing',
    role: 'Graphic & E-Commerce Designer',
    deliverables: 'Product Launch Graphics, Seasonal Campaigns, Storefront Visuals',
    overview:
      'Designed a product and campaign creative suite covering apparel drops, Valentine’s specials, and vegan leather accessories.',
    outcome:
      'Unified product storytelling across social feeds and catalog listings with crisp typography and lifestyle framing.'
  },
  'graphic-evara': {
    title: 'Evara — Brand Campaign Suite',
    category: 'Graphic Design',
    year: '10 Creatives',
    subtitle: 'Cohesive 10-post brand campaign combining editorial layout, product focus, and clean hierarchy.',
    image: 'assets/portfolio/graphic/evara/03.jpg',
    gallery: [
      'assets/portfolio/graphic/evara/03.jpg',
      'assets/portfolio/graphic/evara/07.jpg',
      'assets/portfolio/graphic/evara/52368261.jpg',
      'assets/portfolio/graphic/evara/52368262.jpg',
      'assets/portfolio/graphic/evara/52368263.jpg',
      'assets/portfolio/graphic/evara/52368264.jpg',
      'assets/portfolio/graphic/evara/52368265.jpg',
      'assets/portfolio/graphic/evara/52368266.jpg',
      'assets/portfolio/graphic/evara/52368267.jpg',
      'assets/portfolio/graphic/evara/52368268.jpg'
    ],
    client: 'Evara',
    role: 'Visual & Graphic Designer',
    deliverables: 'Social Media Grid, Campaign Creatives, Brand Consistency',
    overview:
      'Built a 10-asset visual campaign balancing minimal typography, warm lighting, and clear product positioning.',
    outcome:
      'Established a recognizable feed aesthetic ready for paid social and organic brand awareness.'
  },
  'graphic-mak-home': {
    title: 'MAK Home — Interiors & Lifestyle',
    category: 'Graphic Design',
    year: '4 Creatives',
    subtitle: 'Carousel and social post designs crafted for modern home and interior collections.',
    image: 'assets/portfolio/graphic/MAK Home/01.png',
    gallery: [
      'assets/portfolio/graphic/MAK Home/01.png',
      'assets/portfolio/graphic/MAK Home/02.png',
      'assets/portfolio/graphic/MAK Home/Carousal 06.jpg',
      'assets/portfolio/graphic/MAK Home/post 02.png'
    ],
    client: 'MAK Home',
    role: 'Graphic Designer',
    deliverables: 'Instagram Carousels, Social Posts, Adobe Photoshop',
    overview:
      'Designed clean interior showcase posts and carousel slides emphasizing spatial warmth, material detail, and brand elegance.',
    outcome:
      'Provided ready-to-publish social assets built for high save and share rates.'
  },
  'graphic-recharge-kit': {
    title: 'Recharge Kit — Product & Social Series',
    category: 'Graphic Design',
    year: '14 Creatives',
    subtitle: 'High-energy 14-piece digital campaign highlighting benefits, usage, and product packaging.',
    image: 'assets/portfolio/graphic/recharge kit/73289428.jpg',
    gallery: [
      'assets/portfolio/graphic/recharge kit/73289428.jpg',
      'assets/portfolio/graphic/recharge kit/73289429.jpg',
      'assets/portfolio/graphic/recharge kit/73289430.jpg',
      'assets/portfolio/graphic/recharge kit/73289431.jpg',
      'assets/portfolio/graphic/recharge kit/73289432.jpg',
      'assets/portfolio/graphic/recharge kit/73289433.jpg',
      'assets/portfolio/graphic/recharge kit/73289434.jpg',
      'assets/portfolio/graphic/recharge kit/73289435.jpg',
      'assets/portfolio/graphic/recharge kit/73289436.jpg',
      'assets/portfolio/graphic/recharge kit/73289437.jpg',
      'assets/portfolio/graphic/recharge kit/73289438.jpg',
      'assets/portfolio/graphic/recharge kit/73289439.jpg',
      'assets/portfolio/graphic/recharge kit/73289440.jpg',
      'assets/portfolio/graphic/recharge kit/73289441.jpg'
    ],
    client: 'Recharge Kit',
    role: 'Campaign & Graphic Designer',
    deliverables: '14-Asset Social Campaign, Ad Creatives, Product Highlights',
    overview:
      'Produced a 14-creative performance marketing and social media set designed to communicate product value at a glance.',
    outcome:
      'Maintained visual punch and scannable callouts across every ad variation.'
  },
  'graphic-revaya': {
    title: 'Revaya — E-Commerce & Promo Banners',
    category: 'Graphic Design',
    year: '16 Creatives',
    subtitle: 'Full-funnel promotional suite including desktop/mobile banners, BOGO offers, and social posts.',
    image: 'assets/portfolio/graphic/revaya/BOGO banner (desktop).jpg',
    gallery: [
      'assets/portfolio/graphic/revaya/BOGO banner (desktop).jpg',
      'assets/portfolio/graphic/revaya/Anniversary banner (mobile).jpg',
      'assets/portfolio/graphic/revaya/09.jpg',
      'assets/portfolio/graphic/revaya/14.jpg',
      'assets/portfolio/graphic/revaya/25.jpg',
      'assets/portfolio/graphic/revaya/26.jpg',
      'assets/portfolio/graphic/revaya/27.jpg',
      'assets/portfolio/graphic/revaya/28.jpg',
      'assets/portfolio/graphic/revaya/1486.jpg',
      'assets/portfolio/graphic/revaya/1487.jpg',
      'assets/portfolio/graphic/revaya/1488.jpg',
      'assets/portfolio/graphic/revaya/1489.jpg',
      'assets/portfolio/graphic/revaya/1490.png',
      'assets/portfolio/graphic/revaya/1491.png',
      'assets/portfolio/graphic/revaya/1492.png',
      'assets/portfolio/graphic/revaya/square.png'
    ],
    client: 'Revaya',
    role: 'Brand & Performance Designer',
    deliverables: 'Web Banners, Mobile Promos, Social Creatives (16 Assets)',
    overview:
      'Developed responsive desktop and mobile promotional banners alongside 14 social campaign creatives for anniversary and BOGO launches.',
    outcome:
      'Delivered cohesive conversion-focused visuals across web storefront and social channels.'
  },
  'graphic-skill-masters': {
    title: 'Skill Masters — Education & Growth',
    category: 'Graphic Design',
    year: '5 Creatives',
    subtitle: 'Bold, structured graphics built for student engagement, course highlights, and brand announcements.',
    image: 'assets/portfolio/graphic/Skill Masters/01.jpg',
    gallery: [
      'assets/portfolio/graphic/Skill Masters/01.jpg',
      'assets/portfolio/graphic/Skill Masters/02.jpg',
      'assets/portfolio/graphic/Skill Masters/03.jpg',
      'assets/portfolio/graphic/Skill Masters/004+.jpg',
      'assets/portfolio/graphic/Skill Masters/brand new day.png'
    ],
    client: 'Skill Masters',
    role: 'Graphic Designer',
    deliverables: 'Social Media Graphics, Typography, Campaign Visuals',
    overview:
      'Designed clear, high-contrast educational campaign posts that communicate course value and calls to action immediately.',
    outcome:
      'Strengthened brand recognition across student-facing social announcements.'
  },
  'graphic-steel-pulse': {
    title: 'Steel Pulse — Fitness & Industrial Brand',
    category: 'Graphic Design',
    year: '8 Creatives',
    subtitle: 'High-impact typographic and dark-toned visual series crafted for strength and momentum.',
    image: 'assets/portfolio/graphic/steel pulse/Steel Pulse 8.jpg',
    gallery: [
      'assets/portfolio/graphic/steel pulse/Steel Pulse 8.jpg',
      'assets/portfolio/graphic/steel pulse/Steel Pulse 9.jpg',
      'assets/portfolio/graphic/steel pulse/17.jpg',
      'assets/portfolio/graphic/steel pulse/18.jpg',
      'assets/portfolio/graphic/steel pulse/19.jpg',
      'assets/portfolio/graphic/steel pulse/20.jpg',
      'assets/portfolio/graphic/steel pulse/21.jpg',
      'assets/portfolio/graphic/steel pulse/25.jpg'
    ],
    client: 'Steel Pulse',
    role: 'Visual & Graphic Designer',
    deliverables: 'Campaign Posters, Social Media Visuals (8 Assets)',
    overview:
      'Created an 8-part visual series combining bold kinetic typography, gritty textures, and high-contrast lighting.',
    outcome:
      'Built an unmistakable, energetic visual identity across all digital touchpoints.'
  },
  'graphic-tte-galaxy': {
    title: 'TTE Galaxy — Product & Retail Creatives',
    category: 'Graphic Design',
    year: '6 Creatives',
    subtitle: 'Clean product-centric banners and social creatives engineered for retail clarity.',
    image: 'assets/portfolio/graphic/TTE Galaxy/02.jpg',
    gallery: [
      'assets/portfolio/graphic/TTE Galaxy/02.jpg',
      'assets/portfolio/graphic/TTE Galaxy/04.jpg',
      'assets/portfolio/graphic/TTE Galaxy/10.jpg',
      'assets/portfolio/graphic/TTE Galaxy/B3.jpg',
      'assets/portfolio/graphic/TTE Galaxy/B4.jpg',
      'assets/portfolio/graphic/TTE Galaxy/CH3.jpg'
    ],
    client: 'TTE Galaxy',
    role: 'Graphic Designer',
    deliverables: 'Product Banners, Social Creatives (6 Assets)',
    overview:
      'Designed 6 product and promotional layouts balancing clear pricing/feature callouts with clean product staging.',
    outcome:
      'Ready-to-run retail visuals optimized for fast visual comprehension.'
  },
  'graphic-zavora': {
    title: 'Zavora — Furniture & Storefront Banners',
    category: 'Graphic Design',
    year: '10 Creatives',
    subtitle: 'Desktop hero banners and luxury furniture category visuals for chairs, coffee tables, and sideboards.',
    image: 'assets/portfolio/graphic/zavora/Banner 02 (Desktop).jpg',
    gallery: [
      'assets/portfolio/graphic/zavora/Banner 02 (Desktop).jpg',
      'assets/portfolio/graphic/zavora/Banner 04 (Desktop).jpg',
      'assets/portfolio/graphic/zavora/Banner 15.jpg',
      'assets/portfolio/graphic/zavora/Banner 16.jpg',
      'assets/portfolio/graphic/zavora/Banner 17.jpg',
      'assets/portfolio/graphic/zavora/Banner 18.jpg',
      'assets/portfolio/graphic/zavora/Banner 19.jpg',
      'assets/portfolio/graphic/zavora/Chair.jpg',
      'assets/portfolio/graphic/zavora/Coffee Table.jpg',
      'assets/portfolio/graphic/zavora/Sideboard.jpg'
    ],
    client: 'Zavora',
    role: 'E-Commerce & Brand Designer',
    deliverables: 'Desktop Web Banners, Category Cards, Editorial Layout',
    overview:
      'Crafted 10 storefront banners and category highlights showcasing minimalist furniture pieces with refined editorial typography.',
    outcome:
      'Elevated storefront presentation with cohesive luxury framing across desktop and category pages.'
  },
  'graphic-misu': {
    title: 'Misu — Pet Store Campaign Creatives',
    category: 'Graphic Design',
    year: '18 Creatives',
    subtitle: 'Playful product posts, hero banners, and seasonal promo creatives for the Misu pet store brand.',
    image: 'assets/portfolio/graphic/misu/misu.jpg',
    gallery: [
      'assets/portfolio/graphic/misu/misu.jpg',
      'assets/portfolio/graphic/misu/1470.png',
      'assets/portfolio/graphic/misu/1474.png',
      'assets/portfolio/graphic/misu/1475.jpg',
      'assets/portfolio/graphic/misu/1476.jpg',
      'assets/portfolio/graphic/misu/1477.jpg',
      'assets/portfolio/graphic/misu/1478.jpg',
      'assets/portfolio/graphic/misu/1479.jpg',
      'assets/portfolio/graphic/misu/1480.jpg',
      'assets/portfolio/graphic/misu/1481.jpg',
      'assets/portfolio/graphic/misu/1482.jpg',
      'assets/portfolio/graphic/misu/1483.jpg',
      'assets/portfolio/graphic/misu/1484.jpg',
      'assets/portfolio/graphic/misu/buy 3 @499 - desktop.jpg',
      'assets/portfolio/graphic/misu/hero banner 2 - mobile.jpg',
      'assets/portfolio/graphic/misu/hero banner 4 - mobile.jpg',
      'assets/portfolio/graphic/misu/hero banner 5.jpg',
      'assets/portfolio/graphic/misu/misu - christmas.jpg'
    ],
    client: 'Misu Pet Store',
    role: 'Graphic Designer',
    deliverables: 'Social Posts, Web & Mobile Banners, Seasonal Campaigns (18 Assets)',
    overview:
      'Designed an 18-piece creative set for Misu covering daily product posts, desktop and mobile hero banners, and seasonal promotions in a warm, playful visual language.',
    outcome:
      'Gave the pet retail brand a consistent, scroll-stopping feed and storefront presence across campaigns.'
  },
  'video-ai': {
    title: 'AI Commercial & Generative Video',
    category: 'Video & Motion',
    year: 'AI Video',
    subtitle: 'Generative AI video production combining visual direction, pacing, and sound design.',
    image: 'assets/project-5.svg',
    videos: [
      { label: 'AI Commercial Cut', src: 'assets/portfolio/video/AI/final.mp4' }
    ],
    client: 'AI Production Showcase',
    role: 'AI Video Director & Editor',
    deliverables: 'AI Video Generation, Editing, Sound & Color Grading',
    overview:
      'Directed and edited an AI-generated commercial sequence blending generative shots with tight editorial pacing and audio polish.',
    outcome:
      'Demonstrates rapid, high-impact visual storytelling using modern AI video workflows.'
  },
  'video-influencer': {
    title: 'Influencer Campaign Edits',
    category: 'Video & Motion',
    year: '3 Reels',
    subtitle: 'Creator-led promotional reels edited for retention, captions, and brand integration (TTE & Lakme).',
    image: 'assets/project-5.svg',
    videos: [
      { label: 'Angel x TTE (Cut 01)', src: 'assets/portfolio/video/Influencer/Angel x TTE 01.mp4' },
      { label: 'Angel x TTE (Cut 02)', src: 'assets/portfolio/video/Influencer/Angel x TTE.mp4' },
      { label: 'Kushi x Lakme', src: 'assets/portfolio/video/Influencer/Kushi x  Lakme.mp4' }
    ],
    client: 'TTE & Lakme Collaborations',
    role: 'Video Editor',
    deliverables: 'Reels Editing, Hook Pacing, Subtitles & Color',
    overview:
      'Edited 3 creator collaboration reels featuring fast hook pacing, clean B-roll cutaways, and branded callouts.',
    outcome:
      'Built for high watch-through rates across Instagram Reels and YouTube Shorts.'
  },
  'video-motion': {
    title: 'Motion Graphics & Brand Reels',
    category: 'Video & Motion',
    year: '4 Videos',
    subtitle: 'Kinetic brand animations, logo reveals, and promotional motion reels (Trinetrix, Syncorb & more).',
    image: 'assets/project-6.svg',
    videos: [
      { label: 'Trinetrix Brand Motion', src: 'assets/portfolio/video/Motion/Trinetrix.mp4' },
      { label: 'AR x Syncorb', src: 'assets/portfolio/video/Motion/ar x syncorb.mp4' },
      { label: 'Motion Reference Cut', src: 'assets/portfolio/video/Motion/ref.mp4' },
      { label: 'Motion Reel 720p', src: 'assets/portfolio/video/Motion/fcc59aa32b4cbfe50370894294931c88_720w.mp4' }
    ],
    client: 'Trinetrix, Syncorb & Brand Campaigns',
    role: 'Motion Designer & Video Editor',
    deliverables: 'After Effects, DaVinci Resolve, Motion Graphics',
    overview:
      'Produced 4 motion graphic deliverables ranging from corporate brand explainers to kinetic social animations.',
    outcome:
      'Translated static brand identities into fluid, high-impact motion assets.'
  },
  'profile-explorex': {
    title: 'Explorex — Brand Profile',
    category: 'Brand Profile',
    year: 'PDF Deck',
    subtitle: 'Comprehensive brand profile and visual presentation deck designed for Explorex.',
    image: 'assets/project-2.jpg',
    pdf: 'assets/portfolio/brand-profile/Explorex.pdf',
    client: 'Explorex',
    role: 'Brand & Presentation Designer',
    deliverables: 'Brand Profile PDF, Editorial Grid, Visual System',
    overview:
      'Structured a multi-page brand profile communicating Explorex’s positioning, offerings, and visual identity in a clean editorial layout.',
    outcome:
      'Delivered a print- and screen-ready PDF deck for client pitches and stakeholder reviews.'
  },
  'profile-markhor': {
    title: 'Markhor — Brand Profile',
    category: 'Brand Profile',
    year: 'PDF Deck',
    subtitle: 'Identity showcase and corporate brand profile deck crafted for Markhor.',
    image: 'assets/project-2.jpg',
    pdf: 'assets/portfolio/brand-profile/Markhor Profile.pdf',
    client: 'Markhor',
    role: 'Brand & Editorial Designer',
    deliverables: 'Corporate Profile PDF, Typography, Layout Architecture',
    overview:
      'Designed an authoritative brand profile balancing bold imagery, structured data points, and consistent brand typography.',
    outcome:
      'Equips the brand with a cohesive credential deck for B2B and partner outreach.'
  }
};

document.addEventListener('DOMContentLoaded', () => {
  /* 1. Live Clock in Hero */
  const clockEl = document.getElementById('local-clock');
  const updateClock = () => {
    if (!clockEl) return;
    const now = new Date();
    const formatted = now.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
    clockEl.textContent = `LOCAL ${formatted}`;
  };
  updateClock();
  setInterval(updateClock, 30000);

  /* 2. Scroll Reveal Observer (with subtle stagger for cards) */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    reveals.forEach((el, idx) => {
      if (el.classList.contains('project-card')) {
        el.style.transitionDelay = `${(idx % 3) * 80}ms`;
      }
      observer.observe(el);
    });
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  /* 2b. Scroll-Spy for Section Rail & Navbar */
  const sections = document.querySelectorAll('main > section[id]');
  const railDots = document.querySelectorAll('.rail-dot');

  if (sections.length && railDots.length && 'IntersectionObserver' in window) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          if (!id) return;

          railDots.forEach((dot) => {
            dot.classList.toggle('is-active', dot.dataset.section === id);
          });
        });
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0 }
    );
    sections.forEach((sec) => {
      if (sec.id) spyObserver.observe(sec);
    });
  }

  /* 3. Archive Page Cards */
  const projectCards = document.querySelectorAll('.project-card');

  /* Return focus to the element that opened an overlay. If that element is gone
     or not focusable (e.g. <body>), blur out instead so focus is never left
     stranded inside a hidden dialog. */
  const restoreFocus = (el) => {
    const usable = el && el.isConnected && el !== document.body && el.getClientRects().length > 0;
    if (usable) {
      el.focus();
    } else if (document.activeElement && document.activeElement !== document.body) {
      document.activeElement.blur();
    }
  };

  /* 4. Case Study Modal */
  const modal = document.getElementById('project-modal');
  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalClose = document.getElementById('modal-close');
  let lastFocusedEl = null;

  const openModal = (projectId) => {
    const data = CASE_STUDIES[projectId];
    if (!data || !modal) return;

    document.getElementById('modal-category').textContent = data.category;
    document.getElementById('modal-year').textContent = data.year;
    document.getElementById('modal-title').textContent = data.title;
    document.getElementById('modal-subtitle').textContent = data.subtitle;
    const liveLink = document.getElementById('modal-live');
    if (liveLink) {
      liveLink.hidden = !data.live;
      if (data.live) liveLink.href = data.live;
    }
    const img = document.getElementById('modal-image');
    const imageWrap = img ? img.closest('.modal__image-wrap') : null;

    // Clean up any previous dynamic media (gallery strip, video player, pdf viewer)
    document.querySelectorAll('.modal__dynamic-media').forEach((el) => el.remove());

    if (imageWrap) {
      imageWrap.classList.toggle('modal__image-wrap--scroll', Boolean(data.isFullPage));
      imageWrap.classList.toggle('modal__image-wrap--media', Boolean(data.videos || data.pdf));
      imageWrap.scrollTop = 0;
    }

    if (data.videos && data.videos.length && imageWrap) {
      if (img) img.style.display = 'none';
      const wrap = document.createElement('div');
      wrap.className = 'modal__dynamic-media modal__video-box';
      const video = document.createElement('video');
      video.className = 'modal__video';
      video.controls = true;
      video.playsInline = true;
      video.preload = 'metadata';
      video.src = encodeURI(data.videos[0].src);
      wrap.appendChild(video);

      if (data.videos.length > 1) {
        const tabs = document.createElement('div');
        tabs.className = 'modal__media-tabs';
        data.videos.forEach((v, idx) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'modal__media-tab' + (idx === 0 ? ' is-active' : '');
          btn.textContent = v.label;
          btn.addEventListener('click', () => {
            tabs.querySelectorAll('.modal__media-tab').forEach((b) => b.classList.remove('is-active'));
            btn.classList.add('is-active');
            video.src = encodeURI(v.src);
            video.play().catch(() => {});
          });
          tabs.appendChild(btn);
        });
        wrap.appendChild(tabs);
      }
      imageWrap.appendChild(wrap);
    } else if (data.pdf && imageWrap) {
      if (img) img.style.display = 'none';
      const wrap = document.createElement('div');
      wrap.className = 'modal__dynamic-media modal__pdf-box';
      const pdfUrl = encodeURI(data.pdf);
      const frame = document.createElement('iframe');
      frame.className = 'modal__pdf-frame';
      frame.src = pdfUrl;
      frame.title = data.title;
      const bar = document.createElement('div');
      bar.className = 'modal__pdf-bar';
      bar.innerHTML = `<a href="${pdfUrl}" target="_blank" rel="noopener" class="btn btn--primary btn--sm">Open Full PDF &nearr;</a>`;
      wrap.appendChild(frame);
      wrap.appendChild(bar);
      imageWrap.appendChild(wrap);
    } else {
      if (img) {
        img.style.display = '';
        img.src = encodeURI(data.image);
        img.alt = data.title;
      }
      if (data.gallery && data.gallery.length > 1 && imageWrap) {
        const strip = document.createElement('div');
        strip.className = 'modal__dynamic-media modal__gallery-strip';
        data.gallery.forEach((src, idx) => {
          const thumbBtn = document.createElement('button');
          thumbBtn.type = 'button';
          thumbBtn.className = 'modal__gallery-thumb' + (idx === 0 ? ' is-active' : '');
          thumbBtn.setAttribute('aria-label', `View creative ${idx + 1} of ${data.gallery.length}`);
          const tImg = document.createElement('img');
          tImg.src = encodeURI(src);
          tImg.alt = `${data.title} ${idx + 1}`;
          tImg.loading = 'lazy';
          thumbBtn.appendChild(tImg);
          thumbBtn.addEventListener('click', () => {
            strip.querySelectorAll('.modal__gallery-thumb').forEach((b) => b.classList.remove('is-active'));
            thumbBtn.classList.add('is-active');
            if (img) img.src = encodeURI(src);
          });
          strip.appendChild(thumbBtn);
        });
        imageWrap.insertAdjacentElement('afterend', strip);
      }
    }
    document.getElementById('modal-client').textContent = data.client;
    document.getElementById('modal-role').textContent = data.role;
    document.getElementById('modal-deliverables').textContent = data.deliverables;
    document.getElementById('modal-overview').textContent = data.overview;
    document.getElementById('modal-outcome').textContent = data.outcome;

    lastFocusedEl = document.activeElement;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  };

  const closeModal = () => {
    if (!modal || !modal.classList.contains('is-open')) return;
    modal.querySelectorAll('video').forEach((v) => {
      v.pause();
      v.removeAttribute('src');
      v.load();
    });
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    restoreFocus(lastFocusedEl);
  };

  projectCards.forEach((card) => {
    const openCard = () => {
      if (typeof window.openProjectView === 'function' && window.openProjectView(card.dataset.projectId)) return;
      openModal(card.dataset.projectId);
    };
    card.addEventListener('click', (e) => {
      if (e.target.closest('a')) return; // live-site link inside the card
      openCard();
    });
    card.addEventListener('keydown', (e) => {
      if (e.target.closest('a')) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openCard();
      }
    });
  });

  /* 4b. Full-Page Screenshot Hover Scroll Metrics */
  const scrollMediaWraps = document.querySelectorAll('.project-card__media--scroll');
  const updateScrollMetrics = (wrap) => {
    const img = wrap.querySelector('img');
    if (!img || !img.complete) return;
    const distance = Math.max(0, img.offsetHeight - wrap.clientHeight);
    img.style.setProperty('--scroll-offset', `-${distance}px`);
    // per-wrap tuning: data-scroll-speed = px per second, data-scroll-max = duration cap
    const pxPerSec = Number(wrap.dataset.scrollSpeed) || 170;
    const maxDur = Number(wrap.dataset.scrollMax) || 9.5;
    const duration = Math.max(3.5, Math.min(maxDur, distance / pxPerSec));
    img.style.setProperty('--scroll-duration', `${duration.toFixed(2)}s`);
  };

  if (scrollMediaWraps.length) {
    scrollMediaWraps.forEach((wrap) => {
      const img = wrap.querySelector('img');
      if (!img) return;
      if (img.complete) {
        updateScrollMetrics(wrap);
      } else {
        img.addEventListener('load', () => updateScrollMetrics(wrap));
      }
      const card = wrap.closest('.project-card');
      if (card) {
        card.addEventListener('mouseenter', () => updateScrollMetrics(wrap));
        card.addEventListener('focusin', () => updateScrollMetrics(wrap));
      }
    });
    window.addEventListener('resize', () => {
      scrollMediaWraps.forEach(updateScrollMetrics);
    });
  }

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  /* 4c. Focus Trap for open overlays (project modal, booking modal, nav menu) */
  const FOCUSABLE_SELECTOR =
    'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;

    const openOverlay =
      document.querySelector('.project-fs.is-open') ||
      document.querySelector('.modal.is-open, .nav-overlay.is-open, .project-view.is-open');
    if (!openOverlay) return;

    const focusables = Array.from(openOverlay.querySelectorAll(FOCUSABLE_SELECTOR)).filter(
      (el) => el.getClientRects().length > 0
    );
    if (!focusables.length) return;

    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = document.activeElement;
    const outside = !openOverlay.contains(active);

    if (e.shiftKey && (active === first || outside)) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && (active === last || outside)) {
      e.preventDefault();
      first.focus();
    }
  });

  /* 5. Copy Email to Clipboard */
  const copyBtn = document.getElementById('copy-email-btn');
  const copyBadge = document.getElementById('copy-badge');
  if (copyBtn && copyBadge) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email;
      try {
        await navigator.clipboard.writeText(email);
        copyBadge.textContent = 'Copied!';
        setTimeout(() => {
          copyBadge.textContent = 'Copy';
        }, 2000);
      } catch {
        copyBadge.textContent = 'Select';
      }
    });
  }

  /* 6. Animated Burger Menu Overlay */
  const menuToggle = document.getElementById('menu-toggle');
  const navOverlay = document.getElementById('nav-overlay');
  if (menuToggle && navOverlay) {
    const toggleMenu = (forceClose = false) => {
      const isOpen = forceClose ? false : !navOverlay.classList.contains('is-open');
      const focusWasInside = navOverlay.contains(document.activeElement);
      navOverlay.classList.toggle('is-open', isOpen);
      menuToggle.classList.toggle('is-open', isOpen);
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      navOverlay.setAttribute('aria-hidden', String(!isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
      if (isOpen) {
        // Move focus into the menu so keyboard users land on its links
        const firstLink = navOverlay.querySelector('a[href]');
        if (firstLink) firstLink.focus();
      } else if (focusWasInside) {
        menuToggle.focus();
      }
    };

    menuToggle.addEventListener('click', () => toggleMenu());
    navOverlay.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => toggleMenu(true));
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navOverlay.classList.contains('is-open')) {
        toggleMenu(true);
      }
    });
  }

  /* 6b. Schedule Meeting Modal & Date/Time Picker */
  const openBookingBtn = document.getElementById('open-booking-btn');
  const bookingModal = document.getElementById('booking-modal');
  const bookingBackdrop = document.getElementById('booking-backdrop');
  const bookingClose = document.getElementById('booking-close');
  const calGrid = document.getElementById('cal-grid');
  const calMonthLabel = document.getElementById('cal-month-label');
  const calPrevBtn = document.getElementById('cal-prev');
  const calNextBtn = document.getElementById('cal-next');
  const bookingSummary = document.getElementById('booking-summary');
  const bookingSubmit = document.getElementById('booking-submit');
  const bookingTimeBtns = document.querySelectorAll('.booking-times .booking-pill');

  if (openBookingBtn && bookingModal) {
    let lastBookingFocus = null;
    const openBooking = () => {
      lastBookingFocus = document.activeElement;
      bookingModal.classList.add('is-open');
      bookingModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (bookingClose) bookingClose.focus();
    };
    const closeBooking = () => {
      if (!bookingModal.classList.contains('is-open')) return;
      bookingModal.classList.remove('is-open');
      bookingModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      restoreFocus(lastBookingFocus);
    };

    openBookingBtn.addEventListener('click', openBooking);
    if (bookingClose) bookingClose.addEventListener('click', closeBooking);
    if (bookingBackdrop) bookingBackdrop.addEventListener('click', closeBooking);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeBooking();
    });
  }

  if (calGrid && calMonthLabel && bookingSubmit) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let viewYear = today.getFullYear();
    let viewMonth = today.getMonth();
    let selectedDate = new Date(today);
    let selectedTime = '10 AM';

    const formatDateLabel = (date) =>
      date.toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      });

    const pad2 = (n) => String(n).padStart(2, '0');

    /* Build a Google Calendar event template link:
       - pre-filled date + time slot (1 hour, IST)
       - Google Meet location so a conferencing link can be attached
       - Faheem added as a guest, so booking it sends him the invite by mail */
    const buildGoogleCalendarLink = (dateStr) => {
      const hour12 = parseInt(selectedTime, 10) || 10;
      const isPM = /PM/i.test(selectedTime);
      const startHour = (hour12 % 12) + (isPM ? 12 : 0);

      const start = new Date(selectedDate);
      start.setHours(startHour, 0, 0, 0);
      const end = new Date(start.getTime() + 60 * 60 * 1000);

      const stamp = (d) =>
        `${d.getFullYear()}${pad2(d.getMonth() + 1)}${pad2(d.getDate())}` +
        `T${pad2(d.getHours())}${pad2(d.getMinutes())}00`;

      const activeScopeBtn = document.querySelector('.booking-scope.is-active');
      const bookingNoteInput = document.getElementById('booking-note');
      const bookingWaBtn = document.getElementById('booking-wa');
      const selectedScope = activeScopeBtn ? activeScopeBtn.dataset.scope : 'UI/UX & Web';

      const details = [
        'Hi Faheem,',
        '',
        `I would like to book a call on ${dateStr} at ${selectedTime} (IST).`,
        `Project focus: ${selectedScope}`,
        bookingNoteInput && bookingNoteInput.value.trim()
          ? `Note: ${bookingNoteInput.value.trim()}`
          : 'A little about what I am looking for:',
        '',
        'Google Meet: https://meet.google.com/new',
        '',
        'Booked from faheemj.portfolio'
      ].join('\n');

      const params = new URLSearchParams();
      params.set('action', 'TEMPLATE');
      params.set('text', `Meeting with Faheem J — ${selectedScope}`);
      params.set('dates', `${stamp(start)}/${stamp(end)}`);
      params.set('ctz', 'Asia/Kolkata');
      params.set('details', details);
      params.set('location', 'https://meet.google.com/new');
      params.append('add', 'faheemui635@gmail.com');

      if (bookingWaBtn) {
        const noteStr = bookingNoteInput && bookingNoteInput.value.trim() ? ` (${bookingNoteInput.value.trim()})` : '';
        const waText = encodeURIComponent(
          `Hi Faheem, I'd like to book a ${selectedScope} call on ${dateStr} at ${selectedTime} IST${noteStr}.`
        );
        bookingWaBtn.href = `https://wa.me/919176468416?text=${waText}`;
      }

      return `https://calendar.google.com/calendar/render?${params.toString()}`;
    };

    const updateBookingSummary = () => {
      const dateStr = formatDateLabel(selectedDate);
      const activeScope = document.querySelector('.booking-scope.is-active');
      const scopeLabel = activeScope ? activeScope.dataset.scope : 'UI/UX & Web';
      if (bookingSummary) {
        bookingSummary.textContent = `Selected: ${dateStr} at ${selectedTime} • ${scopeLabel}`;
      }
      // mailto fallback in case anything above throws
      const subject = encodeURIComponent(`Meeting Request — ${dateStr} at ${selectedTime}`);
      const body = encodeURIComponent(
        `Hi Faheem,\n\nI would like to schedule a call on ${dateStr} at ${selectedTime}.\n\nBest regards,`
      );
      try {
        bookingSubmit.href = buildGoogleCalendarLink(dateStr);
      } catch {
        bookingSubmit.href = `mailto:faheemui635@gmail.com?subject=${subject}&body=${body}`;
      }
    };

    const bookingScopeBtns = document.querySelectorAll('.booking-scope');
    const bookingNoteInput = document.getElementById('booking-note');
    bookingScopeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        bookingScopeBtns.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        updateBookingSummary();
      });
    });
    if (bookingNoteInput) {
      bookingNoteInput.addEventListener('input', updateBookingSummary);
    }

    const renderCalendar = () => {
      const monthDate = new Date(viewYear, viewMonth, 1);
      calMonthLabel.textContent = monthDate.toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric'
      });

      const isCurrentMonth =
        viewYear === today.getFullYear() && viewMonth === today.getMonth();
      if (calPrevBtn) calPrevBtn.disabled = isCurrentMonth;

      calGrid.innerHTML = '';
      const firstDayIndex = monthDate.getDay();
      const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

      for (let i = 0; i < firstDayIndex; i++) {
        const spacer = document.createElement('span');
        calGrid.appendChild(spacer);
      }

      for (let day = 1; day <= daysInMonth; day++) {
        const cellDate = new Date(viewYear, viewMonth, day);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'calendar__day';
        btn.textContent = String(day);

        const isPast = cellDate < today;
        const isToday = cellDate.getTime() === today.getTime();
        const isSelected = cellDate.getTime() === selectedDate.getTime();

        if (isPast) btn.disabled = true;
        if (isToday) btn.classList.add('is-today');
        if (isSelected) btn.classList.add('is-selected');

        btn.addEventListener('click', () => {
          selectedDate = cellDate;
          renderCalendar();
          updateBookingSummary();
        });

        calGrid.appendChild(btn);
      }
    };

    if (calPrevBtn) {
      calPrevBtn.addEventListener('click', () => {
        if (viewMonth === 0) {
          viewMonth = 11;
          viewYear -= 1;
        } else {
          viewMonth -= 1;
        }
        renderCalendar();
      });
    }

    if (calNextBtn) {
      calNextBtn.addEventListener('click', () => {
        if (viewMonth === 11) {
          viewMonth = 0;
          viewYear += 1;
        } else {
          viewMonth += 1;
        }
        renderCalendar();
      });
    }

    bookingTimeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        bookingTimeBtns.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        selectedTime = btn.dataset.time;
        updateBookingSummary();
      });
    });

    renderCalendar();
    updateBookingSummary();
  }

  /* 7. Custom Cursor (Desktop) */
  const cursor = document.getElementById('cursor');
  const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
  if (cursor && hasFinePointer) {
    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    let cursorRaf = null;

    const animateCursor = () => {
      cursorX += (mouseX - cursorX) * 0.18;
      cursorY += (mouseY - cursorY) * 0.18;
      cursor.style.transform = `translate(${cursorX}px, ${cursorY}px) translate(-50%, -50%)`;
      cursorRaf = requestAnimationFrame(animateCursor);
    };

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.classList.add('is-visible');
      // Only run the rAF loop while the cursor is actually on screen
      if (cursorRaf === null) {
        cursorX = mouseX;
        cursorY = mouseY;
        cursorRaf = requestAnimationFrame(animateCursor);
      }
    });

    document.addEventListener('mouseleave', () => {
      cursor.classList.remove('is-visible');
      if (cursorRaf !== null) {
        cancelAnimationFrame(cursorRaf);
        cursorRaf = null;
      }
    });

    projectCards.forEach((card) => {
      card.addEventListener('mouseenter', () => cursor.classList.add('is-project'));
      card.addEventListener('mouseleave', () => cursor.classList.remove('is-project'));
    });
  }

  /* 8. Right_V3 — Mini Canvas Game: Design Token Catcher */
  const gameCanvas  = document.getElementById('game-canvas');
  const gameWrap    = document.getElementById('game-wrap');
  const startScreen = document.getElementById('game-start');
  const overScreen  = document.getElementById('game-over');
  const startBtn    = document.getElementById('game-start-btn');
  const restartBtn  = document.getElementById('game-restart-btn');
  const finalScore  = document.getElementById('final-score');
  const hudScore    = document.getElementById('hud-score');
  const hudLevel    = document.getElementById('hud-level');
  const hudPips     = document.getElementById('hud-pips');

  if (gameCanvas && gameWrap) {
    const ctx = gameCanvas.getContext('2d');
    // Falling coins: logos of the AI, design and editing tools
    const TOOL_LOGOS = [
      ['assets/logos/figma.svg', 'Figma'],
      ['assets/logos/photoshop.svg', 'Photoshop'],
      ['assets/logos/illustrator.svg', 'Illustrator'],
      ['assets/logos/aftereffects.svg', 'After Effects'],
      ['assets/logos/premiere.svg', 'Premiere Pro'],
      ['assets/logos/davinci.svg', 'DaVinci'],
      ['assets/logos/chatgpt.svg', 'ChatGPT'],
      ['assets/logos/claude.svg', 'Claude'],
      ['assets/logos/gemini.svg', 'Gemini'],
      ['assets/logos/higgsfield.png', 'Higgsfield'],
      ['assets/logos/antigravity.svg', 'Antigravity']
    ].map(([src, label]) => {
      const img = new Image();
      img.src = src;
      return { img, label };
    });
    const ACCENT = '#d9c3a3';
    const BG     = '#0a0a0c';

    let W, H, dpr, raf;
    let running = false;
    let score = 0, lives = 3, level = 1;
    let celebrated100 = false;
    let tokens = [];
    let sparks = [];

    const launchCelebrationConfetti = () => {
      const existingToast = document.getElementById('reward-toast');
      if (existingToast) existingToast.remove();

      const confettiCanvas = document.createElement('canvas');
      confettiCanvas.className = 'confetti-canvas';
      confettiCanvas.setAttribute('aria-hidden', 'true');
      document.body.appendChild(confettiCanvas);

      const cctx = confettiCanvas.getContext('2d');
      const cw = (confettiCanvas.width = window.innerWidth);
      const ch = (confettiCanvas.height = window.innerHeight);
      const colors = ['#d9c3a3', '#ffffff', '#f59e0b', '#10b981', '#60a5fa', '#f472b6'];
      const pieces = Array.from({ length: 180 }, () => ({
        x: Math.random() * cw,
        y: -20 - Math.random() * ch * 0.4,
        w: 6 + Math.random() * 8,
        h: 4 + Math.random() * 6,
        vx: (Math.random() - 0.5) * 6,
        vy: 3 + Math.random() * 5,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.2,
        color: colors[Math.floor(Math.random() * colors.length)]
      }));

      const toast = document.createElement('div');
      toast.className = 'reward-toast';
      toast.id = 'reward-toast';
      toast.innerHTML = `
        <div class="reward-toast__text">
          <span class="mono-label">100 Points Unlocked!</span>
          <p>You won a free sample design for your business &mdash; screenshot this &amp; share!</p>
        </div>
        <div class="reward-toast__actions">
          <a href="https://wa.me/919176468416?text=Hey%20Faheem!%20I%20hit%20100%20points%20on%20your%20portfolio%20game%20for%20a%20free%20sample%20work!" target="_blank" rel="noopener" class="btn btn--primary btn--sm">WhatsApp</a>
          <a href="mailto:faheemui635@gmail.com?subject=100%20Points%20Unlocked%20-%20Free%20Sample%20Work" class="btn btn--ghost btn--sm">Email</a>
          <button type="button" class="work-deck__btn" id="reward-toast-close" aria-label="Dismiss">&times;</button>
        </div>
      `;
      document.body.appendChild(toast);
      const closeToastBtn = document.getElementById('reward-toast-close');
      if (closeToastBtn) closeToastBtn.addEventListener('click', () => toast.remove());

      const startTime = performance.now();
      const renderConfetti = (now) => {
        const elapsed = now - startTime;
        cctx.clearRect(0, 0, cw, ch);
        let active = false;
        for (let i = 0; i < pieces.length; i++) {
          const p = pieces[i];
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.05;
          p.rot += p.vrot;
          if (p.y < ch + 30) active = true;
          cctx.save();
          cctx.translate(p.x, p.y);
          cctx.rotate(p.rot);
          cctx.fillStyle = p.color;
          cctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          cctx.restore();
        }
        if (elapsed < 6000 && active) {
          requestAnimationFrame(renderConfetti);
        } else {
          confettiCanvas.remove();
        }
      };
      requestAnimationFrame(renderConfetti);
    };
    let paddle = { x: 0.5, w: 0, h: 0 };
    let spawnTimer = 0;
    let spawnRate = 100; // frames between spawns
    const keys = { left: false, right: false };

    const resize = () => {
      const rect = gameWrap.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = rect.width;
      H = rect.height;
      gameCanvas.width  = W * dpr;
      gameCanvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      paddle.w = W * 0.22;
      paddle.h = H * 0.038;
    };

    const getPaddleX = () => Math.max(paddle.w / 2, Math.min(W - paddle.w / 2, paddle.x * W));

    const spawnToken = () => {
      const size = W * 0.062;
      const tool = TOOL_LOGOS[Math.floor(Math.random() * TOOL_LOGOS.length)];
      tokens.push({
        x: size + Math.random() * (W - size * 2),
        y: -size,
        vy: (1.3 + Math.random() * 0.9) * (1 + level * 0.1),
        logo: tool.img,
        label: tool.label,
        size,
        hue: Math.random() > 0.2 ? ACCENT : '#fff',
        pulse: Math.random() * Math.PI * 2
      });
    };

    const spawnSparks = (x, y, color) => {
      for (let i = 0; i < 10; i++) {
        const angle = (Math.PI * 2 * i) / 10;
        sparks.push({
          x, y,
          vx: Math.cos(angle) * (1.5 + Math.random() * 2.5),
          vy: Math.sin(angle) * (1.5 + Math.random() * 2.5),
          alpha: 1,
          color
        });
      }
    };

    const setPips = () => {
      if (!hudPips) return;
      const pips = hudPips.querySelectorAll('.pip');
      pips.forEach((p, i) => p.classList.toggle('is-alive', i < lives));
    };

    const setHUD = () => {
      if (hudScore) hudScore.textContent = score;
      if (hudLevel) hudLevel.textContent = level;
      setPips();
    };

    const endGame = () => {
      running = false;
      cancelAnimationFrame(raf);
      if (finalScore) finalScore.textContent = score;
      overScreen.classList.remove('is-hidden');
    };

    const startGame = () => {
      score = 0; lives = 3; level = 1;
      celebrated100 = false;
      tokens = []; sparks = [];
      spawnRate = 100; spawnTimer = 0;
      paddle.x = 0.5;
      keys.left = false;
      keys.right = false;
      setHUD();
      startScreen.classList.add('is-hidden');
      overScreen.classList.add('is-hidden');
      running = true;
      loop();
    };

    const loop = () => {
      if (!running) return;
      raf = requestAnimationFrame(loop);

      // Clear
      ctx.fillStyle = BG;
      ctx.fillRect(0, 0, W, H);

      // Grid lines
      ctx.strokeStyle = 'rgba(255,255,255,0.03)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < W; gx += W / 8) {
        ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke();
      }

      // Keyboard movement (Arrow keys / A-D), only while the game is running
      if (keys.left) paddle.x -= 0.022;
      if (keys.right) paddle.x += 0.022;
      paddle.x = Math.max(0, Math.min(1, paddle.x));

      const px = getPaddleX();
      const py = H - H * 0.07;

      // Spawn
      spawnTimer++;
      if (spawnTimer >= spawnRate) {
        spawnToken();
        spawnTimer = 0;
        // Level up every 10 catches — gentle ramp so 100 is reachable
        level = 1 + Math.floor(score / 10);
        spawnRate = Math.max(55, 100 - level * 4);
      }

      // Update + draw tokens
      for (let i = tokens.length - 1; i >= 0; i--) {
        const t = tokens[i];
        t.y += t.vy;
        t.pulse += 0.08;

        // Catch check
        const dist = Math.abs(t.x - px);
        if (t.y + t.size >= py && t.y - t.size < py + paddle.h * 0.5 && dist < paddle.w / 2 + t.size * 0.5) {
          score++;
          setHUD();
          if (score >= 100 && !celebrated100) {
            celebrated100 = true;
            launchCelebrationConfetti();
          }
          spawnSparks(t.x, py, t.hue);
          tokens.splice(i, 1);
          continue;
        }

        // Miss
        if (t.y - t.size > H) {
          lives--;
          setHUD();
          if (lives <= 0) { endGame(); return; }
          tokens.splice(i, 1);
          continue;
        }

        // Coin: light disc + glowing accent ring
        const glow = 6 + Math.sin(t.pulse) * 3;
        ctx.beginPath();
        ctx.arc(t.x, t.y, t.size, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(250, 248, 243, 0.96)';
        ctx.fill();
        ctx.shadowColor = t.hue;
        ctx.shadowBlur  = glow;
        ctx.strokeStyle = t.hue;
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.shadowBlur = 0;

        // Tool logo (falls back to its name until the image is ready)
        const logo = t.logo;
        if (logo && logo.complete && logo.naturalWidth > 0) {
          const fit = Math.min((t.size * 1.5) / logo.naturalWidth, (t.size * 1.05) / logo.naturalHeight);
          const dw = logo.naturalWidth * fit;
          const dh = logo.naturalHeight * fit;
          ctx.drawImage(logo, t.x - dw / 2, t.y - dh / 2, dw, dh);
        } else {
          ctx.font = `bold ${t.size * 0.42}px 'Space Mono', monospace`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = '#14141a';
          ctx.fillText(t.label, t.x, t.y);
        }
      }

      // Update + draw sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx; s.y += s.vy; s.alpha -= 0.055;
        if (s.alpha <= 0) { sparks.splice(i, 1); continue; }
        ctx.beginPath();
        ctx.arc(s.x, s.y, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(217,195,163,${s.alpha})`;
        ctx.fill();
      }

      // Draw paddle
      const pr = paddle.h / 2;
      const gradient = ctx.createLinearGradient(px - paddle.w / 2, 0, px + paddle.w / 2, 0);
      gradient.addColorStop(0, 'rgba(217,195,163,0.1)');
      gradient.addColorStop(0.5, 'rgba(217,195,163,0.75)');
      gradient.addColorStop(1, 'rgba(217,195,163,0.1)');

      ctx.shadowColor = ACCENT;
      ctx.shadowBlur  = 14;
      ctx.beginPath();
      ctx.roundRect(px - paddle.w / 2, py, paddle.w, paddle.h, pr);
      ctx.fillStyle = gradient;
      ctx.fill();
      ctx.strokeStyle = `rgba(217,195,163,0.9)`;
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.shadowBlur = 0;
    };

    // Controls
    gameWrap.addEventListener('mousemove', (e) => {
      if (!running) return;
      const rect = gameWrap.getBoundingClientRect();
      paddle.x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    });

    gameWrap.addEventListener('touchmove', (e) => {
      if (!running) return;
      e.preventDefault();
      const rect = gameWrap.getBoundingClientRect();
      paddle.x = Math.max(0, Math.min(1, (e.touches[0].clientX - rect.left) / rect.width));
    }, { passive: false });

    // Keyboard controls — Arrow keys or A/D while the game is running
    const isLeftKey = (key) => key === 'ArrowLeft' || key === 'a' || key === 'A';
    const isRightKey = (key) => key === 'ArrowRight' || key === 'd' || key === 'D';

    window.addEventListener('keydown', (e) => {
      if (!running) return;
      if (isLeftKey(e.key)) {
        keys.left = true;
        e.preventDefault(); // stop the page scrolling mid-game
      } else if (isRightKey(e.key)) {
        keys.right = true;
        e.preventDefault();
      }
    });

    window.addEventListener('keyup', (e) => {
      if (isLeftKey(e.key)) keys.left = false;
      else if (isRightKey(e.key)) keys.right = false;
    });

    window.addEventListener('blur', () => {
      keys.left = false;
      keys.right = false;
    });

    if (startBtn)   startBtn.addEventListener('click', startGame);
    if (restartBtn) restartBtn.addEventListener('click', startGame);
    window.addEventListener('resize', resize);

    resize();
  }

  /* ==========================================================================
     10. Footer — particle name (hover to scatter)
     ========================================================================== */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const footerName = document.getElementById('footer-name');
  const footerCanvas = document.getElementById('footer-name-canvas');

  if (footerName && footerCanvas && !prefersReducedMotion) {
    const fctx = footerCanvas.getContext('2d');
    const NAME = 'Faheem J';
    const REPEL_RADIUS = 82;

    let parts = [];
    let fw = 0;
    let fh = 0;
    let fRaf = null;
    let hot = false;
    let onScreen = false;
    let idleFrames = 0;
    let mx = -9999;
    let my = -9999;

    const buildNameParticles = () => {
      const rect = footerName.getBoundingClientRect();
      fw = Math.max(1, Math.round(rect.width));
      fh = Math.max(1, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      footerCanvas.width = Math.round(fw * dpr);
      footerCanvas.height = Math.round(fh * dpr);
      fctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const off = document.createElement('canvas');
      off.width = fw;
      off.height = fh;
      const octx = off.getContext('2d');

      // Extra-bold name fitted to the full width of the screen (title case)
      const fontAt = (s) => `800 ${s}px "Plus Jakarta Sans", sans-serif`;
      octx.font = fontAt(100);
      const m = octx.measureText(NAME);
      const wRatio = m.width / 100;
      const inkRatio = (m.actualBoundingBoxAscent + m.actualBoundingBoxDescent) / 100 || 0.95;
      const ascRatio = (m.actualBoundingBoxAscent || 72) / 100;

      const targetWidth = fw * 0.97;
      let size = wRatio > 0 ? targetWidth / wRatio : fh * 0.8;
      const maxSize = fh / inkRatio;
      if (size > maxSize) size = maxSize;

      octx.font = fontAt(size);
      octx.fillStyle = '#fff';
      octx.textAlign = 'center';
      octx.textBaseline = 'alphabetic';
      const baselineY = (fh - inkRatio * size) / 2 + ascRatio * size;
      octx.fillText(NAME, fw / 2, baselineY);

      const pixels = octx.getImageData(0, 0, fw, fh).data;
      const step = 2;
      parts = [];
      for (let y = 0; y < fh; y += step) {
        for (let x = 0; x < fw; x += step) {
          if (pixels[(y * fw + x) * 4 + 3] > 140) {
            parts.push({ x, y, hx: x, hy: y, vx: 0, vy: 0 });
          }
        }
      }
      idleFrames = 0;
    };

    const startNameLoop = () => {
      if (fRaf === null && onScreen) fRaf = requestAnimationFrame(drawName);
    };

    const drawName = () => {
      fctx.clearRect(0, 0, fw, fh);
      fctx.fillStyle = 'rgba(217, 195, 163, 0.94)';
      const dot = 1.7;
      let moving = false;

      for (let i = 0; i < parts.length; i++) {
        const p = parts[i];

        if (hot) {
          const dx = p.x - mx;
          const dy = p.y - my;
          const d2 = dx * dx + dy * dy;
          if (d2 < REPEL_RADIUS * REPEL_RADIUS && d2 > 0.01) {
            const d = Math.sqrt(d2);
            const force = (1 - d / REPEL_RADIUS) * 6;
            p.vx += (dx / d) * force;
            p.vy += (dy / d) * force;
          }
        }

        p.vx += (p.hx - p.x) * 0.055;
        p.vy += (p.hy - p.y) * 0.055;
        p.vx *= 0.88;
        p.vy *= 0.88;
        p.x += p.vx;
        p.y += p.vy;

        if (Math.abs(p.x - p.hx) > 0.12 || Math.abs(p.vx) > 0.12) moving = true;
        fctx.fillRect(p.x, p.y, dot, dot);
      }

      // Stop the loop once everything has settled and the cursor is away
      if (!hot && !moving) {
        idleFrames++;
        if (idleFrames > 24) {
          cancelAnimationFrame(fRaf);
          fRaf = null;
          return;
        }
      } else {
        idleFrames = 0;
      }
      fRaf = requestAnimationFrame(drawName);
    };

    const bootFooterName = () => {
      buildNameParticles();
      footerName.classList.add('is-active');
      startNameLoop();
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(bootFooterName);
    } else {
      bootFooterName();
    }

    footerName.addEventListener('mousemove', (e) => {
      const rect = footerCanvas.getBoundingClientRect();
      mx = e.clientX - rect.left;
      my = e.clientY - rect.top;
      if (!hot) {
        hot = true;
        footerName.classList.add('is-hot');
        idleFrames = 0;
        startNameLoop();
      }
    });

    footerName.addEventListener('mouseleave', () => {
      hot = false;
      footerName.classList.remove('is-hot');
      idleFrames = 0;
      startNameLoop();
    });

    if ('IntersectionObserver' in window) {
      const nameObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            onScreen = entry.isIntersecting;
            if (onScreen) startNameLoop();
          });
        },
        { rootMargin: '120px' }
      );
      nameObserver.observe(footerName);
    } else {
      onScreen = true;
      startNameLoop();
    }

    let nameResizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(nameResizeTimer);
      nameResizeTimer = setTimeout(() => {
        buildNameParticles();
        startNameLoop();
      }, 180);
    });
  }

  /* ==========================================================================
     11. About page — orbital stage (constellation + tilt + magnetic nodes)
     ========================================================================== */
  const heroStage = document.getElementById('hero-stage');
  const heroCanvas = document.getElementById('hero-canvas');

  if (heroStage && heroCanvas) {
    const hctx = heroCanvas.getContext('2d');
    const rings = document.getElementById('hero-rings');
    const glow = document.getElementById('hero-glow');
    const coords = document.getElementById('hero-coords');
    const stars = [];
    let hw = 0;
    let hh = 0;
    let stageRaf = null;
    let hx = 0;
    let hy = 0;
    let stageOnScreen = false;

    const buildStage = () => {
      const rect = heroStage.getBoundingClientRect();
      hw = Math.max(1, Math.round(rect.width));
      hh = Math.max(1, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      heroCanvas.width = Math.round(hw * dpr);
      heroCanvas.height = Math.round(hh * dpr);
      hctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      stars.length = 0;
      const cx = hw / 2;
      const cy = hh / 2;
      const radius = Math.min(hw, hh) / 2 - 4;
      for (let i = 0; i < 62; i++) {
        const angle = Math.random() * Math.PI * 2;
        const dist = Math.sqrt(Math.random()) * radius;
        stars.push({
          ox: cx + Math.cos(angle) * dist,
          oy: cy + Math.sin(angle) * dist,
          x: cx + Math.cos(angle) * dist,
          y: cy + Math.sin(angle) * dist,
          phase: Math.random() * Math.PI * 2,
          speed: 0.35 + Math.random() * 0.75,
          size: 0.6 + Math.random() * 1.2
        });
      }
    };

    const drawStage = (time) => {
      stageRaf = requestAnimationFrame(drawStage);
      hctx.clearRect(0, 0, hw, hh);

      const cx = hw / 2;
      const cy = hh / 2;
      const t = time / 1000;

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.x = s.ox + Math.cos(t * s.speed + s.phase) * 6 + hx * 12 * ((s.ox - cx) / (hw || 1));
        s.y = s.oy + Math.sin(t * s.speed + s.phase) * 6 + hy * 12 * ((s.oy - cy) / (hh || 1));
      }

      hctx.lineWidth = 1;
      for (let i = 0; i < stars.length; i++) {
        for (let j = i + 1; j < stars.length; j++) {
          const a = stars[i];
          const b = stars[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 5400) {
            hctx.strokeStyle = `rgba(217,195,163,${((1 - d2 / 5400) * 0.2).toFixed(3)})`;
            hctx.beginPath();
            hctx.moveTo(a.x, a.y);
            hctx.lineTo(b.x, b.y);
            hctx.stroke();
          }
        }
      }

      hctx.fillStyle = 'rgba(244,244,240,0.72)';
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        hctx.beginPath();
        hctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        hctx.fill();
      }

      if (typeof stageRipples !== 'undefined') {
        for (let i = stageRipples.length - 1; i >= 0; i--) {
          const rp = stageRipples[i];
          rp.r += 2.2;
          rp.alpha -= 0.018;
          if (rp.alpha <= 0) {
            stageRipples.splice(i, 1);
            continue;
          }
          hctx.beginPath();
          hctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
          hctx.strokeStyle = `rgba(217,195,163,${rp.alpha.toFixed(3)})`;
          hctx.lineWidth = 1.2;
          hctx.stroke();
        }
      }
    };

    const startStage = () => {
      if (stageRaf === null && stageOnScreen) stageRaf = requestAnimationFrame(drawStage);
    };

    buildStage();
    stageOnScreen = true;
    startStage();

    if ('IntersectionObserver' in window) {
      const stageObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            stageOnScreen = entry.isIntersecting;
            if (stageOnScreen) startStage();
            else if (stageRaf !== null) {
              cancelAnimationFrame(stageRaf);
              stageRaf = null;
            }
          });
        },
        { rootMargin: '100px' }
      );
      stageObserver.observe(heroStage);
    }

    heroStage.addEventListener('mousemove', (e) => {
      const rect = heroStage.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      hx = px * 2;
      hy = py * 2;

      if (rings) rings.style.transform = `rotateY(${(px * 18).toFixed(2)}deg) rotateX(${(-py * 18).toFixed(2)}deg)`;
      if (glow) {
        glow.style.left = `${((px + 0.5) * 100).toFixed(1)}%`;
        glow.style.top = `${((py + 0.5) * 100).toFixed(1)}%`;
      }
      if (coords) {
        const label = (v) => String(Math.round(v)).padStart(3, '0');
        coords.textContent = `X ${label((px + 0.5) * 100)} \u2022 Y ${label((py + 0.5) * 100)}`;
      }
    });

    heroStage.addEventListener('mouseleave', () => {
      hx = 0;
      hy = 0;
      if (rings) rings.style.transform = '';
      if (glow) {
        glow.style.left = '50%';
        glow.style.top = '50%';
      }
      if (coords) coords.textContent = 'X 050 \u2022 Y 050';
    });

    const spotlightTag = document.getElementById('stage-spotlight-tag');
    const spotlightText = document.getElementById('stage-spotlight-text');
    const stageRipples = [];
    const DISCIPLINE_INFO = {
      uiux: { tag: 'UI/UX & Web', text: 'Wireframes, Figma prototypes & conversion flows' },
      design: { tag: 'Brand & Visual', text: 'Original logos, identity systems & campaign art' },
      editing: { tag: 'Video & Motion', text: 'Rhythmic cuts, reels & kinetic brand graphics' }
    };

    heroStage.addEventListener('click', (e) => {
      if (e.target.closest('.hero-node')) return;
      const rect = heroStage.getBoundingClientRect();
      stageRipples.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        r: 4,
        alpha: 0.7
      });
    });

    heroStage.querySelectorAll('[data-magnetic]').forEach((node) => {
      const centered = node.classList.contains('hero-node--3');
      const reset = () => {
        node.style.transform = centered ? 'translateX(-50%)' : '';
        node.classList.remove('is-active');
        if (spotlightTag) spotlightTag.textContent = 'Interactive Map';
        if (spotlightText) spotlightText.textContent = 'Hover a node or click the canvas';
      };
      const activateNode = () => {
        node.classList.add('is-active');
        const key = node.dataset.discipline;
        const info = DISCIPLINE_INFO[key];
        if (info && spotlightTag && spotlightText) {
          spotlightTag.textContent = info.tag;
          spotlightText.textContent = info.text;
        }
      };
      node.addEventListener('mouseenter', activateNode);
      node.addEventListener('focus', activateNode);
      node.addEventListener('mousemove', (e) => {
        if (prefersReducedMotion) return;
        const r = node.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        const base = centered ? 'translateX(-50%) ' : '';
        node.style.transform = `${base}translate(${(dx * 0.3).toFixed(1)}px, ${(dy * 0.36).toFixed(1)}px)`;
      });
      node.addEventListener('mouseleave', reset);
      node.addEventListener('blur', reset);
    });

    let stageResizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(stageResizeTimer);
      stageResizeTimer = setTimeout(buildStage, 180);
    });
  }

  /* ==========================================================================
     12. Skills page — interactive radar chart
     ========================================================================== */
  const skillsCanvas = document.getElementById('skills-canvas');
  const skillLegendItems = document.querySelectorAll('.skills-legend__item');

  if (skillsCanvas) {
    const sctx = skillsCanvas.getContext('2d');
    const AXES = [
      { label: 'UI/UX', value: 0.95, detail: '95% — Wireframes, flows & conversion UI (Figma)' },
      { label: 'Web', value: 0.9, detail: '90% — Responsive landing pages & web systems' },
      { label: 'Brand', value: 0.88, detail: '88% — Original logos & visual identity (Illustrator)' },
      { label: 'Prototype', value: 0.92, detail: '92% — Interactive Figma prototypes & micro-states' },
      { label: 'Motion', value: 0.82, detail: '82% — Kinetic typography & campaign motion (After Effects)' },
      { label: 'Video', value: 0.8, detail: '80% — Rhythmic campaign edits (DaVinci & Premiere)' }
    ];
    const skillsReadoutTitle = document.getElementById('skills-readout-title');
    const skillsReadoutDetail = document.getElementById('skills-readout-detail');
    let lockedAxis = -1;

    let sw = 0;
    let sh = 0;
    let reveal = 0;
    let activeAxis = -1;
    let skillsRaf = null;
    let skillsOnScreen = false;

    const sizeSkillsCanvas = () => {
      const rect = skillsCanvas.getBoundingClientRect();
      sw = Math.max(1, Math.round(rect.width));
      sh = Math.max(1, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      skillsCanvas.width = Math.round(sw * dpr);
      skillsCanvas.height = Math.round(sh * dpr);
      sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawSkills = () => {
      sctx.clearRect(0, 0, sw, sh);
      const cx = sw / 2;
      const cy = sh / 2;
      const radius = Math.min(sw, sh) / 2 - 56;
      const n = AXES.length;
      const angleAt = (i) => (Math.PI * 2 * i) / n - Math.PI / 2;
      const pointAt = (i, k) => {
        const a = angleAt(i);
        return [cx + Math.cos(a) * radius * k, cy + Math.sin(a) * radius * k];
      };

      // rings
      sctx.lineWidth = 1;
      for (let ring = 1; ring <= 4; ring++) {
        const k = ring / 4;
        sctx.strokeStyle = ring === 4 ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.07)';
        sctx.beginPath();
        for (let i = 0; i < n; i++) {
          const [x, y] = pointAt(i, k);
          i === 0 ? sctx.moveTo(x, y) : sctx.lineTo(x, y);
        }
        sctx.closePath();
        sctx.stroke();
      }

      // axes
      for (let i = 0; i < n; i++) {
        const [x, y] = pointAt(i, 1);
        sctx.strokeStyle = i === activeAxis ? 'rgba(217,195,163,0.55)' : 'rgba(255,255,255,0.09)';
        sctx.beginPath();
        sctx.moveTo(cx, cy);
        sctx.lineTo(x, y);
        sctx.stroke();
      }

      // data polygon
      sctx.beginPath();
      for (let i = 0; i < n; i++) {
        const boost = i === activeAxis ? 0.09 : 0;
        const [x, y] = pointAt(i, Math.min(1, (AXES[i].value + boost) * reveal));
        i === 0 ? sctx.moveTo(x, y) : sctx.lineTo(x, y);
      }
      sctx.closePath();
      sctx.fillStyle = 'rgba(217,195,163,0.16)';
      sctx.fill();
      sctx.strokeStyle = 'rgba(217,195,163,0.9)';
      sctx.lineWidth = 1.5;
      sctx.stroke();

      // vertices + labels
      sctx.font = '600 10px "Space Mono", monospace';
      sctx.textAlign = 'center';
      sctx.textBaseline = 'middle';
      for (let i = 0; i < n; i++) {
        const isActive = i === activeAxis;
        const [x, y] = pointAt(i, Math.min(1, (AXES[i].value + (isActive ? 0.09 : 0)) * reveal));

        sctx.beginPath();
        sctx.arc(x, y, isActive ? 5 : 3.2, 0, Math.PI * 2);
        sctx.fillStyle = isActive ? '#d9c3a3' : 'rgba(244,244,240,0.9)';
        sctx.fill();

        const [lx, ly] = pointAt(i, 1.15);
        sctx.fillStyle = isActive ? '#d9c3a3' : 'rgba(142,142,147,0.95)';
        sctx.fillText(AXES[i].label.toUpperCase(), lx, ly);
      }
    };

    const animateSkills = () => {
      skillsRaf = requestAnimationFrame(animateSkills);
      if (reveal < 1) reveal = Math.min(1, reveal + 0.025);
      drawSkills();
      if (reveal >= 1 && activeAxis === -1) {
        cancelAnimationFrame(skillsRaf);
        skillsRaf = null;
      }
    };

    const startSkills = () => {
      if (skillsRaf === null) skillsRaf = requestAnimationFrame(animateSkills);
    };

    const setActiveAxis = (index) => {
      activeAxis = index;
      skillLegendItems.forEach((item, i) => item.classList.toggle('is-active', i === index));
      if (skillsReadoutTitle && skillsReadoutDetail) {
        if (index >= 0 && AXES[index]) {
          skillsReadoutTitle.textContent = AXES[index].label;
          skillsReadoutDetail.textContent = AXES[index].detail;
        } else {
          skillsReadoutTitle.textContent = 'Click or hover a discipline';
          skillsReadoutDetail.textContent = 'Inspect strength score & tools used';
        }
      }
      startSkills();
    };

    sizeSkillsCanvas();
    if (prefersReducedMotion) {
      reveal = 1;
      drawSkills();
    } else {
      startSkills();
    }

    skillLegendItems.forEach((item, i) => {
      item.addEventListener('mouseenter', () => setActiveAxis(i));
      item.addEventListener('focus', () => setActiveAxis(i));
      item.addEventListener('click', () => {
        lockedAxis = lockedAxis === i ? -1 : i;
        setActiveAxis(lockedAxis);
      });
      item.addEventListener('mouseleave', () => setActiveAxis(lockedAxis));
      item.addEventListener('blur', () => setActiveAxis(lockedAxis));
    });

    if ('IntersectionObserver' in window) {
      const skillsObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            skillsOnScreen = entry.isIntersecting;
            if (skillsOnScreen) startSkills();
          });
        },
        { rootMargin: '80px' }
      );
      skillsObserver.observe(skillsCanvas);
    }

    let skillsResizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(skillsResizeTimer);
      skillsResizeTimer = setTimeout(() => {
        sizeSkillsCanvas();
        drawSkills();
      }, 160);
    });
  }

  /* ==========================================================================
     13. Portfolio page — stacked work deck (click / Enter to cycle)
     ========================================================================== */
  const workDeck = document.getElementById('work-deck');

  if (workDeck) {
    const cards = Array.from(workDeck.querySelectorAll('.deck-card'));
    const deckCounter = document.getElementById('work-deck-counter');
    const deckNextBtn = document.getElementById('work-deck-next');
    const deckOpenBtn = document.getElementById('work-deck-open');
    let order = cards.map((_, i) => i);
    let deckTimer = null;

    const applyOrder = () => {
      order.forEach((cardIndex, position) => {
        cards[cardIndex].setAttribute('data-pos', String(position));
      });
      if (deckCounter && cards.length) {
        const activeNum = String(order[0] + 1).padStart(2, '0');
        const totalNum = String(cards.length).padStart(2, '0');
        deckCounter.textContent = `${activeNum} / ${totalNum}`;
      }
    };

    const cycle = () => {
      order.unshift(order.pop());
      applyOrder();
    };

    applyOrder();

    workDeck.addEventListener('click', (e) => {
      if (e.target.closest('.work-deck__btn')) return;
      cycle();
    });
    if (deckNextBtn) {
      deckNextBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        cycle();
      });
    }
    if (deckOpenBtn) {
      deckOpenBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const front = cards[order[0]];
        const pid = front && front.dataset.projectId;
        if (pid) {
          if (typeof window.openProjectView === 'function' && window.openProjectView(pid)) return;
          const matchingCard = document.querySelector(`.project-card[data-project-id="${pid}"]`);
          if (matchingCard) matchingCard.click();
        }
      });
    }
    workDeck.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        cycle();
      }
    });

    workDeck.addEventListener('mousemove', (e) => {
      if (prefersReducedMotion) return;
      const front = cards[order[0]];
      if (!front) return;
      const rect = workDeck.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      front.style.setProperty('--rx', `${(-py * 9).toFixed(2)}deg`);
      front.style.setProperty('--ry', `${(px * 11).toFixed(2)}deg`);
    });

    workDeck.addEventListener('mouseleave', () => {
      cards.forEach((card) => {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      });
      if (prefersReducedMotion) return;
      clearInterval(deckTimer);
      deckTimer = setInterval(() => {
        if (document.hidden) return;
        cycle();
      }, 4200);
    });

    if (!prefersReducedMotion) {
      deckTimer = setInterval(() => {
        if (document.hidden) return;
        cycle();
      }, 4200);
      workDeck.addEventListener('mouseenter', () => clearInterval(deckTimer));
      workDeck.addEventListener('mouseleave', () => {
        clearInterval(deckTimer);
        deckTimer = setInterval(() => {
          if (document.hidden) return;
          cycle();
        }, 4200);
      });
    }
  }

  /* ==========================================================================
     14. Graphic Design & Video / Motion — Project Files
     Pinterest grid, full-size viewer, MacBook dock deck & file likes
     ========================================================================== */
  const projectView = document.getElementById('project-view');
  const projectFs = document.getElementById('project-fs');
  const projectGrid = document.getElementById('project-grid');
  const projectCloseBtn = document.getElementById('project-view-close');
  const projectViewBackdrop = document.getElementById('project-view-backdrop');
  const projectViewTitle = document.getElementById('project-view-title');
  const projectViewCategory = document.getElementById('project-view-category');
  const projectFsClose = document.getElementById('project-fs-close');
  const projectFsBackdrop = document.getElementById('project-fs-backdrop');
  const projectFsImg = document.getElementById('project-fs-img');
  const projectFsVideo = document.getElementById('project-fs-video');
  const projectFsFrame = document.getElementById('project-fs-frame');
  const projectFsStage = document.getElementById('project-fs-stage');
  const projectFsPrev = document.getElementById('project-fs-prev');
  const projectFsNext = document.getElementById('project-fs-next');
  const projectDock = document.getElementById('project-dock');
  const projectDockTrack = document.getElementById('project-dock-track');
  const projectFsLikeBtn = document.getElementById('project-fs-like');
  const detailClient = document.getElementById('project-detail-client');
  const detailRole = document.getElementById('project-detail-role');
  const detailDeliverables = document.getElementById('project-detail-deliverables');
  const detailOverview = document.getElementById('project-detail-overview');
  const detailOutcome = document.getElementById('project-detail-outcome');

  const projectLikeKey = 'faheem-project-likes';
  let projectLikes = {};
  try {
    const savedLikes = JSON.parse(localStorage.getItem(projectLikeKey) || '{}');
    if (savedLikes && typeof savedLikes === 'object' && !Array.isArray(savedLikes)) projectLikes = savedLikes;
  } catch {
    projectLikes = {};
  }

  let activeProjectId = null;
  let projectFiles = [];
  let projectLikeEntries = [];
  let dockItems = [];
  let lastProjectFocus = null;
  let fsIndex = 0;

  const cleanFileLabel = (src) => {
    const base = decodeURIComponent(src.split('/').pop()).replace(/\.(png|jpe?g|webp|mp4|webm|mov)$/i, '');
    const label = base.replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim();
    return label || 'Project file';
  };

  const getProjectFiles = (data) => {
    const files = [];
    if (data && Array.isArray(data.gallery)) {
      data.gallery.forEach((src) => files.push({ src, label: cleanFileLabel(src), type: 'image' }));
    }
    if (data && Array.isArray(data.videos)) {
      data.videos.forEach((v) => files.push({ src: v.src, label: v.label || cleanFileLabel(v.src), type: 'video' }));
    }
    return files;
  };

  const getLiked = () =>
    new Set(Array.isArray(projectLikes[activeProjectId]) ? projectLikes[activeProjectId] : []);

  const saveProjectLikes = (liked) => {
    if (!activeProjectId) return;
    projectLikes[activeProjectId] = Array.from(liked);
    try {
      localStorage.setItem(projectLikeKey, JSON.stringify(projectLikes));
    } catch {
      /* storage unavailable */
    }
  };

  const syncProjectLikes = () => {
    const liked = getLiked();
    projectLikeEntries.forEach(({ btn, index }) => {
      const i = index();
      const on = liked.has(i);
      const file = projectFiles[i];
      const label = file ? file.label : 'project file';
      btn.classList.toggle('is-liked', on);
      btn.setAttribute('aria-pressed', String(on));
      btn.setAttribute('aria-label', on ? `Unlike ${label}` : `Like ${label}`);
    });
  };

  const toggleProjectLike = (index, btn) => {
    const liked = getLiked();
    if (liked.has(index)) {
      liked.delete(index);
      btn.classList.remove('is-pop');
    } else {
      liked.add(index);
      btn.classList.remove('is-pop');
      void btn.offsetWidth;
      btn.classList.add('is-pop');
    }
    saveProjectLikes(liked);
    syncProjectLikes();
  };

  const LIKE_SVG =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.4s-7.3-4.4-7.3-9.8A4.3 4.3 0 0 1 12 7.7a4.3 4.3 0 0 1 7.3 2.9c0 5.4-7.3 9.8-7.3 9.8z"/></svg>';

  const pauseVideosIn = (root) => {
    if (!root) return;
    root.querySelectorAll('video').forEach((v) => {
      try {
        v.pause();
      } catch {
        /* ignore */
      }
    });
  };

  if (projectView && projectFs && projectGrid) {
    const resetDockScale = () => {
      dockItems.forEach((item, i) => {
        item.style.transform = i === fsIndex ? 'translateY(-8px) scale(1.16)' : 'translateY(0) scale(1)';
      });
    };

    const centerDock = () => {
      if (!projectDock || !projectDockTrack) return;
      const active = dockItems[fsIndex];
      if (!active) return;
      const shift = projectDockTrack.offsetWidth / 2 - (active.offsetLeft + active.offsetWidth / 2);
      projectDockTrack.style.transform = `translateX(${shift}px)`;
    };

    const magnifyDock = () => {};

    const handleDockMagnify = (clientX) => {
      if (!projectDockTrack) return;
      const pointer = clientX - projectDockTrack.getBoundingClientRect().left;
      dockItems.forEach((item, i) => {
        const center = item.offsetLeft + item.offsetWidth / 2;
        const reach = Math.max(0, 1 - Math.abs(pointer - center) / 150);
        const scale = (i === fsIndex ? 1.16 : 1) * (1 + 0.4 * reach * reach);
        const rise = -8 * reach + (i === fsIndex ? -8 : 0);
        item.style.transform = `translateY(${rise}px) scale(${scale})`;
      });
    };
    void magnifyDock;

    function showProjectFs(index, dir = 0) {
      if (!projectFiles.length) return;
      fsIndex = (index + projectFiles.length) % projectFiles.length;
      const file = projectFiles[fsIndex];
      if (projectFsStage) projectFsStage.classList.remove('is-zoomed');

      if (file.type === 'video') {
        if (projectFsImg) {
          projectFsImg.hidden = true;
          projectFsImg.removeAttribute('src');
        }
        if (projectFsVideo) {
          projectFsVideo.hidden = false;
          projectFsVideo.src = encodeURI(file.src);
          const playAttempt = projectFsVideo.play();
          if (playAttempt && typeof playAttempt.catch === 'function') playAttempt.catch(() => {});
        }
      } else {
        if (projectFsVideo) {
          try {
            projectFsVideo.pause();
          } catch {
            /* ignore */
          }
          projectFsVideo.hidden = true;
          projectFsVideo.removeAttribute('src');
          if (typeof projectFsVideo.load === 'function') projectFsVideo.load();
        }
        if (projectFsImg) {
          projectFsImg.hidden = false;
          projectFsImg.src = encodeURI(file.src);
          projectFsImg.alt = `${file.label} — project file`;
        }
      }

      if (projectFsFrame) {
        projectFsFrame.classList.remove('is-next', 'is-prev');
        if (dir) {
          void projectFsFrame.offsetWidth;
          projectFsFrame.classList.add(dir > 0 ? 'is-next' : 'is-prev');
        }
      }
      dockItems.forEach((item, i) => item.classList.toggle('is-active', i === fsIndex));
      centerDock();
      resetDockScale();
      syncProjectLikes();
    }

    function openProjectFs(index, dir = 0) {
      if (!projectFiles.length) return;
      fsIndex = (index + projectFiles.length) % projectFiles.length;
      projectFs.classList.add('is-open');
      projectFs.setAttribute('aria-hidden', 'false');
      showProjectFs(fsIndex, dir || 1);
      if (projectFsClose) projectFsClose.focus();
    }

    function closeProjectFs(silent = false) {
      if (!projectFs.classList.contains('is-open')) return;
      projectFs.classList.remove('is-open');
      projectFs.setAttribute('aria-hidden', 'true');
      if (projectFsVideo) {
        try {
          projectFsVideo.pause();
        } catch {
          /* ignore */
        }
      }
      if (!silent) {
        const tileBtn = projectGrid.querySelectorAll('.project-tile__open')[fsIndex];
        if (tileBtn) tileBtn.focus();
      }
    }

    function buildProjectGrid(data, files) {
      projectGrid.innerHTML = '';
      files.forEach((file, index) => {
        const tile = document.createElement('article');
        tile.className = 'project-tile';
        tile.style.animationDelay = `${Math.min(index * 45, 400)}ms`;

        const openBtn = document.createElement('button');
        openBtn.type = 'button';
        openBtn.className = 'project-tile__open';
        openBtn.setAttribute('aria-label', `Open ${file.label} at full size`);

        if (file.type === 'video') {
          const vid = document.createElement('video');
          vid.src = encodeURI(file.src);
          vid.muted = true;
          vid.loop = true;
          vid.playsInline = true;
          vid.preload = 'metadata';
          openBtn.appendChild(vid);

          const badge = document.createElement('span');
          badge.className = 'project-tile__badge';
          badge.innerHTML =
            '<svg width="9" height="10" viewBox="0 0 9 10" fill="currentColor" aria-hidden="true"><path d="M0 0L9 5L0 10Z"/></svg>Video';
          tile.appendChild(badge);

          tile.addEventListener('mouseenter', () => {
            if (prefersReducedMotion) return;
            vid.play().catch(() => {});
          });
          tile.addEventListener('mouseleave', () => {
            vid.pause();
            try {
              vid.currentTime = 0;
            } catch {
              /* ignore */
            }
          });
        } else {
          const img = document.createElement('img');
          img.src = encodeURI(file.src);
          img.alt = `${file.label} — ${data.title}`;
          openBtn.appendChild(img);
        }

        openBtn.addEventListener('click', () => openProjectFs(index, 1));
        tile.appendChild(openBtn);

        const likeBtn = document.createElement('button');
        likeBtn.type = 'button';
        likeBtn.className = 'project-like';
        likeBtn.setAttribute('aria-pressed', 'false');
        likeBtn.setAttribute('aria-label', `Like ${file.label}`);
        likeBtn.innerHTML = LIKE_SVG;
        likeBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          toggleProjectLike(index, likeBtn);
        });
        projectLikeEntries.push({ btn: likeBtn, index: () => index });
        tile.appendChild(likeBtn);

        projectGrid.appendChild(tile);
      });
    }

    function buildProjectDock(files) {
      dockItems = [];
      if (!projectDockTrack) return;
      projectDockTrack.innerHTML = '';
      projectDockTrack.style.transform = 'translateX(0)';
      files.forEach((file, index) => {
        const item = document.createElement('button');
        item.type = 'button';
        item.className = 'project-dock__item';
        item.setAttribute('aria-label', `Show ${file.label}`);
        if (file.type === 'video') {
          const vid = document.createElement('video');
          vid.src = encodeURI(file.src);
          vid.muted = true;
          vid.playsInline = true;
          vid.preload = 'metadata';
          item.appendChild(vid);
        } else {
          const thumb = document.createElement('img');
          thumb.src = encodeURI(file.src);
          thumb.alt = '';
          item.appendChild(thumb);
        }
        item.addEventListener('click', () => openProjectFs(index, index >= fsIndex ? 1 : -1));
        projectDockTrack.appendChild(item);
        dockItems.push(item);
      });
    }

    function openProjectView(projectId) {
      const data = projectId ? CASE_STUDIES[projectId] : null;
      const files = getProjectFiles(data);
      if (!data || !files.length || !projectView) return false;

      if (projectFs.classList.contains('is-open')) closeProjectFs(true);
      activeProjectId = projectId;
      projectFiles = files;
      projectLikeEntries = [];
      dockItems = [];
      fsIndex = 0;
      lastProjectFocus = document.activeElement;

      if (projectViewTitle) {
        const shortTitle = data.title.split(' — ')[0].trim();
        const words = shortTitle.split(' ');
        const last = words.pop();
        projectViewTitle.innerHTML = words.length
          ? `${words.join(' ')} <em class="serif-italic">${last}</em>`
          : `<em class="serif-italic">${last}</em>`;
      }
      if (projectViewCategory) projectViewCategory.textContent = data.category || '';
      if (detailClient) detailClient.textContent = data.client || '—';
      if (detailRole) detailRole.textContent = data.role || '—';
      if (detailDeliverables) detailDeliverables.textContent = data.deliverables || '—';
      if (detailOverview) detailOverview.textContent = data.overview || '';
      if (detailOutcome) detailOutcome.textContent = data.outcome || '';

      buildProjectGrid(data, files);
      buildProjectDock(files);

      if (projectFsLikeBtn) {
        projectLikeEntries.push({ btn: projectFsLikeBtn, index: () => fsIndex });
      }

      syncProjectLikes();
      projectView.classList.add('is-open');
      projectView.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (projectCloseBtn) projectCloseBtn.focus();
      return true;
    }

    function closeProjectView() {
      if (!projectView.classList.contains('is-open')) return;
      closeProjectFs(true);
      pauseVideosIn(projectView);
      pauseVideosIn(projectFs);
      projectView.classList.remove('is-open');
      projectView.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      restoreFocus(lastProjectFocus);
    }

    /* Expose for the project card and deck handlers (defined earlier) */
    window.openProjectView = openProjectView;

    if (projectCloseBtn) projectCloseBtn.addEventListener('click', closeProjectView);
    if (projectViewBackdrop) projectViewBackdrop.addEventListener('click', closeProjectView);
    if (projectFsClose) projectFsClose.addEventListener('click', () => closeProjectFs());
    if (projectFsBackdrop) projectFsBackdrop.addEventListener('click', () => closeProjectFs());
    if (projectFsPrev) projectFsPrev.addEventListener('click', () => showProjectFs(fsIndex - 1, -1));
    if (projectFsNext) projectFsNext.addEventListener('click', () => showProjectFs(fsIndex + 1, 1));
    if (projectFsLikeBtn) {
      projectFsLikeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleProjectLike(fsIndex, projectFsLikeBtn);
      });
    }
    if (projectFsImg && projectFsStage) {
      projectFsImg.addEventListener('click', () => projectFsStage.classList.toggle('is-zoomed'));
    }
    if (projectDock && projectDockTrack) {
      projectDock.addEventListener('mousemove', (e) => handleDockMagnify(e.clientX));
      projectDock.addEventListener('mouseleave', resetDockScale);
    }

    window.addEventListener('resize', () => {
      if (projectFs.classList.contains('is-open')) centerDock();
    });

    document.addEventListener('keydown', (e) => {
      if (!projectView.classList.contains('is-open')) return;
      const fsOpen = projectFs.classList.contains('is-open');
      if (e.key === 'Escape') {
        if (fsOpen) {
          e.stopPropagation();
          closeProjectFs();
        } else {
          closeProjectView();
        }
      } else if (fsOpen && e.key === 'ArrowRight') {
        e.preventDefault();
        showProjectFs(fsIndex + 1, 1);
      } else if (fsOpen && e.key === 'ArrowLeft') {
        e.preventDefault();
        showProjectFs(fsIndex - 1, -1);
      }
    });
  }
});
