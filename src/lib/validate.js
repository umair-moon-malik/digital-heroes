/**
 * Server-side validation and sanitization for portfolio data.
 * Client-side validation is decoration — this is the actual gate.
 */

// ─── Field length limits ────────────────────────────────────────────────────
const LIMITS = {
  name: 100,
  title: 120,
  bio: 500,
  skillItem: 50,
  skillCount: 20,
  projectTitle: 100,
  projectDescription: 300,
  projectLink: 500,
  projectCount: 10,
  socialLink: 500,
};

/**
 * Validates and sanitizes a URL string.
 * Must start with http:// or https:// — rejects javascript:, data:, relative paths, etc.
 * Returns the sanitized URL or "" if invalid.
 * @param {string | undefined} url
 * @returns {string}
 */
export function sanitizeUrl(url) {
  if (!url || typeof url !== 'string') return '';
  let trimmed = url.trim();
  if (!trimmed) return '';
  // If it doesn't start with http:// or https://, check if it has any other scheme.
  // If not, auto-prepend https:// to support inputs like 'github.com/user'.
  if (!/^https?:\/\//i.test(trimmed)) {
    if (!/^[a-z][a-z0-9.+-]*:/i.test(trimmed)) {
      trimmed = 'https://' + trimmed;
    }
  }
  // Must start with http:// or https:// (case-insensitive)
  if (!/^https?:\/\//i.test(trimmed)) return '';
  // Basic length guard
  if (trimmed.length > 2048) return '';
  return trimmed;
}

/**
 * Validates and sanitizes an email address (basic RFC-ish check).
 * @param {string | undefined} email
 * @returns {string}
 */
export function sanitizeEmail(email) {
  if (!email || typeof email !== 'string') return '';
  const trimmed = email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return '';
  return trimmed;
}

/**
 * Clamps a string to a maximum length.
 * @param {string | undefined} str
 * @param {number} maxLen
 * @returns {string}
 */
function clamp(str, maxLen) {
  if (!str || typeof str !== 'string') return '';
  return str.trim().slice(0, maxLen);
}

/**
 * Validates and sanitizes a full portfolio submission (create or edit).
 * Returns { data, errors } — errors is null if valid, or an object of field → message.
 *
 * @param {Object} raw - Raw request body
 * @returns {{ data: Object | null, errors: Object | null }}
 */
export function validatePortfolio(raw) {
  const errors = {};

  // ── Required fields ──────────────────────────────────────────────────────
  const name = clamp(raw.name, LIMITS.name);
  if (!name) errors.name = 'Name is required.';

  const title = clamp(raw.title, LIMITS.title);
  if (!title) errors.title = 'Title/tagline is required.';

  const bio = clamp(raw.bio, LIMITS.bio);
  if (!bio) errors.bio = 'Bio is required.';

  const theme = raw.theme === 'bold' ? 'bold' : 'minimal';

  // ── Skills ───────────────────────────────────────────────────────────────
  let skills = [];
  if (Array.isArray(raw.skills)) {
    skills = raw.skills
      .slice(0, LIMITS.skillCount)
      .map((s) => clamp(s, LIMITS.skillItem))
      .filter(Boolean);
  }

  // ── Projects ─────────────────────────────────────────────────────────────
  let projects = [];
  if (Array.isArray(raw.projects)) {
    projects = raw.projects
      .slice(0, LIMITS.projectCount)
      .map((p) => ({
        title: clamp(p?.title, LIMITS.projectTitle),
        description: clamp(p?.description, LIMITS.projectDescription),
        link: sanitizeUrl(p?.link),
      }))
      .filter((p) => p.title); // require at least a title
  }

  // ── Social links ─────────────────────────────────────────────────────────
  const links = {
    github: sanitizeUrl(raw.links?.github),
    twitter: sanitizeUrl(raw.links?.twitter),
    linkedin: sanitizeUrl(raw.links?.linkedin),
    website: sanitizeUrl(raw.links?.website),
    email: sanitizeEmail(raw.links?.email),
  };

  if (Object.keys(errors).length > 0) {
    return { data: null, errors };
  }

  return {
    data: { name, title, bio, theme, skills, projects, links },
    errors: null,
  };
}
