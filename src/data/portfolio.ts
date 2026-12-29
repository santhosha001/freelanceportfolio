export type ProjectCategory =
  | "Short-Form Reels"
  | "YouTube & Long-Form"
  | "Motion Graphics"
  | "Brand & Promo"
  | "Poster & Visuals";

export interface PortfolioProject {
  id: string;
  slotNumber: number;
  title: string;
  category: ProjectCategory;
  description: string;
  duration: string;
  /** Real result only, e.g. "120K Views". Leave out if unknown. */
  metric?: string;
  /**
   * Optional path to your 9:16 thumbnail image (e.g., "/thumbnails/project-01.jpg").
   */
  thumbnailUrl?: string;
  /**
   * Optional path or URL to your 9:16 video file (e.g., "/videos/project-01.mp4").
   */
  videoUrl?: string;
  /** Optional 5-second silent clip that plays on hover. */
  previewUrl?: string;
  accentFrom: string;
  accentTo: string;
  tools: string[];
}

export interface PosterSlot {
  id: string;
  slotNumber: number;
  title: string;
  category: string;
  description: string;
  /**
   * Optional path to your poster image (e.g., "/posters/poster-01.jpg").
   */
  imageUrl?: string;
  accentFrom: string;
  accentTo: string;
}

export const PORTFOLIO_CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "Short-Form Reels",
  "YouTube & Long-Form",
  "Motion Graphics",
  "Brand & Promo",
  "Poster & Visuals",
];

