import { getBlogPosts } from "@/lib/blog";
import { allDocsPages } from "@/lib/docs";
import { INTERNS } from "@/lib/team";
import { MetadataRoute } from "next";

/**
 * Sitemap drives Google's crawl prioritization. Rules:
 *   - Only PUBLIC, indexable pages go here. Private pages (/account/billing) and
 *     transactional ones (/buy, /payment-status) are noindex'd via their own
 *     layout metadata and intentionally excluded.
 *   - Priority is relative — homepage 1.0, money pages 0.9, content 0.8,
 *     legal/policy 0.4. Auth pages excluded; they have no SEO value.
 *   - changeFrequency is a hint, not a guarantee. Daily for the homepage
 *     because prominent product copy can shift; monthly for stable content.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl =
    process.env.NEXT_PUBLIC_APP_URL || "https://buckets.serverlesscreed.com";
  const now = new Date();

  const posts = await getBlogPosts();
  const blogEntries: MetadataRoute.Sitemap = posts.map((p) => ({
    url: `${baseUrl}/blog/${p.slug}`,
    lastModified: p.publishedAt ? new Date(p.publishedAt) : now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [
    // Money pages (highest priority)
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/downloads`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/pricing`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/suite`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },

    // SEO landing pages — buyer-intent keywords
    {
      url: `${baseUrl}/aws-s3-client`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/aws-s3-gui`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/s3-compatible`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },

    // Documentation (generated from the desktop app's in-app docs)
    {
      url: `${baseUrl}/docs`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...allDocsPages().map((page) => ({
      url: `${baseUrl}/docs/${page.id}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),

    // Blog
    {
      url: `${baseUrl}/blog`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...blogEntries,

    // Team
    {
      url: `${baseUrl}/team`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    ...INTERNS.map((intern) => ({
      url: `${baseUrl}/team/${intern.slug}`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.4,
    })),

    // Public security and Marketplace disclosures
    {
      url: `${baseUrl}/trust`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/trust/it-review`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/marketplace-eula`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.3,
    },

    // Legal / policy
    {
      url: `${baseUrl}/terms`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/refund-policy`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/eula`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
