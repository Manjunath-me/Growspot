/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: every route is pre-rendered to a plain HTML file in `out/`,
  // deployable to Hostinger shared hosting via file manager/FTP with no Node runtime.
  output: 'export',
  images: {
    // Required for `output: 'export'` — no on-demand image optimization server.
    unoptimized: true,
  },
  // Emits `about/index.html` rather than `about.html`, so Apache/LiteSpeed on
  // shared hosting serves clean URLs without any rewrite rules.
  trailingSlash: true,
  reactStrictMode: true,
  eslint: {
    dirs: ['app', 'components', 'content', 'lib'],
  },
};

module.exports = nextConfig;
