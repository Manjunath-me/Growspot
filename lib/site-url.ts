/**
 * Resolves the site's canonical origin.
 *
 * This is deliberately forgiving. `metadataBase: new URL(...)` throws on a
 * malformed value, and because that happens while Next is collecting page data,
 * the build fails with a generic "Failed to collect page data for /<route>"
 * that hides the real `TypeError: Invalid URL`. A marketing site should not
 * hard-fail its build because someone pasted a hostname without `https://`.
 *
 * Resolution order:
 *   1. NEXT_PUBLIC_SITE_URL                          explicit, always wins
 *   2. NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL     stable production domain
 *   3. NEXT_PUBLIC_VERCEL_URL                        per-deployment URL
 *   4. http://localhost:3000                         local development
 *
 * Vercel injects 2 and 3 automatically for Next.js projects, so a Vercel
 * deployment produces correct canonical URLs even with nothing configured.
 * Both arrive as bare hostnames, which is exactly the shape that used to break
 * the build — hence the normalisation below.
 *
 * All values are inlined at build time (`output: 'export'`), so changing the
 * domain always requires a rebuild.
 */

const FALLBACK = 'http://localhost:3000';

function normalize(raw: string | undefined): string | null {
  if (!raw) return null;

  let value = raw.trim();
  if (!value) return null;

  // Bare hostnames ("growspot.vercel.app") are the common paste. Assume https,
  // except for localhost which is served over http in development.
  if (!/^https?:\/\//i.test(value)) {
    value = `${value.startsWith('localhost') ? 'http' : 'https'}://${value}`;
  }

  try {
    const url = new URL(value);
    // Origin only — strips any path, query, hash and the trailing slash, so
    // canonical URLs are never doubled up.
    return url.origin;
  } catch {
    return null;
  }
}

function resolve(): string {
  const candidates = [
    process.env.NEXT_PUBLIC_SITE_URL,
    process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL,
    process.env.NEXT_PUBLIC_VERCEL_URL,
  ];

  for (const candidate of candidates) {
    const normalized = normalize(candidate);
    if (normalized) return normalized;
  }

  if (process.env.NEXT_PUBLIC_SITE_URL) {
    // Set but unusable — surface it rather than silently shipping localhost
    // canonicals to production.
    console.warn(
      `[seo] NEXT_PUBLIC_SITE_URL="${process.env.NEXT_PUBLIC_SITE_URL}" is not a valid URL. ` +
        `Falling back to ${FALLBACK}.`,
    );
  }

  return FALLBACK;
}

export const siteUrl: string = resolve();
