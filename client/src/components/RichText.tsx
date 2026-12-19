import { Fragment } from "react";
import { Link } from "react-router-dom";

const LINK_RE = /\[([^\]]+)\]\(([^)\s]+)\)/g;

const linkClass =
  "font-semibold text-brand-700 underline decoration-brand-300 underline-offset-2 transition hover:text-brand-900";

export default function RichText({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  let match: RegExpExecArray | null;
  LINK_RE.lastIndex = 0;

  while ((match = LINK_RE.exec(text))) {
    if (match.index > last) {
      parts.push(<Fragment key={`t${match.index}`}>{text.slice(last, match.index)}</Fragment>);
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
    parts.push(<Fragment key="end">{text.slice(last)}</Fragment>);
  }

  return <>{parts}</>;
}
