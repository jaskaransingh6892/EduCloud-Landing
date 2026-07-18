// Public URL where this landing page is hosted (used for canonical URLs,
// sitemap, robots and social-share cards). Set NEXT_PUBLIC_SITE_URL in prod.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://educationcloud.co.in"
).replace(/\/$/, "");

// The EducationCloud portal login URL.
// Override at build/run time with NEXT_PUBLIC_PORTAL_URL (see .env.local.example).
// The fallback is the live portal, not localhost: this value is baked into the page at
// build time, so a build that forgets the variable would otherwise ship a link to the
// developer's own machine.
export const PORTAL_URL =
  process.env.NEXT_PUBLIC_PORTAL_URL || "https://app.educationcloud.co.in/Home/Login";

// Origin of the EducationCloud app, used for public API calls (e.g. live pricing).
// Defaults to the app subdomain; override with NEXT_PUBLIC_API_URL.
export const API_BASE = (
  process.env.NEXT_PUBLIC_API_URL || "https://app.educationcloud.co.in"
).replace(/\/$/, "");

// WhatsApp enquiry number in international format, digits only (no +, spaces or dashes).
// Example: 919876543210  ->  country code 91 + number.
// Set NEXT_PUBLIC_WHATSAPP_NUMBER in .env.local to your real number.
export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918968430482";

export const WHATSAPP_MESSAGE = "Hi! I'd like to enquire about EducationCloud.";

export function whatsappUrl(message = WHATSAPP_MESSAGE) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
