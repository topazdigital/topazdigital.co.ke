export type ResourceLink = { label: string; url: string };

export const officialResources: Record<string, ResourceLink[]> = {
  "eCitizen": [
    { label: "eCitizen portal", url: "https://www.ecitizen.go.ke" },
  ],
  "KRA & Tax": [
    { label: "Kenya Revenue Authority", url: "https://www.kra.go.ke" },
    { label: "iTax portal", url: "https://itax.kra.go.ke" },
  ],
  "NTSA & Vehicles": [
    { label: "National Transport and Safety Authority", url: "https://www.ntsa.go.ke" },
  ],
  "DCI & Police": [
    { label: "Directorate of Criminal Investigations", url: "https://www.dci.go.ke" },
  ],
  "M-Pesa & Money": [
    { label: "Safaricom M-Pesa", url: "https://www.safaricom.co.ke/personal/m-pesa" },
    { label: "Central Bank of Kenya", url: "https://www.centralbank.go.ke" },
  ],
  "Business": [
    { label: "Business Registration Service", url: "https://brs.go.ke" },
    { label: "Kenya Law", url: "https://kenyalaw.org" },
  ],
  "Health & SHA": [
    { label: "Social Health Authority", url: "https://sha.go.ke" },
  ],
  "Education & Funding": [
    { label: "HELB", url: "https://www.helb.co.ke" },
    { label: "KUCCPS", url: "https://www.kuccps.ac.ke" },
    { label: "KNEC", url: "https://www.knec.ac.ke" },
  ],
  "Web & Business": [
    { label: "Google Search Console", url: "https://search.google.com/search-console" },
    { label: "PageSpeed Insights", url: "https://pagespeed.web.dev" },
  ],
  "Domains & Hosting": [
    { label: "KeNIC (.co.ke registry)", url: "https://www.kenic.or.ke" },
  ],
  "TSC & Education": [
    { label: "Teachers Service Commission", url: "https://www.tsc.go.ke" },
  ],
};

export const siteResources: ResourceLink[] = [
  { label: "All how-to guides", url: "/blog" },
  { label: "Free downloads and forms", url: "/downloads" },
  { label: "Our cyber services", url: "/cyber" },
  { label: "Ask for a quote", url: "/quote" },
];
