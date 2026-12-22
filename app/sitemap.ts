import type { MetadataRoute } from "next";
import { BUILT_ROUTES } from "@/lib/routes";
import { projects } from "@/lib/portfolio-content";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

/** Built from lib/routes.ts and the project list, so new pages appear automatically. */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const pages = BUILT_ROUTES.map((route) => ({
    url: absoluteUrl(route),
    lastModified,
    changeFrequency: "monthly" as const,
    priority: route === "/" ? 1 : 0.8,
  }));

  const caseStudies = projects.map((project) => ({
    url: absoluteUrl(`/project/${project.slug}`),
    lastModified,
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));

  return [...pages, ...caseStudies];
}
