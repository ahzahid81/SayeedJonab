/**
 * Turn an admin-entered social / external link into a safe absolute URL.
 *
 *  - "t.me/channel"          -> "https://t.me/channel"
 *  - "@channel" (telegram)   -> "https://t.me/channel"
 *  - "http://youtube.com/x"  -> "https://youtube.com/x"
 *  - "//facebook.com/page"   -> "https://facebook.com/page"
 *
 * Without this, a link saved without "https://" is treated by the browser
 * as a page on this website and opens a 404.
 */
const SOCIAL_BASES = {
  telegram: "https://t.me/",
  facebook: "https://www.facebook.com/",
  youtube: "https://www.youtube.com/",
};

export function normalizeUrl(value, platform) {
  const raw = String(value || "").trim();

  if (!raw) return "";

  // mailto:, tel:, whatsapp: etc. are kept as they are.
  if (/^(mailto|tel|sms|whatsapp):/i.test(raw)) return raw;

  if (/^https:\/\//i.test(raw)) return raw;

  if (/^http:\/\//i.test(raw)) return raw.replace(/^http:\/\//i, "https://");

  if (raw.startsWith("//")) return `https:${raw}`;

  // "@username" or a bare username for a known platform.
  if (platform && SOCIAL_BASES[platform]) {
    const handle = raw.replace(/^@/, "");

    if (/^[\w.-]+$/.test(handle) && !handle.includes(".")) {
      return `${SOCIAL_BASES[platform]}${platform === "youtube" ? "@" : ""}${handle}`;
    }
  }

  // Looks like a domain ("t.me/x", "www.youtube.com/...").
  if (/^[\w-]+(\.[\w-]+)+(\/|$|\?)/.test(raw)) return `https://${raw}`;

  return raw;
}
