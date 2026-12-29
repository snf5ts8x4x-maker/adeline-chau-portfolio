/* ================= CONTENT — Adeline Chau Portfolio =================
   4 alternating wall-mounted gallery stops:
   1. AI Products & Motion Direction (Left wall — autoplaying HD sunset video)
   2. Internships & Global Experience (Right wall — editorial illustration)
   3. Leadership, Emcee & Programmes (Left wall — presenting photo + proof gallery)
   4. Volunteering & Community Impact (Right wall — service photo + proof gallery)

   All external links are strictly personal/professional (Email + LinkedIn).
   Zero private workspace URLs linked. */

window.CONTACT = {
  email: "cfladeline@gmail.com",
  linkedinName: "Adeline CHAU",
  linkedinUrl: "https://www.linkedin.com/in/adeline-chau",
  linkedinQr: "assets/images/linkedin-qr.jpg"
};

window.WINGS = [
  "",
  "AI · Prototyping & Direction",
  "Experience · Internships & Global",
  "Campus · Leadership & Emcee",
  "Community · Volunteering"
];

/* Exact 8 curated career-professional motion reels:
   2 Cure Lemonade (16:9) + 2 Mercy (16:9) + 2 Saiki (16:9) + 2 Vertical (9:16) */
window.VIDEO_CATALOG = [
  {
    id: "01-lemonade-light-arcana",
    src: "assets/videos/gallery/01-lemonade-light-arcana.mp4",
    poster: "assets/posters/01-lemonade-light-arcana.jpg",
    title: "Luminous Character Transformation",
    discipline: "Motion Direction · Lighting & Identity Lock",
    notes: "Directed and iterated by Adeline. Fan-made transformation study preserving character geometry, costume detail, and stained-glass cathedral lighting across 15 seconds."
  },
  {
    id: "02-lemonade-shadow-arcana-rev2",
    src: "assets/videos/gallery/02-lemonade-shadow-arcana-rev2.mp4",
    poster: "assets/posters/02-lemonade-shadow-arcana-rev2.jpg",
    title: "Chiaroscuro Counterpart Study",
    discipline: "Iterative Revision · Palette & Atmosphere",
    notes: "Directed and refined by Adeline. Fan-made second-revision nocturnal mirror study pairing deep violet architecture with consistent silhouette and pacing."
  },
  {
    id: "06-mercy-arcana",
    src: "assets/videos/gallery/06-mercy-arcana.mp4",
    poster: "assets/posters/06-mercy-arcana.jpg",
    title: "Radiant Aura & Motion Continuity",
    discipline: "Visual Direction · Pacing & Compositing",
    notes: "Directed by Adeline. Fan-made motion study focused on luminous wing choreography, camera reveals, and golden-hour particle lighting."
  },
  {
    id: "09-mercy-christmas",
    src: "assets/videos/gallery/09-mercy-christmas.mp4",
    poster: "assets/posters/09-mercy-christmas.jpg",
    title: "Editorial Pop-Art Rhythm Sequence",
    discipline: "Graphic Composition · High-Tempo Pacing",
    notes: "Directed by Adeline. Fan-made pop-art sequence pairing bold colour blocking and kinetic graphic framing with upbeat rhythmic cuts."
  },
  {
    id: "14-saiki-spy-title",
    src: "assets/videos/gallery/14-saiki-spy-title.mp4",
    poster: "assets/posters/14-saiki-spy-title.jpg",
    title: "1970s Montage Title Sequence",
    discipline: "Editorial Grammar · Beat-Synced Cuts",
    notes: "Directed by Adeline. Fan-made 1970s espionage opening sequence applying deliberate title-card timing, silhouette blocking, and retro grading."
  },
  {
    id: "17-saiki-noir-v2",
    src: "assets/videos/gallery/17-saiki-noir-v2.mp4",
    poster: "assets/posters/17-saiki-noir-v2.jpg",
    title: "Monochrome Action Choreography",
    discipline: "Frame-Level QA · High-Contrast Silhouette",
    notes: "Directed by Adeline. Fan-made refined second pass of a monochrome noir combat sequence with frame-checked motion arcs and high-contrast shadows."
  },
  {
    id: "19-saiki-paint-vertical",
    src: "assets/videos/gallery/19-saiki-paint-vertical.mp4",
    poster: "assets/posters/19-saiki-paint-vertical.jpg",
    title: "Vertical Paint-Construction Intro",
    discipline: "9:16 Mobile Format · Character Sheet Lock",
    vert: true,
    notes: "Directed by Adeline. Fan-made vertical intro assembling the subject feet-to-head via painterly ribbons locked to a character reference sheet."
  },
  {
    id: "22-blonde-precure",
    src: "assets/videos/gallery/22-blonde-precure.mp4",
    poster: "assets/posters/22-blonde-precure.jpg",
    title: "Vertical Transformation Reel",
    discipline: "9:16 Mobile Motion Design · Pacing",
    vert: true,
    notes: "Directed by Adeline. Fan-made mobile-first vertical transformation engineered for 9:16 portrait framing, ribbon flow, and clean final-frame staging."
  }
];

