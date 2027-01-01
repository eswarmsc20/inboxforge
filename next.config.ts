import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/pricing", destination: "/#pricing", permanent: true },
      { source: "/features", destination: "/#features", permanent: true },
      { source: "/privacy", destination: "/legal/privacy", permanent: true },
      { source: "/terms", destination: "/legal/terms", permanent: true },
      { source: "/security", destination: "/legal/privacy", permanent: true },
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/contact", destination: "/about", permanent: true },
      { source: "/support", destination: "/about", permanent: true },
      { source: "/compare", destination: "/alternatives", permanent: true },
      { source: "/docs", destination: "/api", permanent: true },
      { source: "/documentation", destination: "/api", permanent: true },
      { source: "/developers", destination: "/api", permanent: true },
      { source: "/signin", destination: "/login", permanent: true },
      { source: "/signup", destination: "/login", permanent: true },
      { source: "/register", destination: "/login", permanent: true },
      { source: "/free-trial", destination: "/dashboard", permanent: true },
      { source: "/resources", destination: "/guides", permanent: true },
      { source: "/help", destination: "/guides", permanent: true },
    ];
  },
};

export default nextConfig;
