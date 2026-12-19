// Product images are cached and served from our own domain.
// The path matches the cached copy, so the original host is never shown.
export function productImage(url?: string) {
  if (!url) return "";
  const m = String(url).match(/\/wp-content\/uploads\/(.+)$/);
  if (m) return `/api/img/${m[1]}`;
  return url;
}