/**
 * 12 DEDICATED 9:16 VIDEO SLOTS
 * ------------------------------
 * Place your thumbnails in `public/thumbnails/` and videos in `public/videos/`
 * and update `title`, `category`, `description`, `thumbnailUrl`, and `videoUrl`.
 */
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "slot-01",
    slotNumber: 1,
    title: "Shell Story: Documentary Reel",
    category: "Short-Form Reels",
    description:
      "Talking-head story on Nigeria and oil, cut with cinematic B-roll and bold two-tone captions.",
    duration: "01:06",
    thumbnailUrl: "/thumbnails/shell-story.webp",
    videoUrl: "/videos/shell-story.mp4",
    previewUrl: "/videos/previews/shell-story.mp4",
    accentFrom: "#111111",
    accentTo: "#C8102E",
    tools: [],
  },
  {
    id: "slot-02",
    slotNumber: 2,
    title: "Why I Left My $30,000 Business",
    category: "Motion Graphics",
    description:
      "Podcast-style clip built out with animated charts, kinetic text and clean graphic scenes.",
    duration: "00:30",
    thumbnailUrl: "/thumbnails/long-hours.webp",
    videoUrl: "/videos/long-hours.mp4",
    previewUrl: "/videos/previews/long-hours.mp4",
    accentFrom: "#111111",
    accentTo: "#C8102E",
    tools: [],
  },
  {
    id: "slot-03",
    slotNumber: 3,
    title: "WFL: Business Strategy Session",
    category: "Brand & Promo",
    description:
      "Workplace promo with smooth team shots, a warm grade and glowing keyword titles.",
    duration: "00:24",
    thumbnailUrl: "/thumbnails/wfl-strategy-session.webp",
    videoUrl: "/videos/wfl-strategy-session.mp4",
    previewUrl: "/videos/previews/wfl-strategy-session.mp4",
    accentFrom: "#111111",
    accentTo: "#C8102E",
    tools: [],
  },
  {
    id: "slot-04",
    slotNumber: 4,
    title: "MG Squad: Editors Needed",
    category: "Motion Graphics",
    description:
      "Hiring call edited with animated timelines, pop-up UI cards and synced captions.",
    duration: "00:45",
    thumbnailUrl: "/thumbnails/mg-editors-needed.webp",
    videoUrl: "/videos/mg-editors-needed.mp4",
    previewUrl: "/videos/previews/mg-editors-needed.mp4",
    accentFrom: "#111111",
    accentTo: "#C8102E",
    tools: [],
  },
  {
    id: "slot-05",
    slotNumber: 5,
    title: "How Freelancers Get Clients",
    category: "Short-Form Reels",
    description:
      "Advice reel with story cutaways, layered shots and glowing word-by-word captions.",
    duration: "00:41",
    thumbnailUrl: "/thumbnails/freelancer-clients.webp",
    videoUrl: "/videos/freelancer-clients.mp4",
    previewUrl: "/videos/previews/freelancer-clients.mp4",
    accentFrom: "#111111",
    accentTo: "#C8102E",
    tools: [],
  },
  {
    id: "slot-06",
    slotNumber: 6,
    title: "Rating Editing Software",
    category: "Short-Form Reels",
    description:
      "CapCut, Premiere Pro, DaVinci Resolve and After Effects scored with on-screen rating cards.",
    duration: "00:49",
    thumbnailUrl: "/thumbnails/software-ratings.webp",
    videoUrl: "/videos/software-ratings.mp4",
    previewUrl: "/videos/previews/software-ratings.mp4",
    accentFrom: "#111111",
    accentTo: "#C8102E",
    tools: [],
  },
  {
    id: "slot-07",
    slotNumber: 7,
    title: "Fitness Transformation Mini-Doc",
    category: "YouTube & Long-Form",
    description:
      "Emotional storytelling arc combining raw gym footage, voiceover pacing, and atmospheric color styling.",
    duration: "01:10",
    metric: "510K Views",
    thumbnailUrl: "",
    videoUrl: "",
    accentFrom: "#7E22CE",
    accentTo: "#B91C1C",
    tools: ["Premiere Pro", "CapCut"],
  },
  {
    id: "slot-08",
    slotNumber: 8,
    title: "Fintech App UI Explainers",
    category: "Motion Graphics",
    description:
      "Clean 2D UI animations, micro-interactions, and smooth masking transitions for paid social campaigns.",
    duration: "00:38",
    metric: "2.4M Impressions",
    thumbnailUrl: "",
    videoUrl: "",
    accentFrom: "#6366F1",
    accentTo: "#EC4899",
    tools: ["After Effects", "Photoshop"],
  },
  {
    id: "slot-09",
    slotNumber: 9,
    title: "Personal Brand Authority Reel",
    category: "Short-Form Reels",
    description:
      "Talking-head raw clip turned into a scroll-stopping reel with pattern interrupts every 3 seconds.",
    duration: "00:47",
    metric: "1.1M Views",
    thumbnailUrl: "",
    videoUrl: "",
    accentFrom: "#8B5CF6",
    accentTo: "#EF4444",
    tools: ["Premiere Pro", "After Effects"],
  },
  {
    id: "slot-10",
    slotNumber: 10,
    title: "Music Festival Aftermovie Cut",
    category: "Brand & Promo",
    description:
      "High-energy beat-matched edit with film halation, light leaks, and crowd-to-stage seamless transitions.",
    duration: "00:55",
    metric: "300K+ Shares",
    thumbnailUrl: "",
    videoUrl: "",
    accentFrom: "#A855F7",
    accentTo: "#E11D48",
    tools: ["Premiere Pro", "After Effects"],
  },
  {
    id: "slot-11",
    slotNumber: 11,
    title: "Creator Reel: Retention Cut",
    category: "Short-Form Reels",
    description:
      "Dynamic sound-designed vertical reel crafted for maximum watch-through rate.",
    duration: "00:39",
    metric: "780K Views",
    thumbnailUrl: "",
    videoUrl: "",
    accentFrom: "#7C3AED",
    accentTo: "#F43F5E",
    tools: ["CapCut", "After Effects"],
  },
  {
    id: "slot-12",
    slotNumber: 12,
    title: "E-Commerce Brand Anthem Film",
    category: "Brand & Promo",
    description:
      "Cinematic hero brand reel blending studio product shots, soundscapes, and strategic CTA closure.",
    duration: "01:05",
    metric: "4.1x ROAS",
    thumbnailUrl: "",
    videoUrl: "",
    accentFrom: "#6D28D9",
    accentTo: "#EF4444",
    tools: ["Premiere Pro", "After Effects"],
  },
];

