/**
 * Slugs that are reserved because they collide with actual app routes
 * or Next.js/Vercel internal paths. Checked in BOTH the API and the
 * client-side slug availability check — never rely on the client alone.
 */
export const RESERVED_SLUGS = new Set([
  'create',
  'edit',
  'api',
  '_next',
  'favicon.ico',
  'robots.txt',
  'sitemap.xml',
  'sitemap',
  'static',
  'public',
  'admin',
  'login',
  'signup',
  'dashboard',
  'assets',
  'images',
  'fonts',
  'icons',
  '404',
  '500',
  'error',
  'not-found',
  'undefined',
  'null',
]);

/**
 * Returns true if the given slug is reserved and must not be assigned.
 * @param {string} slug
 * @returns {boolean}
 */
export function isReservedSlug(slug) {
  return RESERVED_SLUGS.has(slug.toLowerCase());
}
