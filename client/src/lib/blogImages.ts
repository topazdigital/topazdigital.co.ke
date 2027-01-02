const categoryImages: Record<string, string> = {
  "eCitizen": "/images/blog/ecitizen.jpg",
  "KRA & Tax": "/images/blog/kra.jpg",
  "NTSA & Vehicles": "/images/blog/vehicles.jpg",
  "DCI & Police": "/images/blog/police.jpg",
  "M-Pesa & Money": "/images/blog/money.jpg",
  "Business": "/images/blog/business.jpg",
  "Health & SHA": "/images/blog/health.jpg",
  "Education & Funding": "/images/blog/education.jpg",
  "Web & Business": "/images/blog/web.jpg",
  "Domains & Hosting": "/images/blog/hosting.jpg",
  "TSC & Education": "/images/blog/tsc.jpg",
};

// 1200 x 630 JPEG share images for link previews (WhatsApp, Facebook, X, LinkedIn).
const categoryShareImages: Record<string, string> = {
  "eCitizen": "/images/og/og-blog-ecitizen.jpg",
  "KRA & Tax": "/images/og/og-blog-kra.jpg",
  "NTSA & Vehicles": "/images/og/og-blog-vehicles.jpg",
  "DCI & Police": "/images/og/og-blog-police.jpg",
  "M-Pesa & Money": "/images/og/og-blog-money.jpg",
  "Business": "/images/og/og-blog-business.jpg",
  "Health & SHA": "/images/og/og-blog-health.jpg",
  "Education & Funding": "/images/og/og-blog-education.jpg",
  "Web & Business": "/images/og/og-blog-web.jpg",
  "Domains & Hosting": "/images/og/og-blog-hosting.jpg",
  "TSC & Education": "/images/og/og-blog-tsc.jpg",
};

export const DEFAULT_SHARE_IMAGE = "/images/og/og-default.jpg";

const credits: Record<string, string> = {
  "/images/blog/best-betting-tips.webp": "Photo: Betty Longbottom, CC BY-SA 2.0, via Wikimedia Commons",
  "/images/blog/best-betting-sites.webp": "Photo: Milliped, CC BY 3.0, via Wikimedia Commons",
  "/images/blog/best-banks.webp": "Photo: Adrian Pingstone, Public domain, via Wikimedia Commons",
  "/images/blog/best-saccos.webp": "Photo: Haelliott, CC BY-SA 3.0, via Wikimedia Commons",
  "/images/blog/best-web-hosting.webp": "Photo: David Monniaux, CC BY-SA 3.0, via Wikimedia Commons",
  "/images/blog/best-domains.webp": "Photo: ComputerUserUser, CC0, via Wikimedia Commons",
  "/images/blog/best-internet.webp": "Photo: Stealth Communications, CC BY-SA 3.0, via Wikimedia Commons",
  "/images/blog/best-courier.webp": "Photo: ThomasYehYeh, CC BY-SA 4.0, via Wikimedia Commons",
  "/images/blog/best-insurance.webp": "Photo: Tangent, CC BY-SA 3.0, via Wikimedia Commons",
  "/images/blog/best-phone-repair.webp": "Photo: Amuzujoe, CC BY-SA 4.0, via Wikimedia Commons",
  "/images/blog/best-laptop-shops.webp": "Photo: Premeditated, Tom Page, Maurizio Pesce, CC BY 2.0, via Wikimedia Commons",
  "/images/blog/best-travel-agents.webp": "Photo: Clarke Dhana, CC BY-SA 4.0, via Wikimedia Commons",
  "/images/blog/best-hotels.webp": "Photo: Daniel Case, CC BY-SA 4.0, via Wikimedia Commons",
  "/images/blog/best-cyber-cafes.webp": "Photo: Larry D. Moore, CC BY 4.0, via Wikimedia Commons",
  "/images/blog/best-loan-apps.webp": "Photo: Fiona Graham, CC BY-SA 2.0, via Wikimedia Commons",
  "/images/blog/kra.jpg": "Photo: Arthur Buliva, CC BY-SA 3.0, via Wikimedia Commons",
  "/images/blog/vehicles.jpg": "Photo: Bahnfrend, CC BY-SA 4.0, via Wikimedia Commons",
  "/images/blog/money.jpg": "Photo: Fiona Graham, CC BY-SA 2.0, via Wikimedia Commons",
  "/images/blog/business.jpg": "Photo: BugWarp, CC BY 4.0, via Wikimedia Commons",
};

/** Returns the post image, or a matching category cover image when the post has none. */
export function guideImage(image: string | undefined, category: string): string {
  if (image) return image;
  return categoryImages[category] || categoryImages["Business"];
}

/** Returns the 1200 x 630 share image used in link previews. */
export function guideShareImage(category: string, image?: string): string {
  // Uploaded or remote post images are used as they are.
  if (image && (/^https?:\/\//i.test(image) || image.startsWith("/uploads/") || image.startsWith("/api/img/"))) return image;
  return categoryShareImages[category] || DEFAULT_SHARE_IMAGE;
}

export function imageCredit(image: string): string | undefined {
  return credits[image];
}
