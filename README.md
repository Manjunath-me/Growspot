# GrowSpot — website

Static-exported Next.js 14 marketing site for GrowSpot, a digital growth company in Bangalore.

Every route is pre-rendered to a plain HTML file. There is no Node runtime at request
time, no route handler and no server action, so the built output drops straight onto
Hostinger shared hosting via file manager or FTP.

---

## Requirements

Node 20+. This machine has it under nvm rather than on the default `PATH`:

```bash
export PATH="$HOME/.nvm/versions/node/v20.20.2/bin:$PATH"
```

## Getting started

```bash
npm install
npm run dev
```

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Dev server on :3000 |
| `npm run build` | Static export into `out/` |
| `npm run start` | Serves the built `out/` locally |
| `npm run typecheck` | `tsc --noEmit`, strict |
| `npm run lint` | ESLint (includes a guard against inline hex colours) |
| `npm run format` | Prettier |
| `npm run icons` | Regenerates favicon, app icons and manifest icons from the vector mark |
| `npm run og` | Regenerates the 1200×630 OG image (downloads brand fonts first) |
| `npm run lockups` | Regenerates the raster horizontal lockups |
| `npm run verify:framing` | **Proves the 3D object is never cropped — see below** |

## Environment

Copy `.env.example` to `.env.local`.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin. Drives `metadataBase`, canonical tags, `sitemap.xml`, `robots.txt` and JSON-LD. Optional on Vercel — see below. |
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Contact-form access key. See below. |

`NEXT_PUBLIC_SITE_URL` is normalised by `lib/site-url.ts`, so a missing protocol,
trailing slash or stray whitespace are all accepted and none of them break the build.
If it is unset, the resolver falls back to Vercel's own
`NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL`, then `NEXT_PUBLIC_VERCEL_URL`, then
`http://localhost:3000` — so a Vercel deploy produces correct canonicals with nothing
configured. Set it explicitly to pin a domain, and always when deploying to Hostinger.

`NEXT_PUBLIC_*` values are inlined at build time, so **changing either one requires a
rebuild** — editing the uploaded files will not do it.

### Contact form

The form has two paths, chosen by whether the key is set:

- **Key set** — submits over `fetch()` to web3forms.com and shows an in-page success
  state. This is the only outbound third-party request the site makes, and it happens
  only on submit.
- **Key empty** — falls back to a prefilled `mailto:` to `growspot.digital@gmail.com`.
  No third party is involved, but there is no in-page confirmation.

