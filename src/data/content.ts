/**
 * ============================================================================
 *  content.ts — SINGLE SOURCE OF TRUTH FOR THE WHOLE SITE
 * ============================================================================
 *
 *  Edit text and media paths HERE and they update everywhere on the site.
 *
 *  MEDIA PLACEHOLDER CONVENTION (so you can find & replace your files easily):
 *
 *   • Videos (LIGHTWEIGHT — recommended):
 *                 - Drop a small POSTER image at /assets/images/thumbs/<name>.jpg
 *                 - Set `href` to where the video actually lives (Google Drive,
 *                   YouTube, Instagram, TikTok). Clicking the preview opens it in
 *                   a new tab. The site never loads the video itself -> fast.
 *                 (Optional heavier fallback: host an .mp4 at /assets/videos/ or
 *                  set `embedUrl` to play inside a modal instead.)
 *
 *   • Images  ->  /assets/images/<section>/<name>.jpg
 *                 Drop your .jpg/.png into  public/assets/images/<section>/
 *
 *   • Logos   ->  /assets/logos/<brand>.svg
 *                 Drop brand logos into  public/assets/logos/
 *
 *  Until a real file exists at a given path, the site shows a clearly-labelled
 *  dimmed placeholder box telling you exactly what to drop where.
 * ============================================================================
 */

/* ----------------------------------- Types -------------------------------- */

export interface VideoItem {
  /**
   * LIGHTWEIGHT MODE (recommended): the work shows a poster image preview and
   * clicking it opens `href` (Google Drive / YouTube / Instagram / TikTok) in a
   * new tab. No video bytes are loaded by the site.
   */
  href?: string;
  /**
   * Poster/thumbnail preview image, e.g. "/assets/images/thumbs/jsterp.jpg".
   * This is what visitors see before clicking. Keep it small (a JPG/PNG).
   */
  poster?: string;
  /** Human label shown on the card/placeholder, e.g. "JSTERP showreel". */
  label: string;

  /* --- Optional heavier fallbacks (only used if `href` is NOT set) --- */
  /** Local file path to host & play in a modal, e.g. "/assets/videos/jsterp.mp4". */
  src?: string;
  /** External embed played inside a modal instead of opening a new tab. */
  embedUrl?: string;
}

export interface ImageItem {
  src: string;
  alt: string;
  /** Optional visible caption. */
  caption?: string;
}

export type ClientCategory =
  | "AI Tech"
  | "E-commerce"
  | "Healthcare"
  | "Sports"
  | "Corporate";

export interface ClientWork {
  name: string;
  /** One-line industry tag. */
  industry: string;
  category: ClientCategory;
  description: string;
  /** Vertical 9:16 videos framed in phone mockups. */
  videos: VideoItem[];
  /** Optional "Scan / View content" external link. */
  link?: string;
  logo: string;
}

/* ----------------------------------- Site --------------------------------- */

export const site = {
  name: "Fatur Arfiansyah",
  age: 21,
  role: "Video Editor & Motion Graphics Designer",
  tagline: "2026 Creative",
  email: "faturarfiansyah00@gmail.com",
  phone: "+62 896-0678-7686",
  phoneRaw: "6289606787686", // for wa.me links
  liveSiteWork: "https://ideatax.id/",
  /** Optional downloadable CV. Drop file at public/assets/cv.pdf */
  cvUrl: "/assets/cv.pdf",
};

/* ----------------------------- Navigation links --------------------------- */

export const navLinks = [
  { id: "about", label: "About" },
  { id: "tools", label: "Tools" },
  { id: "experience", label: "Experience" },
  { id: "case-study", label: "Case Study" },
  { id: "shoots", label: "Photography" },
  { id: "showreel", label: "Showreel" },
  { id: "clients", label: "Client Work" },
  { id: "contact", label: "Contact" },
];

/* --------------------------------- Hero ----------------------------------- */

export const hero = {
  greeting: "Hi There!",
  logotype: "Portofolio",
  headline: "Video Editor & Motion Graphics Designer",
  subline: "Focused on short-form content and strategic visual storytelling.",
  mutualsCta: "Let's be Mutuals",
  primaryCta: { label: "Get in touch", target: "contact" },
  secondaryCta: { label: "See my work", target: "showreel" },
  // Hero background. LIGHT option: set `poster` to a still image (shown static).
  // HEAVY option: drop a looping clip at public/assets/videos/showreel.mp4.
  showreel: {
    poster: "/assets/images/hero-bg.jpg",
    src: "/assets/videos/showreel.mp4",
    label: "Hero background",
  } as VideoItem,
};

