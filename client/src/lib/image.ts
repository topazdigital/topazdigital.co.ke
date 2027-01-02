// Product images are cached and served from our own domain.
// The path matches the cached copy, so the original host is never shown.
export function productImage(url?: string) {
  if (!url) return "";
  const abs = String(url).match(/^(?:https?:)?\/\/([^/]+)\/wp-content\/uploads\/(.+)$/);
  if (abs) return `/api/img/${abs[1].toLowerCase()}/${abs[2]}`;
  const m = String(url).match(/\/wp-content\/uploads\/(.+)$/);
  if (m) return `/api/img/${m[1]}`;
  return url;
}