Get a free key at [web3forms.com](https://web3forms.com) using `growspot.digital@gmail.com`
— the key is emailed to whichever address owns it. It is public by design: it only routes
submissions to that inbox and is not a secret.

Until a key is added the form still works, via the fallback.

---

## Deploying

### Hostinger (production target)

```bash
export NEXT_PUBLIC_SITE_URL=https://your-domain.com
npm run build
```

Upload **the contents of `out/`** (not the folder itself) into `public_html`, including
the hidden `.htaccess` — enable "show hidden files" in the Hostinger file manager, or it
will be silently skipped and 404s will fall through to Hostinger's default page.

`.htaccess` sets the 404 document, cache headers and compression. The HTTPS redirect
inside it is commented out; uncomment it only after the SSL certificate is issued.

### Vercel / GitHub Pages (testing before a domain exists)

Both serve the same static export. On Vercel, import the repo and deploy — no
environment variables are required, because the deployment domain is detected
automatically. For GitHub Pages under a repo subpath you will also need `basePath` and
`assetPrefix` in `next.config.js`; on Vercel or a root domain you do not.

---

## Architecture

```
app/               15 routes, one file each; sitemap.ts, robots.ts, manifest.ts
components/
  3d/              markGeometry.ts  logo path data -> instanced 3D geometry
                   SpotNode.tsx     the scene: idle spin, cursor tilt, scrub morph
                   SpotNodeCanvas   capability gating, WebGL fallback, measurement
                   SpotNodeStatic   SVG variants: mark / nodes / disconnected
  glass/ layout/ sections/ ui/
content/           ALL site copy, typed. Single source of truth.
lib/               seo, schema (JSON-LD), brand colours, hooks
scripts/           icon, OG and framing-verification generators
```

Copy lives in `content/`, never inline in components. Colour lives in
`tailwind.config.ts`, never as an inline hex — ESLint warns on violations. The 3D layer
and the OG generator are exempt, since three.js and sharp cannot read Tailwind tokens.

### Brand assets

The mark's geometry is **measured, not traced**. `scripts/extract-mark-geometry.mjs`
reads the brand master (`LOGO Frame.png`, 4908px) and reports the exact stroke width,
arm extents and corner radii in pixels; those numbers are what
`public/brand/icon-mark.svg` and `components/3d/markGeometry.ts` contain. Re-run it if
the master is ever re-exported:

```bash
node scripts/extract-mark-geometry.mjs /path/to/master.png
```

The mark is two interlocking brackets, stroke 280 in a 2999×3019 field, **square stroke
ends with rounded joins**. Colours sampled from the master are `#0A1C3D` and `#0B8F5A` —
exactly the brand tokens.

Header and Footer render the lockup via `components/ui/Logo.tsx`: inline SVG mark plus
the wordmark set live in **Poppins Bold**, which is the logo's actual typeface (headings
use Space Grotesk — logo and headings deliberately don't share a face). That keeps the
lockup crisp at any size and lets it switch between the light and reversed treatments
without shipping two bitmaps. The raster lockups in `public/brand/` exist only for
consumers that need a bitmap: the `Organization` JSON-LD `logo` field and social uploads.

### The signature object

The hero object is not an illustration of the logo — it *is* the logo. `markGeometry.ts`
takes the two bracket polylines straight out of `public/brand/icon-mark.svg` and lays a
dense chain of small faceted boxes along each centreline. At rest the boxes overlap into
one solid square-section extrusion; on scroll they redistribute into the six-node Growth
Leak Map. One geometry, one scrubbed timeline, no swap and no keyframe jump.

### Why the object can never be cropped

Camera fitting uses the object's **bounding sphere**, not a bounding box. A sphere is
rotation-invariant, so once it fits the frustum, no amount of idle spin or cursor tilt at
any morph progress can push geometry outside the frame.

`npm run verify:framing` proves it rather than asserting it: it projects every box corner
into normalised device coordinates across 7 viewports × 41 morph steps × 9 tilt
combinations × 8 spin angles, and fails if any `|ndc|` exceeds 1. Worst case today is
**0.93 at 768px** — about 6.5% of the frame still clear. Re-run it after touching the
geometry, the layout breakpoints or the camera margin.

### Accessibility notes

Brand emerald `#0B8F5A` only reaches **4.08:1** on navy and **4.04:1** on paper, which
fails WCAG AA for normal-size text on both. So emerald text uses contrast-corrected steps
— `emerald-400` on navy (6.32:1), `emerald-600` on paper and under paper-coloured CTA
text (5.01:1), `emerald-700` on CTA hover (6.53:1). Brand emerald itself is kept for
fills, rules, icons and focus rings, where the 3:1 non-text threshold applies and is met.

`prefers-reduced-motion` disables the smooth-scroll layer, the cursor tilt, magnetic
buttons, card parallax and the scrub, and snaps the object straight to its formed
six-node state. The pinned Method switcher renders as a plain stacked list.

---

## Known gaps

- **Social links** in the footer are `#` placeholders — real LinkedIn and Instagram
  handles were never supplied. Search `SOCIAL_LINKS` in `content/site.ts`.
- **Privacy policy and terms are an unreviewed starting draft.** Both say so on the page.
  Replace before collecting real customer data.
- **No testimonials, client logos, case studies or numeric results** appear anywhere, by
  design — none exist yet and none may be invented. The Growth Leak Audit, the SPOT
  Method and the differentiation comparison carry credibility instead.
- **No founder names, headshots or bios** — none were supplied.
