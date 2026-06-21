/**
 * Converts a display name into a URL-safe slug.
 * e.g. "John O'Brien" → "john-obrien"
 * @param {string} name
 * @returns {string}
 */
export function slugify(name) {
  return name
    .toLowerCase()
    .normalize('NFD')                    // decompose accents
    .replace(/[\u0300-\u036f]/g, '')     // strip accent marks
    .replace(/[^a-z0-9\s-]/g, '')       // remove non-alphanumeric (keep spaces + hyphens)
    .trim()
    .replace(/\s+/g, '-')               // spaces → hyphens
    .replace(/-+/g, '-')                // collapse multiple hyphens
    .slice(0, 60);                      // max 60 chars before suffix
}

/**
 * Generates a random alphanumeric suffix (4 chars) to append when a slug is taken.
 * @returns {string}
 */
export function randomSuffix() {
  return Math.random().toString(36).slice(2, 6);
}

/**
 * Build a candidate slug from a name, with an optional suffix.
 * @param {string} name
 * @param {boolean} [withSuffix]
 * @returns {string}
 */
export function buildSlug(name, withSuffix = false) {
  const base = slugify(name);
  if (!base) return randomSuffix() + randomSuffix(); // fallback for all-special-char names
  return withSuffix ? `${base}-${randomSuffix()}` : base;
}
