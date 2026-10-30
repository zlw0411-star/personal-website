import type { MetadataRoute } from "next";
import { PORTFOLIO_PROJECTS } from "@/lib/portfolio-data";
import { listPublicEntryLocations } from "@/lib/server/content";
import { PUBLIC_SITE_URL } from "@/lib/site-metadata";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries = await listPublicEntryLocations();
  return [
    ...["/", "/projects", "/about", ...PORTFOLIO_PROJECTS.map(project => `/projects/${project.slug}`)]
      .map(path => ({ url: new URL(path, PUBLIC_SITE_URL).href })),
    ...entries.map(entry => ({
      url: new URL(`/entries/${encodeURIComponent(entry.id)}`, PUBLIC_SITE_URL).href,
      lastModified: entry.updatedAt,
    })),
  ];
}
