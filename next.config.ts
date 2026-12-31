import type { NextConfig } from 'next';

const config: NextConfig = {
  // Freeze the same review mode for static pages and dynamic service requests.
  env: { PRIVATE_PREVIEW: process.env.PRIVATE_PREVIEW === "1" ? "1" : "0" },
  trailingSlash: true,
  poweredByHeader: false,
};

export default config;
