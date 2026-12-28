import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "TempGo — Instant Disposable & Private Email",
    short_name: "TempGo",
    description:
      "Free instant @tempgo.app temporary email, automatic OTP extractor, REST API & AI Agent MCP Server.",
    start_url: "/",
    display: "standalone",
    background_color: "#111827",
    theme_color: "#111827",
    icons: [
      {
        src: "/icon.png",
        sizes: "128x128",
        type: "image/png",
      },
      {
        src: "/logo.png",
        sizes: "926x671",
        type: "image/png",
      },
    ],
  };
}
