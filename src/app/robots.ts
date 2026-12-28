import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/dashboard"],
      },
      {
        userAgent: [
          "Googlebot",
          "Bingbot",
          "GPTBot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "PerplexityBot",
          "ClaudeBot",
        ],
        allow: ["/", "/guides/", "/legal/", "/llms.txt"],
        disallow: ["/api/", "/dashboard"],
      },
    ],
    sitemap: "https://tempgo.app/sitemap.xml",
    host: "https://tempgo.app",
  };
}