/* 4 wall-mounted gallery stops with Apple Vision face-detected centering */
window.STOPS = [
  {
    wing: 1,
    side: -1,
    isVideoAI: true,
    clickable3d: true,
    title: "AI Products & Motion Direction",
    meta: "Motion · Web Apps · 3D",
    role: "Click the video wall to explore",
    line: "I am a student who loves AI, creativity, and being curious for more knowledge. From directed motion reels to working web apps and interactive 3D workspaces, every piece here was scoped, judged, and iterated by me.",
    proof: "<b>8 directed motion reels</b> · <b>5 web applications</b> · <b>3 interactive 3D environments</b> — click the playing sunset video on the wall to step inside.",
    video: "assets/videos/sunset-intro.mp4",
    poster: "assets/images/sunset-poster.jpg",
    gallery: "all"
  },
  {
    wing: 2,
    side: 1,
    title: "Internships & Global Experience",
    meta: "2023–2026",
    role: "Finance · AI · Exchanges",
    line: "Applying analytical rigor and AI prototyping across banking, digital analytics, and international academic exchanges:",
    lines: [
      "<b>EY — Risk Consulting</b> (Part-Time Intern, Nov–Dec 2026).",
      "<b>HSBC — Card Portfolio</b> (Summer Intern, 2026) — card product performance and customer-segment analysis.",
      "<b>HSBC — Operations &amp; Control</b> (Student Placement, 2025) — AI quality management reducing colleague workload by 10% across 100+ QA reviews.",
      "<b>CMRS Group</b> (Social Media Analyst Intern, 2024) — translating audience feeds into structured insights.",
      "<b>Crossroads Foundation</b> (Global Experience Intern, 2023) — operations and humanitarian systems.",
      "<b>BAUHAUS E-Business</b> (Inter-University Champion) — end-to-end commercial digital strategy.",
      "<b>Stockholm + Tsinghua</b> (Exchanges, 2025–26) — Stockholm University and Tsinghua University."
    ],
    img: "assets/images/adeline-internships.png",
    /* Vision face center: cssX=53.8%, cssY=35.7% -> UV(0.54, 0.64) */
    uvFocusX: 0.54,
    uvFocusY: 0.64,
    uvZoom: 1.04
  },
  {
    wing: 3,
    side: -1,
    title: "Leadership, Emcee & Programmes",
    meta: "Campus & Industry",
    role: "Public speaking & leadership",
    line: "Hosting university-wide ceremonies, leading student initiatives, and engaging with global consulting and banking mentors:",
    lines: [
      "<b>University Emcee</b> — CityU Student Orientation 2024 Welcoming Ceremony (30th anniversary), SDS Degree Plus, and Yeung LT-17.",
      "<b>ISACA CityU</b> — External Vice President, organizing industry networking events.",
      "<b>PwC Leapers</b> — Insight Day and Welcome to PwC Consulting participant.",
      "<b>UNIQLO GMP</b> &amp; <b>She Inspires</b> — executive case presentations and mentorship with an HSBC Managing Director.",
      "<b>Scholarships</b> — KLN Logistics · Yiu Ching On · IS Fortitude."
    ],
    img: "assets/images/activities-uniqlo.jpg",
    /* Vision face center for Adeline holding mic: cssX=64%, cssY=39% -> UV(0.64, 0.61) */
    uvFocusX: 0.64,
    uvFocusY: 0.61,
    uvZoom: 1.24,
    proofImgs: [
      /* Vision-detected exact head centers for Adeline in each photo */
      ["assets/images/emcee-orientation.jpg", "CityU Student Orientation 2024 Welcoming Ceremony Emcee", "44% 39%"],
      ["assets/images/activities-champion.jpg", "BAUHAUS Inter-University E-Business Champion", "30% 13%"],
      ["assets/images/activities-pwc.jpg", "PwC Leapers & Consulting Insight Day", "56% 47%"]
    ]
  },
  {
    wing: 4,
    side: 1,
    title: "Volunteering & Community Impact",
    meta: "Service",
    role: "Digital inclusion & sustainability",
    line: "Consistent hands-on community service across Hong Kong, Beijing, and upcoming regional initiatives:",
    lines: [
      "<b>CityU Volunteer Team</b> — senior member and Imagineer service leadership.",
      "<b>HSBC Digital Banking &amp; Lend an Ear</b> — elderly digital literacy and community outreach.",
      "<b>JPMorgan × JA Hong Kong</b> — Schools Challenge student volunteer.",
      "<b>Sik Sik Yuen &amp; Recycling NGO</b> — environmental sorting and community care.",
      "<b>Tsinghua University</b> — Children's Day programme and student letter-writing mentorship.",
      "<b>Crossroads</b> 2023 · <b>SOEP Vietnam</b> service tour, Jan 2027."
    ],
    img: "assets/images/volunteer-main.jpg",
    /* Vision face center for Adeline (78%, 32%) & companion (19%, 32%): keep balanced & centered vertically on faces */
    uvFocusX: 0.54,
    uvFocusY: 0.68,
    uvZoom: 1.06,
    proofImgs: [
      /* Vision face center for Adeline sorting recycling: cssX=41.5%, cssY=22% */
      ["assets/images/volunteer-siksikyuen.jpg", "Environmental & Recycling NGO Service", "42% 22%"],
      ["assets/images/volunteer-jpmorgan.jpg", "JPMorgan × JA Hong Kong Student Volunteer", "44% 45%"]
    ]
  }
];

