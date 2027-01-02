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
  "/images/blog/best-betting-tips.webp": "Photo: Twin edits, CC BY-SA 4.0, via Wikimedia Commons",
  "/images/blog/best-betting-sites.webp": "Photo: Endesia94, CC BY-SA 4.0, via Wikimedia Commons",
  "/images/blog/best-banks.webp": "Photo: Spartan Photography Kenya, CC BY 4.0, via Wikimedia Commons",
  "/images/blog/best-saccos.webp": "Photo: Ruslik0, CC BY-SA 4.0, via Wikimedia Commons",
  "/images/blog/best-web-hosting.webp": "Photo: David Monniaux, CC BY-SA 3.0, via Wikimedia Commons",
  "/images/blog/best-domains.webp": ".ke logo: KeNIC, Public domain, via Wikimedia Commons",
  "/images/blog/best-internet.webp": "Photo: Nairobi123, CC BY-SA 4.0, via Wikimedia Commons",
  "/images/blog/best-courier.webp": "Photo: DesiBoy101, CC BY 4.0, via Wikimedia Commons",
  "/images/blog/best-insurance.webp": "Photo: Eddiemm, CC BY-SA 4.0, via Wikimedia Commons",
  "/images/blog/best-phone-repair.webp": "Photo: Amuzujoe, CC BY-SA 4.0, via Wikimedia Commons",
  "/images/blog/best-laptop-shops.webp": "Photo: Premeditated, Tom Page, Maurizio Pesce, CC BY 2.0, via Wikimedia Commons",
  "/images/blog/best-travel-agents.webp": "Photo: Clarke Dhana, CC BY-SA 4.0, via Wikimedia Commons",
  "/images/blog/best-hotels.webp": "Photo: Pi3.124, CC BY-SA 4.0, via Wikimedia Commons",
  "/images/blog/best-cyber-cafes.webp": "Photo: Rashidijamaal, CC BY-SA 4.0, via Wikimedia Commons",
  "/images/blog/best-loan-apps.webp": "Photo: Fiona Graham, CC BY-SA 2.0, via Wikimedia Commons",
  "/images/blog/best-universities.webp": "Photo: Onsomu, CC BY-SA 4.0, via Wikimedia Commons",
  "/images/blog/best-pharmacies.webp": "Photo: Alimoha2021, CC BY-SA 4.0, via Wikimedia Commons",
  "/images/blog/best-payments.webp": "Photo: Fiona Graham, CC BY-SA 2.0, via Wikimedia Commons",
  "/images/blog/best-website-builders.webp": "Photo: FatherofGod, CC BY-SA 4.0, via Wikimedia Commons",
  "/images/blog/best-airlines.webp": "Photo: Mark Harkin, CC BY 2.0, via Wikimedia Commons",
  "/images/blog/best-ecommerce.webp": "Photo: Shixart1985, CC BY 2.0, via Wikimedia Commons",
  "/images/blog/best-jobs.webp": "Photo: amtec_photos, CC BY-SA 2.0, via Wikimedia Commons",
  "/images/blog/best-learning.webp": "Photo: Vanmulondo, CC BY-SA 4.0, via Wikimedia Commons",
  "/images/blog/best-cars.webp": "Photo: Vauxford, CC BY-SA 4.0, via Wikimedia Commons",
  "/images/blog/best-supermarkets.webp": "Photo: safaritravelplus, CC0, via Wikimedia Commons",
  "/images/blog/best-medical-labs.webp": "Photo: U.S. Department of Defense, Public domain, via Wikimedia Commons",
  "/images/blog/best-solar.webp": "Photo: PowerAfricaSolar, CC BY-SA 4.0, via Wikimedia Commons",
  "/images/blog/best-law-firms.webp": "Photo: Francis Akuka for the Wikimedia Foundation, CC0, via Wikimedia Commons",
  "/images/blog/best-laptop-brands.webp": "Photo: KK IN HK, CC BY-SA 4.0, via Wikimedia Commons",
  "/images/blog/best-antivirus.webp": "Photo: The White House, Public domain, via Wikimedia Commons",
  "/images/blog/best-pos-systems.webp": "Photo: ZidaneHartono, CC BY-SA 4.0, via Wikimedia Commons",
  "/images/blog/best-design-tools.webp": "Photo: MariaCl, CC BY-SA 4.0, via Wikimedia Commons",
  "/images/blog/best-shopping-malls.webp": "Photo: Cactus0625, CC BY-SA 4.0, via Wikimedia Commons",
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
