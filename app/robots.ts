import type { MetadataRoute } from "next";
import { site } from "@/lib/site-config";

const AI_CRAWLERS = [
  "Googlebot",
  "Googlebot-Image",
  "Google-Extended",
  "Bingbot",
  "Applebot",
  "Applebot-Extended",
  "DuckDuckBot",
  "DuckAssistBot",
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Meta-ExternalAgent",
  "Meta-ExternalFetcher",
  "FacebookBot",
  "facebookexternalhit",
  "WhatsApp",
  "LinkedInBot",
  "Twitterbot",
  "Amazonbot",
  "MistralAI-User",
  "cohere-ai",
  "YouBot",
  "CCBot",
  "Diffbot",
  "Bytespider",
];

// /*?_rsc= : Next.js page-data payloads fetched when links prefetch; not pages, they only used up crawl.
const PRIVATE_PATHS = ["/thank-you", "/api/", "/*?_rsc="];

export default function robots(): MetadataRoute.Robots {
  if (!site.indexable) {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: PRIVATE_PATHS,
      },
      ...AI_CRAWLERS.map((bot) => ({
        userAgent: bot,
        allow: "/",
        disallow: PRIVATE_PATHS,
      })),
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
