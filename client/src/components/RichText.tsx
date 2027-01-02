import { Fragment } from "react";
import { Link } from "react-router-dom";

const LINK_RE = /\[([^\]]+)\]\(([^)\s]+)\)/g;
const BOLD_RE = /\*\*([^*]+)\*\*/g;

const linkClass =
  "font-semibold text-brand-700 underline decoration-brand-300 underline-offset-2 transition hover:text-brand-900";

function renderText(text: string, key: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  let last = 0;
  let match: RegExpExecArray | null;
  BOLD_RE.lastIndex = 0;
  while ((match = BOLD_RE.exec(text))) {
    if (match.index > last) parts.push(<Fragment key={`${key}t${last}`}>{text.slice(last, match.index)}</Fragment>);
    parts.push(<strong key={`${key}b${match.index}`} className="font-extrabold text-navy-950">{match[1]}</strong>);
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push(<Fragment key={`${key}e`}>{text.slice(last)}</Fragment>);
  return parts;
}

export default function RichText({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  let match: RegExpExecArray | null;
  LINK_RE.lastIndex = 0;

  while ((match = LINK_RE.exec(text))) {
    if (match.index > last) {
      parts.push(...renderText(text.slice(last, match.index), `t${match.index}`));
    }
    const label = match[1];
    const url = match[2];
    if (url.startsWith("/")) {
      parts.push(
        <Link key={`l${match.index}`} to={url} className={linkClass}>
          {label}
        </Link>
      );
    } else if (/^https?:\/\//i.test(url)) {
      parts.push(
        <a key={`a${match.index}`} href={url} target="_blank" rel="noopener noreferrer" className={linkClass}>
          {label}
        </a>
      );
    } else {
      parts.push(<Fragment key={`x${match.index}`}>{label}</Fragment>);
    }
    last = match.index + match[0].length;
  }

  if (last < text.length) {
    parts.push(...renderText(text.slice(last), "end"));
  }

  return <>{parts}</>;
}
