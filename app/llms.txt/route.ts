import { brand, faq } from "@/lib/home-content";
import { serviceCatalog } from "@/lib/services-content";
import { projects } from "@/lib/portfolio-content";
import { DEFAULT_DESCRIPTION, absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

/**
 * /llms.txt — a plain-Markdown summary of the site for LLMs and AI answer
 * engines (see llmstxt.org). Built from the same content files as the pages,
 * so it never drifts from what the site says.
 */
function plain(html: string) {
  return html
    .replace(/<li[^>]*>/gi, "\n  - ")
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/[ \t]+/g, " ")
    .replace(/\n\s*\n+/g, "\n")
    .trim();
}

export function GET() {
  const body = `# ${brand.name}

> ${DEFAULT_DESCRIPTION}

${brand.name} is a digital marketing agency based in Rajkot, Gujarat, India, that helps businesses grow digitally, working with clients across Rajkot, Gujarat and beyond. A small, senior, fully in-house team runs website development, mobile app development, SEO and Meta Ads as one connected growth system, on clear package-based pricing.

- Website: ${absoluteUrl("/")}
- Email: ${brand.email}
- Phone: ${brand.phone}

## Services

${serviceCatalog
  .map((s) => `- [${s.name}](${absoluteUrl(`/services#${s.slug}`)}): ${s.summary}${s.detail ? ` ${s.detail}` : ""}`)
  .join("\n")}

## Pages

- [Home](${absoluteUrl("/")}): Overview of Creatolive's services, approach and selected work.
- [About](${absoluteUrl("/about")}): Who Creatolive is, how the team works and its process.
- [Services](${absoluteUrl("/services")}): Full service catalog and delivery process.
- [Portfolio](${absoluteUrl("/portfolio")}): Selected client projects.
- [Contact](${absoluteUrl("/contact")}): Enquiry form and contact details for a scoped proposal.

## Case studies

${projects
  .map((p) => `- [${p.title}](${absoluteUrl(`/project/${p.slug}`)}): ${p.summary} Services: ${p.services.join(", ")}.`)
  .join("\n")}

## FAQ

${faq.items.map((item) => `### ${item.question}\n\n${plain(item.html)}`).join("\n\n")}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
