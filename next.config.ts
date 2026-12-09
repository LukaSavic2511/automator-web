import type { NextConfig } from "next";

// Sajt je statički i hostuje se na GitHub Pages (automator.rs):
// `next build` pravi gotove HTML fajlove u out/.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