/* -------------------------------- About ----------------------------------- */

export const about = {
  paragraph:
    "I'm Fatur Arfiansyah, a Video Editor and Motion Graphics Designer focused on short-form content and strategic visual storytelling. I help brands communicate complex ideas in a clear, engaging, and visually structured way. My approach combines creative execution with analytical thinking, allowing me to craft content that is not only visually appealing but also aligned with business goals.",
  photo: {
    src: "/assets/images/profile.jpg",
    alt: "Portrait of Fatur Arfiansyah",
    caption: "Profile photo",
  } as ImageItem,
};

/* --------------------------- Stats / Impact band -------------------------- */

export interface Stat {
  /** Number the counter animates up to. */
  value: number;
  /** Optional starting value (e.g. 168 -> 4600). */
  from?: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

export const stats: Stat[] = [
  { from: 168, value: 4600, suffix: "+", label: "Instagram followers grown organically (Ideatax)" },
  { value: 100000, suffix: "+", label: "Total views on Ideatax content" },
  { value: 400000, suffix: "+", label: "Views on Arzyfa FC content" },
  { value: 9, suffix: "+", label: "Brands worked with" },
];

/* ----------------------------- Tools & Skills ----------------------------- */

export const tools: { name: string; logo: string }[] = [
  { name: "Adobe After Effects", logo: "/assets/logos/after-effects.svg" },
  { name: "Adobe Premiere Pro", logo: "/assets/logos/premiere-pro.svg" },
  { name: "Adobe Photoshop", logo: "/assets/logos/photoshop.svg" },
  { name: "Adobe Illustrator", logo: "/assets/logos/illustrator.svg" },
  { name: "DSLR / Mirrorless Camera", logo: "/assets/logos/camera.svg" },
  { name: "Microsoft Word", logo: "/assets/logos/word.svg" },
  { name: "PowerPoint", logo: "/assets/logos/powerpoint.svg" },
  { name: "Spreadsheet", logo: "/assets/logos/spreadsheet.svg" },
];

export const skills: string[] = [
  "Video Editing",
  "Motion Graphics",
  "Short-Form Content",
  "UI/UX Design",
  "Visual Storytelling",
  "Master of Ceremony / Hosting",
];

/* ------------------------------ Experience -------------------------------- */

export const brands: { name: string; logo: string }[] = [
  { name: "Ideatax", logo: "/assets/logos/ideatax.svg" },
  { name: "Vena Wasir Center", logo: "/assets/logos/vena.svg" },
  { name: "JSTERP", logo: "/assets/logos/jsterp.svg" },
  { name: "Pippit AI", logo: "/assets/logos/pippit.svg" },
  { name: "Titipbeliin", logo: "/assets/logos/titipbeliin.svg" },
  { name: "Opsi Consulting", logo: "/assets/logos/opsi.svg" },
  { name: "Chatplus AI", logo: "/assets/logos/chatplus.svg" },
  { name: "Arzyfa FC", logo: "/assets/logos/arzyfa.svg" },
  { name: "Football Dept Concept Store", logo: "/assets/logos/football-dept.svg" },
];

export const roles: { title: string; org: string; period: string; note: string }[] = [
  {
    title: "Fulltime Video Editor & UI/UX Designer",
    org: "Ideatax",
    period: "Current",
    note: "Built the brand from its digital foundation to its social presence — led website UI/UX, short-form content, and hosted webinars/talk shows as Master of Ceremony.",
  },
  {
    title: "Freelance Video Editor / Motion Designer",
    org: "Multiple brands",
    period: "Ongoing",
    note: "Short-form video and motion graphics across AI tech, e-commerce, healthcare, sports, and corporate clients.",
  },
];

export const education: { school: string; program: string; period: string }[] = [
  {
    school: "Universitas Muhammadiyah Prof. Dr. Hamka (UHAMKA)",
    program: "Faculty of Industrial Technology and Informatics — Informatics Engineering",
    period: "2024 – Present",
  },
  {
    school: "SMK Al Irsyad Al Islamiyyah",
    program: "Corporate Administration",
    period: "2020 – 2023",
  },
];

/* --------------------- Featured Case Study — Ideatax ---------------------- */

export const caseStudy = {
  client: "Ideatax",
  title: "Ideatax Website",
  discipline: "UI/UX Design",
  liveUrl: "https://ideatax.id/",
  overview:
    "Ideatax is a tax consulting firm serving individuals and corporate clients. The website was designed as a strategic digital platform to strengthen brand credibility, simplify complex tax services, and drive consultation conversions.",
  problem:
    "The previous structure lacked clarity in explaining services, making it hard for potential clients to understand offerings and take action. The challenge was transforming complex tax information into a clear, structured, conversion-oriented digital experience.",
  role:
    "Led UI/UX design — restructured the information architecture to simplify complex tax services and create a clearer, consultation-driven user journey, focusing on clarity, trust-building, and conversion flow.",

  process: [
    { phase: "Discover", desc: "User understanding and competitor benchmarking." },
    { phase: "Define & Ideate", desc: "Clarifying positioning and restructuring content flow." },
    { phase: "Design", desc: "Wireframing, visual design system, and high-fidelity UI." },
    { phase: "Validate", desc: "Feedback iteration and refinement." },
  ],

  steps: [
    { step: "Research", desc: "Conducted light user research and stakeholder interviews to understand client expectations and common confusion points in tax services." },
    { step: "Provide Assets", desc: "Mapped the user journey and defined information architecture to create a structured service flow." },
    { step: "Wireframe", desc: "Created low-fidelity wireframes to validate layout structure and content hierarchy before visual execution." },
    { step: "UI Design", desc: "Designed a high-fidelity desktop interface with a clean, modern, professional look aligned with financial industry standards." },
    { step: "UI Documentation", desc: "Developed design guidelines including typography, spacing system, and reusable components to ensure consistency during development." },
    { step: "Usability Testing", desc: "Validated navigation clarity and CTA placement through feedback sessions so users could easily find consultation access." },
  ],

  competitiveAnalysis:
    "Benchmarked against other Indonesian tax consulting websites to identify gaps in clarity, visual professionalism, and conversion structure. The redesign positioned Ideatax with stronger visual authority and cleaner service segmentation.",

  userResearch:
    "Findings showed that potential clients often feel overwhelmed by tax terminology. They need clarity, trust signals, and a simple path to consultation.",

  timeline: {
    note: "A 6-week sprint methodology — each week dedicated to specific tasks, reviewing progress at the end of each sprint to adapt and refine the approach.",
    weeks: [
      { week: "Week 1", focus: "Research" },
      { week: "Week 2", focus: "Wireframe" },
      { week: "Week 3", focus: "UI Design" },
      { week: "Week 4", focus: "Prototyping" },
      { week: "Week 5", focus: "Usability Testing" },
      { week: "Week 6", focus: "UI Documentation" },
    ],
  },

  conclusion:
    "This project strengthened my product mindset in service-based design. Even a company profile website should function as a structured conversion funnel — clear information architecture and intentional CTA placement strongly affect perceived trust and action. The Ideatax website now works as a strategic digital touchpoint supporting business growth.",

  // Desktop screenshots / mockups. Drop files in public/assets/images/case-study/
  mockups: [
    { src: "/assets/images/case-study/desktop-home.jpg", alt: "Ideatax website — homepage", caption: "Homepage — high-fidelity desktop UI" },
    { src: "/assets/images/case-study/wireframes.jpg", alt: "Ideatax wireframes", caption: "Low-fidelity wireframes" },
    { src: "/assets/images/case-study/design-system.jpg", alt: "Ideatax design system", caption: "UI documentation & components" },
  ] as ImageItem[],
};

/* ---------------------- Event & Professional Shoot ------------------------ */

export const shoots: ImageItem[] = [
  { src: "/assets/images/shoots/event-01.jpg", alt: "Event shoot 1", caption: "Event coverage" },
  { src: "/assets/images/shoots/event-02.jpg", alt: "Event shoot 2", caption: "Professional shoot" },
  { src: "/assets/images/shoots/event-03.jpg", alt: "Event shoot 3", caption: "Corporate portrait" },
  { src: "/assets/images/shoots/event-04.jpg", alt: "Event shoot 4", caption: "Webinar / talk show" },
  { src: "/assets/images/shoots/event-05.jpg", alt: "Event shoot 5", caption: "On-stage hosting" },
  { src: "/assets/images/shoots/event-06.jpg", alt: "Event shoot 6", caption: "Behind the scenes" },
  { src: "/assets/images/shoots/event-07.jpg", alt: "Event shoot 7", caption: "Studio shoot" },
  { src: "/assets/images/shoots/event-08.jpg", alt: "Event shoot 8", caption: "Group portrait" },
];

/* ----------------- Showreel highlights (two hero pieces) ------------------ */

export const showreel: VideoItem[] = [
  {
    label: "Coretax Socialization Teaser",
    poster: "/assets/images/thumbs/coretax-teaser.jpg",
    href: "", // <- paste your Google Drive / YouTube / IG link here
  },
  {
    label: "Motion Graphics Company Profile",
    poster: "/assets/images/thumbs/company-profile.jpg",
    href: "", // <- paste your Google Drive / YouTube / IG link here
  },
];

/* ----------------------- Client Work — Short-Form ------------------------- */

export const clients: ClientWork[] = [
  {
    name: "JSTERP",
    industry: "ERP Software",
    category: "Corporate",
    logo: "/assets/logos/jsterp.svg",
    description:
      "Awareness-driven, soft-selling storytelling that turned complex system features into clear, visually guided explanations for corporate decision-makers — positioning JSTERP as a credible, modern ERP provider.",
    videos: [
      { label: "JSTERP showreel", poster: "/assets/images/thumbs/jsterp.jpg", href: "" },
    ],
    link: "",
  },
  {
    name: "Titipbeliin",
    industry: "E-commerce / Personal Shopping",
    category: "E-commerce",
    logo: "/assets/logos/titipbeliin.svg",
    description:
      "Promotional short-form videos with clean visual composition and refined pacing to boost purchase interest without feeling overly sales-driven.",
    videos: [
      { label: "Titipbeliin promo", poster: "/assets/images/thumbs/titipbeliin.jpg", href: "" },
    ],
    link: "",
  },
  {
    name: "Opsi Consulting",
    industry: "Consulting",
    category: "Corporate",
    logo: "/assets/logos/opsi.svg",
    description:
      "Edited and restructured their company profile video into a confident, structured, visually clean corporate narrative to support business-development pitches.",
    videos: [
      { label: "Opsi company profile", poster: "/assets/images/thumbs/opsi.jpg", href: "" },
    ],
    link: "",
  },
  {
    name: "Arzyfa FC",
    industry: "Community Football / Youth Sports",
    category: "Sports",
    logo: "/assets/logos/arzyfa.svg",
    description:
      "Short-form football content with bold hooks, dynamic pacing, and strong on-screen text — generated 400,000+ combined views and built a recognizable digital football-community identity.",
    videos: [
      { label: "Arzyfa FC reel 1", poster: "/assets/images/thumbs/arzyfa-01.jpg", href: "" },
      { label: "Arzyfa FC reel 2", poster: "/assets/images/thumbs/arzyfa-02.jpg", href: "" },
    ],
    link: "",
  },
  {
    name: "Pippit AI",
    industry: "AI Technology",
    category: "AI Tech",
    logo: "/assets/logos/pippit.svg",
    description:
      "Short-form content with tailored typography, pacing, and animation to differentiate the brand and present features clearly within a competitive AI market.",
    videos: [
      { label: "Pippit AI feature reel", poster: "/assets/images/thumbs/pippit.jpg", href: "" },
    ],
    link: "",
  },
  {
    name: "Football Dept Concept Store",
    industry: "Football Lifestyle / Retail",
    category: "Sports",
    logo: "/assets/logos/football-dept.svg",
    description:
      "Clipped and restructured podcast content into 30–60s Instagram videos with precise trimming, dynamic pacing, subtitle emphasis, and strong hooks for high retention.",
    videos: [
      { label: "Football Dept podcast clips", poster: "/assets/images/thumbs/football-dept.jpg", href: "" },
    ],
    link: "",
  },
  {
    name: "Chatplus AI",
    industry: "AI Technology",
    category: "AI Tech",
    logo: "/assets/logos/chatplus.svg",
    description:
      "Short-form videos simplifying AI-powered features into concise, easy-to-follow content — dynamic pacing and clean motion to feel practical and user-friendly.",
    videos: [
      { label: "Chatplus AI explainer", poster: "/assets/images/thumbs/chatplus.jpg", href: "" },
    ],
    link: "",
  },
  {
    name: "Vena Wasir Center",
    industry: "Healthcare",
    category: "Healthcare",
    logo: "/assets/logos/vena.svg",
    description:
      "Motion graphics supporting doctor narratives with visual storytelling — making medical info clearer and the brand feel more modern, human, and accessible.",
    videos: [
      { label: "Vena Wasir motion graphics", poster: "/assets/images/thumbs/vena.jpg", href: "" },
    ],
    link: "",
  },
];

export const clientCategories: ("All" | ClientCategory)[] = [
  "All",
  "AI Tech",
  "E-commerce",
  "Healthcare",
  "Sports",
  "Corporate",
];

/* --------------------------------- Social --------------------------------- */

export const socials: { label: string; url: string }[] = [
  { label: "Instagram", url: "#" },
  { label: "LinkedIn", url: "#" },
  { label: "YouTube", url: "#" },
  { label: "TikTok", url: "#" },
];
