const IMMUTABLE_KEYS = [
  "_id",
  "__v",
  "createdAt",
  "updatedAt",
];

/**
 * Removes fields that must never be overwritten from an
 * incoming request body before it is written to MongoDB.
 */
export function sanitizePayload(body = {}) {
  if (!body || typeof body !== "object") return {};

  const payload = { ...body };

  for (const key of IMMUTABLE_KEYS) {
    delete payload[key];
  }

  return payload;
}

/**
 * Normalises a tags value (array or comma separated string)
 * into a clean array of non-empty strings.
 */
export function cleanTags(tags) {
  if (Array.isArray(tags)) {
    return tags
      .map((tag) => String(tag).trim())
      .filter(Boolean);
  }

  if (typeof tags === "string") {
    return tags
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);
  }

  return [];
}