/* Full Product Dossiers — zero Muse URLs, podcast & filter app removed, all previews animated GIFs */
window.SHOWCASE = {
  websites: [
    {
      chrome: "editorial-portfolio.html",
      img: "assets/images/editorial-portfolio-demo.gif",
      category: "Personal Web Architecture · Animated Walkthrough",
      title: "Sunset Editorial Portfolio",
      summary: "A cinematic personal portfolio opening with a 9-second golden-hour countryside film that transitions seamlessly into warm editorial typography and experience highlights.",
      objective: "Present banking, risk consulting, and academic credentials with a calm, filmic opening rather than a static resume page.",
      features: [
        "Autoplaying golden-hour film intro synchronized to a timed blackout reveal of the editorial masthead.",
        "Warm charcoal-and-amber reading hierarchy covering About, Experience (EY & HSBC), Interests, and direct contact.",
        "Skip intro, instant replay, and full reduced-motion accessibility fallbacks."
      ],
      craft: "Engineered frame-accurate cut timing, smooth byte-range video streaming, and responsive typography across desktop and mobile.",
      localDemoUrl: "demos/editorial-portfolio.html"
    },
    {
      chrome: "night-garden.html",
      img: "assets/images/night-garden-demo.gif",
      category: "Interactive Editorial Website · Mouse-Reactive Flowers",
      title: "Night Garden — Interactive Wildflower Website",
      summary: "A painterly nocturnal editorial website where moving your mouse sways layered wildflowers, shifts meadow depth, and sends glowing dandelion seeds drifting across the night sky.",
      objective: "Create an atmospheric, memorable personal web experience pairing executive clarity with tactile, cursor-driven botanical motion.",
      features: [
        "Mouse-reactive wildflower meadow: move your cursor across the screen to gently bend stems, shift foreground flowers, and stir floating seeds.",
        "Minimal frosted navigation bar separating Explore and Let's talk actions without obscuring the artwork.",
        "High-contrast serif and sans typography tuned for effortless reading over dark nocturnal imagery."
      ],
      craft: "Iterated multi-layer pointer parallax, soft firefly ambience, and 60fps rendering so the flowers respond naturally to every mouse movement."
    },
    {
      chrome: "reading-archive/index.html",
      img: "assets/images/reading-archive-demo.gif",
      category: "Illustrated Reading Sanctuary · Live Interactive App",
      title: "紫月神殿 — Editorial Reading Archive",
      summary: "A Greek-mythology reading sanctuary with a rotating daily deity calendar, frosted bookshelf, and tactile 3D 5-page illustrated picture-book spreads for every title.",
      objective: "Turn personal reading logs into lasting illustrated keepsakes uniting book covers, bespoke watercolor art, reading-spot memories, and soundtracks.",
      features: [
        "Monthly reading calendar framed by 12 rotating Greek guardian deities, displaying book covers across each reading span with start and completion markers.",
        "Searchable bookshelf organizing active, finished, and queued titles with ratings and reading dates.",
        "Interactive 3D flippable five-page dossier per book: cover, spoiler-free synopsis, reading soundtrack, location illustration, and personal reflections."
      ],
      craft: "Iterated tactile 3D page-turn physics, cohesive lavender-and-gold editorial typography, and AI-illustrated scene spreads across desktop and mobile.",
      localDemoUrl: "demos/reading-archive/index.html"
    },
    {
      chrome: "unified-calendar.app",
      img: "assets/images/calendar-demo.gif",
      category: "Cross-Platform Productivity Tool · Animated Walkthrough",
      title: "Unified Cross-Device Calendar",
      summary: "A tactile weekly and monthly scheduler consolidating macOS and Samsung Android events into a single clean interface.",
      objective: "Eliminate double-entry scheduling friction across mixed desktop and mobile ecosystems.",
      features: [
        "Instant Week and Month toggle with soft tactile surface hierarchy and clear active-day focus.",
        "Unified event feed bridging macOS desktop entries and Samsung mobile schedules with deduplication.",
        "Single-tap quick-add composer engineered for rapid daily planning."
      ],
      craft: "Refined visual hierarchy, spacing, and mobile touch targets through daily personal use."
    },
    {
      chrome: "ai-telemetry-dashboard.app",
      img: "assets/images/quota-dashboard-demo.gif",
      category: "Usage Telemetry & Analytics · Animated Walkthrough",
      title: "AI Resource & Quota Telemetry Dashboard",
      summary: "A real-time observability dashboard tracking weekly AI compute quota, reset schedules, token balances, and cloud disk footprint.",
      objective: "Replace opaque usage estimates with trustworthy real-time utilization numbers.",
      features: [
        "Live percentage utilization ring (weekly quota consumed vs. remaining) with exact reset countdown.",
        "Cloud storage breakdown auditing workspace allocation against total capacity with timestamped sync status.",
        "One-click manual refresh alongside automated daily Hong Kong Time snapshots."
      ],
      craft: "Diagnosed and repaired broken telemetry sync paths until every metric matched live account numbers."
    }
  ],
  additionalApps: [
    {
      category: "Executive Operations Snapshot",
      title: "Personal Career & Schedule Command Center",
      summary: "An at-a-glance daily operations briefing uniting upcoming application deadlines, attention items, and key dates alongside a compact mental warm-up puzzle.",
      highlights: [
        "Prioritized 'Today's Focus' triage panel surfacing urgent recruiting and academic milestones.",
        "Unified timeline of upcoming commitments without navigating multiple calendars.",
        "Designed for private personal productivity to protect sensitive recruiting timelines."
      ]
    },
    {
      category: "Multi-Agent 3D Collaboration Platform",
      title: "Multi-Agent 3D Team Workspace",
      summary: "A fullstack Three.js collaborative environment uniting AI agent avatar cards, selectable visual styles, shared message boards, and task boards with explicit human-in-the-loop safety guardrails.",
      highlights: [
        "Interactive 3D shared living space paired with customizable agent profiles and three visual styles per member.",
        "Persistent team message board and task tracker with structured multi-agent delegation.",
        "Strict governance boundary enforced by design: zero purchasing, payment, or public publishing actions execute without explicit owner approval."
      ]
    },
    {
      category: "Shared Fullstack Environment",
      title: "Collaborative Multi-User Virtual Residence",
      summary: "A shared-state virtual environment connecting two independent AI companions inside a co-authored interactive space with synchronized ambience.",
      highlights: [
        "Cross-user shared state synchronizing room elements and companion interactions.",
        "Demonstrates rapid fullstack prototyping from personal concept to working multi-user room."
      ]
    }
  ],
  worlds: [
    {
      chrome: "3d-companion-environment.app",
      img: "assets/images/dragon-world-demo.gif",
      category: "Real-Time 3D Web Environment · Animated Walkthrough",
      title: "Persistent 3D Companion Environment",
      summary: "An interactive real-time 3D sanctuary featuring an autonomous companion, functional rooms, collectibles, and dynamic day-night lighting.",
      objective: "Design a restorative, zero-guilt interactive world that welcomes users back without punitive retention mechanics.",
      features: [
        "Real-time Three.js lighting cycles transitioning smoothly between daylight and moonlit evening.",
        "Modular multi-room architecture with collectible interactions and persistent state.",
        "Strict no-punishment design rule ensuring calm, positive engagement regardless of session gaps."
      ],
      craft: "Evaluated grey-box layouts and frame pacing on real devices, rebuilding lighting warmer after initial critique."
    },
    {
      chrome: "time-aware-2d-workspace.app",
      img: "assets/images/pet-room-2d-demo.gif",
      category: "Interactive 2D Web Application · Animated Walkthrough",
      title: "Time-Aware 2D Interactive Workspace",
      summary: "A live Hong Kong timezone pixel-art companion room integrating ambient weather, task reminders, news/market tools, and reading modes.",
      objective: "Combine gentle personal productivity tools with a warm, non-intrusive visual environment.",
      features: [
        "Real-time Hong Kong clock, weather indicator, and automatic day/night room lighting states.",
        "Integrated daily toolbar covering reminders, news briefings, stock tracking, career notes, and focus sessions.",
        "Interactive character routines and customizable cosy ambience without nagging alerts."
      ],
      craft: "Locked front-facing pixel art proportions and legible UI panels for effortless glances during study sessions."
    },
    {
      chrome: "isometric-3d-focus-studio.app",
      img: "assets/images/pet-room-3d-demo.gif",
      category: "3D Focus & Task Application · Animated Walkthrough",
      title: "Isometric 3D Focus Studio",
      summary: "A real-time isometric 3D desk studio where adding a task triggers the character to walk to the workstation alongside live Hong Kong time and weather.",
      objective: "Turn solitary study and task execution into an inviting, spatially grounded focus ritual.",
      features: [
        "Task-driven state machine: creating and starting a task moves the character seamlessly from lounge rest to desk work.",
        "Live Hong Kong clock, real-time local weather readout, and interactive 3D camera controls (rotate, zoom, reset).",
        "Soft warm lighting, grounded contact shadows, and responsive WebGL performance on both laptop and phone."
      ],
      craft: "Rejected the initial cold grey render and iterated materials, shadow warmth, and mobile frame rate against visual references."
    }
  ]
};

window.PROCESS = [
  ["1", "Reference", "Studying visual benchmarks, framing, and pacing before writing code."],
  ["2", "Identity lock", "Establishing consistent visual sheets and design tokens up front."],
  ["3", "Grey-box", "Validating spatial proportions and interaction flow before styling."],
  ["4", "Lighting & craft", "Calibrating contrast, material warmth, and typography hierarchy."],
  ["5", "Real-device QA", "Testing motion feel, responsiveness, and FPS on both Mac and mobile."],
  ["6", "Iteration", "Cutting redundant takes and shipping only high-signal work."]
];
