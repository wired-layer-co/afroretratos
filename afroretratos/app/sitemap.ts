import type { MetadataRoute } from "next";
import { listEvents } from "@/lib/content/events";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://afroretratos.wired.rs";
  return ["/", "/eventos/", ...listEvents().map(({ slug }) => `/eventos/${slug}/`)].map((path) => ({
    url: `${base}${path}`,
  }));
}
