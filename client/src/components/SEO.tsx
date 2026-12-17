import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { seoApi } from "@/lib/api";

export default function SEO({ title, description, keywords, image }: { title?: string; description?: string; keywords?: string; image?: string }) {
  const loc = useLocation();
  const [remote, setRemote] = useState<any>(null);
  useEffect(() => {
    seoApi.get(loc.pathname).then((d: any) => setRemote(d)).catch(() => {});
  }, [loc.pathname]);
  const t = remote?.title || title || "Topaz Digital | Kenya's Digital Growth Partner";
  const d = remote?.description || description || "Topaz Digital - web design, development, SEO, hosting, domains and Kenyan cyber services.";
  const k = remote?.keywords || keywords;
  const img = remote?.og_image || image;
  return (
    <Helmet>
      <title>{t}</title>
      <meta name="description" content={d} />
      {k && <meta name="keywords" content={k} />}
      <meta property="og:title" content={t} />
      <meta property="og:description" content={d} />
      {img && <meta property="og:image" content={img} />}
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary_large_image" />
      <link rel="canonical" href={`https://topazdigital.co.ke${loc.pathname}`} />
    </Helmet>
  );
}