/**
 * 10 DEDICATED POSTER DESIGN SLOTS
 * ---------------------------------
 * Place your poster images in `public/posters/` (e.g. "/posters/poster-01.jpg")
 * and update `imageUrl`, `title`, `category`, and `description` below.
 */
export const POSTER_SLOTS: PosterSlot[] = [
  {
    id: "poster-01",
    slotNumber: 1,
    title: "Just Like It: Sneaker Poster",
    category: "Product Poster",
    description:
      "Sneaker ad concept with a sweeping colour ribbon and dramatic studio lighting.",
    imageUrl: "/posters/just-like-it-sneaker.webp",
    accentFrom: "#111111",
    accentTo: "#C8102E",
  },
  {
    id: "poster-02",
    slotNumber: 2,
    title: "MJS: Interior Design Flyer",
    category: "Business Flyer",
    description:
      "Services flyer with angled photo framing, icon badges and a clear contact strip.",
    imageUrl: "/posters/mjs-interiors.jpg",
    accentFrom: "#111111",
    accentTo: "#C8102E",
  },
  {
    id: "poster-03",
    slotNumber: 3,
    title: "Taste as Good as It Smells",
    category: "Café Poster",
    description:
      "Coffee shop poster with a hero cup, menu list and rich dark textures.",
    imageUrl: "/posters/coffee-shop.jpg",
    accentFrom: "#111111",
    accentTo: "#C8102E",
  },
  {
    id: "poster-04",
    slotNumber: 4,
    title: "Best Medical Services",
    category: "Healthcare Poster",
    description:
      "Clean teal healthcare layout with a curved portrait frame and service list.",
    imageUrl: "/posters/medical-services.jpg",
    accentFrom: "#111111",
    accentTo: "#C8102E",
  },
  {
    id: "poster-05",
    slotNumber: 5,
    title: "Masterclass Promo Poster",
    category: "Event Creative",
    description: "Clean hierarchy designed to convert Instagram story traffic.",
    imageUrl: "",
    accentFrom: "#7E22CE",
    accentTo: "#EF4444",
  },
  {
    id: "poster-06",
    slotNumber: 6,
    title: "Brand Campaign Visual",
    category: "Brand Identity",
    description: "Consistent color grading and bold editorial composition.",
    imageUrl: "",
    accentFrom: "#8B5CF6",
    accentTo: "#E11D48",
  },
  {
    id: "poster-07",
    slotNumber: 7,
    title: "YouTube Thumbnail: Tech",
    category: "Thumbnail Design",
    description: "Scroll-stopping facial contrast and minimal text hook.",
    imageUrl: "",
    accentFrom: "#6366F1",
    accentTo: "#EF4444",
  },
  {
    id: "poster-08",
    slotNumber: 8,
    title: "Streetwear Drop Flyer",
    category: "Fashion Poster",
    description: "Grainy editorial texture with crimson accent highlights.",
    imageUrl: "",
    accentFrom: "#7C3AED",
    accentTo: "#B91C1C",
  },
  {
    id: "poster-09",
    slotNumber: 9,
    title: "Fitness Challenge Poster",
    category: "Promotional Poster",
    description: "High-energy kinetic layout for social media campaigns.",
    imageUrl: "",
    accentFrom: "#9333EA",
    accentTo: "#F43F5E",
  },
  {
    id: "poster-10",
    slotNumber: 10,
    title: "Creator Brand Kit Poster",
    category: "Brand Identity",
    description: "Signature visual template built for consistent posting.",
    imageUrl: "",
    accentFrom: "#6D28D9",
    accentTo: "#EF4444",
  },
];
