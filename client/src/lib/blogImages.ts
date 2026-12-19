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

const credits: Record<string, string> = {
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

export function imageCredit(image: string): string | undefined {
  return credits[image];
}
