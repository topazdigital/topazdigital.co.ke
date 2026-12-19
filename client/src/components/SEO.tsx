import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { seoApi } from "@/lib/api";
import { SITE } from "@/lib/site";

type JsonLd = Record<string, any> | Record<string, any>[];

const DEFAULT_TITLE = "Topaz Digital | We Build Digital Success Together in Kenya";
const DEFAULT_DESCRIPTION = "Topaz Digital builds websites, brands and online growth for Kenyan businesses. Web design, SEO, hosting, domains, premium digital products and 60+ cyber services.";
const DEFAULT_IMAGE = "/images/og/og-default.jpg";

function absoluteUrl(u: string) {
  if (/^https?:\/\//i.test(u)) return u;
  return `${SITE.baseUrl}${u.startsWith("/") ? "" : "/"}${u}`;
}

export default function SEO({
  title,
  description,
  keywords,
  image,
  jsonLd,
  noindex,
  type = "website",
  imageAlt,
  publishedTime,
}: {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  jsonLd?: JsonLd;
  noindex?: boolean;
  type?: "website" | "article";
  imageAlt?: string;
  publishedTime?: string;
}) {
  const loc = useLocation();
  const [remote, setRemote] = useState<any>(null);
  useEffect(() => {
    seoApi.get(loc.pathname).then((d: any) => setRemote(d)).catch(() => {});
  }, [loc.pathname]);
  const t = remote?.title || title || DEFAULT_TITLE;
  const d = remote?.description || description || DEFAULT_DESCRIPTION;
  const k = remote?.keywords || keywords;
  const img = absoluteUrl(remote?.og_image || image || DEFAULT_IMAGE);
  const isOg = /\/images\/og\/[^/]+\.jpg$/i.test(img);
  const alt = imageAlt || t;
  const canonical = `${SITE.baseUrl}${loc.pathname}`;
  return (
    <Helmet>
      <title>{t}</title>
      <meta name="description" content={d} />
      {k && <meta name="keywords" content={k} />}
      {noindex ? <meta name="robots" content="noindex, nofollow" /> : <link rel="canonical" href={canonical} />}
      <meta property="og:site_name" content="Topaz Digital" />
      <meta property="og:locale" content="en_KE" />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={t} />
      <meta property="og:description" content={d} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={img} />
      {isOg && <meta property="og:image:type" content="image/jpeg" />}
      {isOg && <meta property="og:image:width" content="1200" />}
      {isOg && <meta property="og:image:height" content="630" />}
      <meta property="og:image:alt" content={alt} />
      {type === "article" && publishedTime && <meta property="article:published_time" content={publishedTime} />}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={t} />
      <meta name="twitter:description" content={d} />
      <meta name="twitter:image" content={img} />
      <meta name="twitter:image:alt" content={alt} />
      {jsonLd && <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>}
    </Helmet>
  );
}
