const SECRET_SALT = "islamic-scholar-cms-admin";

export async function hashSecret(value) {
  const data = new TextEncoder().encode(
    `${SECRET_SALT}:${value}`
  );

  const digest = await crypto.subtle.digest(
    "SHA-256",
    data
  );

  return Array.from(new Uint8Array(digest))
    .map((byte) =>
      byte.toString(16).padStart(2, "0")
    )
    .join("");
}

export const AUTH_COOKIE = "admin_auth";

export function isAuthEnabled() {
  return Boolean(process.env.ADMIN_PASSWORD);
}
