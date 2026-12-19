import { useState } from "react";
import { Check, Facebook, Link2, Linkedin, Mail, MessageCircle, Send, Share2, Twitter } from "lucide-react";
import { SITE } from "@/lib/site";

type Props = {
  /** Full link to share. Defaults to the current page on topazdigital.co.ke. */
  url?: string;
  title?: string;
  /** Text shown before the link on WhatsApp, X and Telegram. Defaults to the title. */
  text?: string;
  className?: string;
};

/** Share row with WhatsApp, Facebook, X, LinkedIn, Telegram, email and copy link. */
export default function ShareButtons({ url, title, text, className = "" }: Props) {
  const path = typeof window !== "undefined" ? window.location.pathname : "/";
  const link = url || `${SITE.baseUrl}${path}`;
  const shareTitle = title || "Topaz Digital";
  const shareText = text || shareTitle;
  const enc = encodeURIComponent;
  const [copied, setCopied] = useState(false);

  const targets = [
    { label: "WhatsApp", href: `https://wa.me/?text=${enc(`${shareText} ${link}`)}`, icon: MessageCircle, cls: "border-emerald-200 text-emerald-700 hover:bg-emerald-50" },
    { label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${enc(link)}`, icon: Facebook, cls: "border-blue-200 text-blue-700 hover:bg-blue-50" },
    { label: "X", href: `https://twitter.com/intent/tweet?text=${enc(shareText)}&url=${enc(link)}`, icon: Twitter, cls: "hover:bg-navy-50" },
    { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc(link)}`, icon: Linkedin, cls: "border-sky-200 text-sky-700 hover:bg-sky-50" },
    { label: "Telegram", href: `https://t.me/share/url?url=${enc(link)}&text=${enc(shareText)}`, icon: Send, cls: "border-sky-200 text-sky-600 hover:bg-sky-50" },
    { label: "Email", href: `mailto:?subject=${enc(shareTitle)}&body=${enc(`${shareText}\n\n${link}`)}`, icon: Mail, cls: "hover:bg-navy-50" },
  ];

  async function copy() {
    try {
      await navigator.clipboard.writeText(link);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = link;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const btn = "inline-flex items-center gap-1.5 rounded-full border border-navy-100 bg-white px-3 py-1.5 text-xs font-bold text-navy-700 transition hover:border-brand-300 hover:text-brand-700";

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-bold text-navy-500"><Share2 size={14} /> Share:</span>
      {targets.map((t) => (
        <a
          key={t.label}
          href={t.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Share on ${t.label}`}
          title={`Share on ${t.label}`}
          className={`${btn} ${t.cls}`}
        >
          <t.icon size={14} /> <span className="hidden sm:inline">{t.label}</span>
        </a>
      ))}
      <button type="button" onClick={copy} aria-label="Copy link" title="Copy link" className={btn}>
        {copied ? <Check size={14} className="text-emerald-600" /> : <Link2 size={14} />}
        <span className="hidden sm:inline">{copied ? "Link copied!" : "Copy link"}</span>
      </button>
    </div>
  );
}
