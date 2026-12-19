import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Phone } from "lucide-react";
import { GridPattern, Sparkle } from "./Graphics";

type Props = {
  title?: string;
  text?: string;
  primaryLabel?: string;
  primaryTo?: string;
};

function highlightTitle(title: string): ReactNode {
  const marker = "Extraordinary?";
  if (title.includes(marker)) {
    const before = title.split(marker)[0];
    return (
      <>
        {before}
        <span className="text-topaz-400">{marker}</span>
      </>
    );
  }
  const words = title.trim().split(/\s+/);
  const tail = words.slice(-2).join(" ");
  const head = words.slice(0, -2).join(" ");
  return (
    <>
      {head}
      {head ? " " : ""}
      <span className="text-topaz-400">{tail}</span>
    </>
  );
}

export default function CtaBanner({
  title = "Ready to Build Something Extraordinary?",
  text = "Tell us about your idea. We will help you shape it, build it and grow it — with clear pricing and local support.",
  primaryLabel = "Start Your Project",
  primaryTo = "/contact",
}: Props) {
  return (
    <section className="pb-10 pt-2 sm:pb-20 sm:pt-4">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[2rem] bg-navy-950 px-5 py-8 sm:rounded-[2.75rem] sm:px-10 sm:py-14 lg:px-16 lg:py-16">
          <img
            src="/images/skyline.webp"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover opacity-40"
            loading="lazy"
            decoding="async"
            width={1200}
            height={648}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/90 to-brand-900/55" aria-hidden="true" />
          <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full bg-topaz-500/40 blur-3xl" aria-hidden="true" />
          <div className="absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-brand-500/40 blur-3xl" aria-hidden="true" />
          <div className="bg-dots absolute right-8 top-8 h-24 w-24 rounded-2xl opacity-30" aria-hidden="true" />
          <GridPattern className="absolute -bottom-6 right-6 hidden h-40 w-40 text-white/15 sm:block" />
          <Sparkle className="absolute right-1/3 top-6 h-5 w-5 text-topaz-300/70" />
          <Sparkle className="absolute bottom-8 left-1/2 hidden h-3.5 w-3.5 text-white/50 sm:block" />

          <div className="relative grid items-center gap-5 sm:gap-8 lg:grid-cols-[1.25fr_0.75fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.2em] text-topaz-300 backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-topaz-400" /> Let&apos;s build together
              </span>
              <h2 className="mt-3 max-w-2xl font-display text-2xl font-extrabold leading-[1.14] tracking-tight text-white sm:mt-4 sm:text-4xl lg:text-[2.65rem]">
                {highlightTitle(title)}
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-navy-200 sm:text-base">{text}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch">
              <Link to={primaryTo} className="btn-primary w-full">
                {primaryLabel} <ArrowRight size={17} />
              </Link>
              <a href="tel:+254723744915" className="btn-glass w-full">
                <Phone size={17} /> +254 723 744 915
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
