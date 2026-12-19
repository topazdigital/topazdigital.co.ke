// Product images from the partner store are cached and served from our own domain.
export function productImage(url?: string) {
  if (!url) return "";
  if (url.includes("sky-coder.com/wp-content/uploads/")) {
    return `/api/img?url=${encodeURIComponent(url)}`;
  }
  return url;
}
