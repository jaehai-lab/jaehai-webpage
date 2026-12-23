import type { MetadataRoute } from 'next';
import { getPublishedPosts } from '@/lib/notion';
import env from '@/config/env.json';

// 블로그 목록과 같이 요청 시점의 공개 글을 담는다
export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { posts } = await getPublishedPosts({ pageSize: 100 });

  return [
    ...['/', '/blog', '/resume', '/contact'].map((path) => ({ url: `${env.site_url}${path}` })),
    ...posts.map((post) => ({
      url: `${env.site_url}/blog/${encodeURIComponent(post.slug!)}`,
      lastModified: post.modifiedAt,
    })),
  ];
}
