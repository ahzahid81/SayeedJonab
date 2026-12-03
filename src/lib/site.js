/**
 * Public base URL of the website, used for metadata, robots.txt and the
 * sitemap. Set NEXT_PUBLIC_APP_URL in Vercel to the real domain; until then
 * the Vercel production domain (or the live vercel.app address) is used so
 * search engines never see "http://localhost:3000".
 */
const DEFAULT_SITE_URL = "https://sayeed-jonab-kappa.vercel.app";

export function getSiteUrl() {
  const fromEnv =
    process.env.NEXT_PUBLIC_APP_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "");

  const url = (fromEnv || DEFAULT_SITE_URL).trim();

  // Never publish a localhost address in production.
  if (process.env.NODE_ENV === "production" && /localhost|127\.0\.0\.1/.test(url)) {
    return DEFAULT_SITE_URL;
  }

  return url.replace(/\/+$/, "");
}
