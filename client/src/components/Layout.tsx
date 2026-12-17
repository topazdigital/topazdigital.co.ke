import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import SEO from "./SEO";
import WhatsAppFloat from "./WhatsAppFloat";
import RouteProgress from "./RouteProgress";
import { api } from "@/lib/api";
import { SITE } from "@/lib/site";

const siteLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE.baseUrl}/#organization`,
      name: "Topaz Digital",
      url: SITE.baseUrl,
      logo: `${SITE.baseUrl}/favicon.svg`,
      email: SITE.email,
      telephone: SITE.phone,
      description: "Kenyan digital agency for web design, SEO, hosting, domains, digital products and cyber services.",
      address: { "@type": "PostalAddress", addressLocality: "Nairobi", addressCountry: "KE" },
      areaServed: { "@type": "Country", name: "Kenya" },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: SITE.phone,
        contactType: "customer service",
        areaServed: "KE",
        availableLanguage: ["en", "sw"],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.baseUrl}/#website`,
      url: SITE.baseUrl,
      name: "Topaz Digital",
      publisher: { "@id": `${SITE.baseUrl}/#organization` },
      inLanguage: "en-KE",
    },
  ],
};

export default function Layout() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) return;
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  useEffect(() => {
    api
      .post("/track", { path: pathname, referrer: typeof document !== "undefined" ? document.referrer || "" : "" })
      .catch(() => {});
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <RouteProgress />
      <SEO jsonLd={siteLd} />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
