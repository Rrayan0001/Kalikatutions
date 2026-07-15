import { MetadataRoute } from 'next';
import { courses } from './content';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Fallback domain URL for crawl indexers
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://kalikatuitions.com';

  const staticUrls = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 1.0,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/events`,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 0.7,
    },
  ];

  const courseUrls = courses.map((course) => ({
    url: `${baseUrl}/services/${course.id}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  return [...staticUrls, ...courseUrls];
}
