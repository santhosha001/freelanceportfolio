/**
 * CENTRAL SITE CONFIGURATION
 * --------------------------
 * Edit this file to update your brand name, logo, email, phone/WhatsApp,
 * Google Form URL, and Homepage 16:9 Image without touching any page code.
 */

export const SITE_CONFIG = {
  siteUrl: "https://sandy-editorfrnd-portfolio.vercel.app",
  brandName: "sandy_editorfrnd",
  creatorName: "sandy_editorfrnd",
  role: "Freelance Video Editor & Poster Designer",
  location: "India (IST • UTC+5:30)",

  // Official Brand Logo
  logoUrl: "/images/logo-beige.jpg",

  // About Me Portrait Image
  aboutImageUrl: "/images/about-me.jpg",

  // Contact Details
  email: "sandyeditorfrnd@gmail.com",
  emailSubject: "Video Editing / Poster Design Project Inquiry",
  phoneDisplay: "+91 90037 73691",
  phoneHref: "tel:+919003773691",
  whatsappNumber: "919003773691",
  whatsappDisplay: "+91 90037 73691",
  whatsappPrefillMessage:
    "Hi sandy_editorfrnd! I visited your portfolio and would like to discuss a video editing / design project.",

  // Client Enquiry Google Form
  googleFormUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLSeD9i1s6DbgH07IAWy8HDmBB1phsEhjLrYCan7epKSCqhGcSg/viewform?usp=publish-editor",

  // Book a Strategy Call Google Form
  strategyCallFormUrl:
    "https://docs.google.com/forms/d/12aTCrhNSWOmiQIdxtulfRE9VQ63YWig4LtuEjBpcKyw/viewform",

  // Homepage 16:9 Media Image
  heroMedia: {
    imageUrl: "/images/hero-showcase.jpg",
    imageAlt: "sandy_editorfrnd, video editor at Work",
    badge: "",
    title: "",
    caption: "",
  },

  socials: {
    instagram:
      "https://www.instagram.com/sandy_editorfrnd?dmpr=MWQ3aHFlZGtld2RnNg==",
    youtube: "https://youtube.com",
    behance: "https://behance.net",
  },
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const message = encodeURIComponent(
    customMessage ?? SITE_CONFIG.whatsappPrefillMessage
  );
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${message}`;
}

export function getMailtoUrl(): string {
  const subject = encodeURIComponent(SITE_CONFIG.emailSubject);
  return `mailto:${SITE_CONFIG.email}?subject=${subject}`;
}
