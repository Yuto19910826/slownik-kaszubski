import type { NextConfig } from "next";

// Served from GitHub Pages at https://<user>.github.io/slownik-kaszubski/,
// so the app lives under this base path. Change REPO if the repository is
// renamed (or set to "" when hosting at a domain root).
const REPO = "slownik-kaszubski";

const nextConfig: NextConfig = {
  // The whole app is static (client-side search, localStorage favourites, word
  // pages rendered on the client from bundled data). Export to plain HTML/CSS/JS
  // so it can be hosted on any static host with no server.
  output: "export",
  trailingSlash: true,
  basePath: `/${REPO}`,
  images: { unoptimized: true },
};

export default nextConfig;
