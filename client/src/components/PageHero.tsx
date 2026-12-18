import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { GridPattern, Sparkle } from "./Graphics";

type Crumb = { label: string; to?: string };

type Props = {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  crumbs?: Crumb[];
  children?: ReactNode;
  visual?: ReactNode;
  align?: "left" | "center";
  titleClassName?: string;
};

export default function PageHero({ eyebrow, title, description, crumbs, children, visual, align = "left", titleClassName = "" }: Props) {
  const centered = align === "center";
  return (
    <section className="relative overflow-hidden bg-hero">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -right-24 -top-28 h-[26rem] w-[26rem] rounded-full bg-brand-500/15 blur-3xl" />
        <div className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-topaz-400/15 blur-3xl" />
        <div className="absolute right-8 top-10 hidden h-40 w-40 rounded-full border-[18px] border-brand-500/10 lg:block" />
        <div className="bg-dots absolute left-6 top-10 h-28 w-28 opacity-50" />
        <GridPattern className="absolute right-4 top-4 hidden h-52 w-52 text-brand-500/10 lg:block" />
        <Sparkle className="absolute left-[12%] top-20 h-5 w-5 text-topaz-400/70" />
        <Sparkle className="absolute right-[22%] top-14 h-3.5 w-3.5 text-brand-400/60" />
        <svg className="absolute bottom-0 left-0 w-full text-white" viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 40 C 240 78 480 4 760 34 C 1040 64 1230 22 1440 46 V70 H0Z" fill="currentColor" />
        </svg>
      </div>

      <div className={`container-x relative pb-12 pt-6 sm:pb-16 sm:pt-14 lg:pb-24 lg:pt-20 ${visual ? "grid items-center gap-8 sm:gap-10 lg:grid-cols-[1.04fr_0.96fr] lg:gap-14" : "max-w-4xl"}`}>
        <div className={centered ? "text-center" : ""}>
          {crumbs && (
            <nav aria-label="Breadcrumb" className={`mb-4 flex flex-wrap items-center gap-1.5 text-xs font-semibold text-navy-500 sm:mb-6 ${centered ? "justify-center" : ""}`}>
              <Link to="/" className="transition hover:text-brand-600">Home</Link>
              {crumbs.map((c) => (
                <span key={c.label} className="flex items-center gap-1.5">
                  <span className="text-navy-300">/</span>
                  {c.to ? <Link to={c.to} className="transition hover:text-brand-600">{c.label}</Link> : <span className="text-navy-700">{c.label}</span>}
                </span>
              ))}
            </nav>
          )}

          <span className="eyebrow-pill">
            <span className="h-2 w-2 rounded-full bg-brand-600" />
            {eyebrow}
          </span>

          <h1 className={`page-title mt-4 sm:mt-5 ${centered ? "mx-auto max-w-3xl" : ""} ${titleClassName}`}>{title}</h1>
          <div className={`lead mt-3.5 sm:mt-5 ${centered ? "mx-auto max-w-2xl" : "max-w-xl"}`}>{description}</div>

          {children && (
            <div className={`mt-6 flex flex-wrap items-center gap-2.5 sm:mt-8 sm:gap-3 ${centered ? "justify-center" : ""}`}>
              {children}
            </div>
          )}
        </div>

        {visual && <div className="relative hidden lg:block">{visual}</div>}
      </div>
    </section>
  );
}
