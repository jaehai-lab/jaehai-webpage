import type { MetadataRoute } from 'next';
import env from '@/config/env.json';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${env.site_url}/sitemap.xml`,
  };
}
