import { MetadataRoute } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://marudhartoursindia.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastmod = new Date();

  // Core static routes
  const routes = [
    "",
    "/about",
    "/contact",
    "/custom-package",
    "/packages",
    "/destinations",
    "/golden-triangle",
    "/taj-varanasi",
    "/taj-khajuraho-varanasi",
    "/same-tour",
    "/travel-guide",
    "/blog",
    "/gallery",
  ].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: lastmod,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  return routes;
}
