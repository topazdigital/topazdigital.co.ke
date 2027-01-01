import { ReactNode } from "react";
import { Link } from "react-router-dom";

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

export default function PageHero({ eyebrow, title, description, crumbs, children, align = "left", titleClassName = "" }: Props) {
  const centered = align === "center";
  return (
    <section className="relative border-b border-navy-100 bg-white">
      <div className="container-x py-4 sm:py-6">
        <div className={centered ? "text-center" : ""}>
          {crumbs && (
            <nav aria-label="Breadcrumb" className={`mb-2 flex flex-wrap items-center gap-1.5 text-xs font-semibold text-navy-500 ${centered ? "justify-center" : ""}`}>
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

          <h1 className={`mt-2 font-display text-2xl font-extrabold leading-tight tracking-tight text-navy-950 sm:text-3xl ${centered ? "mx-auto max-w-3xl" : ""} ${titleClassName}`}>{title}</h1>
          <div className={`mt-2 text-sm leading-relaxed text-navy-600 sm:text-base ${centered ? "mx-auto max-w-2xl" : "max-w-xl"}`}>{description}</div>

          {children && (
            <div className={`mt-3 flex flex-wrap items-center gap-2 ${centered ? "justify-center" : ""}`}>
              {children}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}