import servicesSeed from "@/data/services.json";
import cyberSeed from "@/data/cyber.json";
import productsSeed from "@/data/products.json";
import hostingSeed from "@/data/hosting.json";
import domainsSeed from "@/data/domains.json";

const addIds = (items: any[]) => items.map((item, index) => ({ ...item, id: item.id ?? index + 1 }));

export const fallbackServices: any[] = addIds(servicesSeed as any[]);
export const fallbackCyber: any[] = addIds(cyberSeed as any[]);
export const fallbackProducts: any[] = addIds(productsSeed as any[]);
export const fallbackHosting: any[] = addIds(hostingSeed as any[]);
export const fallbackDomains: any[] = addIds(domainsSeed as any[]);

export const getFallbackService = (slug?: string) => fallbackServices.find((s) => s.slug === slug);
export const getFallbackCyberService = (slug?: string) => fallbackCyber.find((s) => s.slug === slug);
export const getFallbackProduct = (slug?: string) => fallbackProducts.find((s) => s.slug === slug);

export const cyberCategoryNames = [
  "All",
  "KRA",
  "eCitizen",
  "TSC",
  "NTSA",
  "Health",
  "Education",
  "County",
  "Finance",
  "Telecom",
  "IT",
  "Other",
];

export const parseFeatures = (features: any): string[] => {
  if (Array.isArray(features)) return features;
  if (typeof features === "string") {
    try {
      const parsed = JSON.parse(features);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return features.split(",").map((f) => f.trim()).filter(Boolean);
    }
  }
  return [];
};
