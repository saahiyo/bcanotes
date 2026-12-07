const CANONICAL_ORIGIN = "https://www.bcanotes.tech";

function resolveSiteUrl(): string {
  const raw = (process.env.NEXT_PUBLIC_SITE_URL || CANONICAL_ORIGIN)
    .trim()
    .replace(/\/+$/, "");

  // Keep sitemap/canonicals on www so they never hit the apex → www 308
  try {
    const url = new URL(raw);
    if (url.hostname === "bcanotes.tech" || url.hostname === "www.bcanotes.tech") {
      return CANONICAL_ORIGIN;
    }
  } catch {
    // Fall through to raw / default below
  }

  if (raw === "https://bcanotes.tech" || raw === "http://bcanotes.tech") {
    return CANONICAL_ORIGIN;
  }

  return raw || CANONICAL_ORIGIN;
}

export const siteUrl = resolveSiteUrl();
