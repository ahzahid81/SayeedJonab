const SECRET_SALT = "islamic-scholar-cms-admin";

const encoder = new TextEncoder();

export const AUTH_COOKIE = "admin_auth";

/** Session lifetime in seconds (7 days). */
export const SESSION_MAX_AGE = 60 * 60 * 24 * 7;

/**
 * Secret used to sign admin session cookies.
 *
 * Prefers an explicit AUTH_SECRET, then falls back to other server-only
 * secrets so the admin area stays protected even when AUTH_SECRET has not
 * been configured on the hosting provider.
 */
export function getAuthSecret() {
  return (
    process.env.AUTH_SECRET ||
    process.env.ADMIN_PASSWORD ||
    process.env.MONGODB_URI ||
    "islamic-scholar-cms-fallback-secret"
  );
}

/** Hash a value (used for admin passwords). */
export async function hashSecret(value) {
  const data = encoder.encode(`${SECRET_SALT}:${value}`);

  const digest = await crypto.subtle.digest("SHA-256", data);

  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

function bytesToBase64Url(input) {
  const bytes =
    input instanceof Uint8Array ? input : new Uint8Array(input);

  let binary = "";

  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }

  return btoa(binary)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

function base64UrlToBytes(value) {
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/");

  const padded =
    normalized + "=".repeat((4 - (normalized.length % 4)) % 4);

  const binary = atob(padded);

  const bytes = new Uint8Array(binary.length);

  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }

  return bytes;
}

async function sign(value) {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(getAuthSecret()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );

  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    encoder.encode(value)
  );

  return bytesToBase64Url(signature);
}

function timingSafeEqual(a = "", b = "") {
  if (a.length !== b.length) return false;

  let result = 0;

  for (let i = 0; i < a.length; i += 1) {
    result |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }

  return result === 0;
}

/** Build a signed session token for a logged in admin. */
export async function createSessionToken(payload = {}) {
  const now = Math.floor(Date.now() / 1000);

  const body = {
    ...payload,
    iat: now,
    exp: now + SESSION_MAX_AGE,
  };

  const encoded = bytesToBase64Url(
    encoder.encode(JSON.stringify(body))
  );

  const signature = await sign(encoded);

  return `${encoded}.${signature}`;
}

/** Verify a session token. Returns the payload, or null when invalid. */
export async function verifySessionToken(token) {
  if (!token || typeof token !== "string") return null;

  const parts = token.split(".");

  if (parts.length !== 2) return null;

  const [encoded, signature] = parts;

  const expected = await sign(encoded);

  if (!timingSafeEqual(signature, expected)) return null;

  try {
    const payload = JSON.parse(
      new TextDecoder().decode(base64UrlToBytes(encoded))
    );

    if (!payload?.exp || payload.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }

    return payload;
  } catch {
    return null;
  }
}
