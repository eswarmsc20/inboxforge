import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/dashboard", "/secret/"],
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
        allow: ["/", "/guides/", "/legal/", "/secret", "/webhook", "/tools", "/llms.txt"],
        disallow: ["/api/", "/dashboard", "/secret/"],
      },
    ],
    sitemap: "https://tempgo.app/sitemap.xml",
    host: "https://tempgo.app",
  };
}
