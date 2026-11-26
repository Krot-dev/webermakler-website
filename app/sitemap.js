import { site } from '@/lib/site';
import { posts } from '@/lib/content';

export default function sitemap() {
  const pages = ['', '/versicherungen', '/finanzierung', '/schaden-melden', '/ueber-mich', '/ratgeber', '/kontakt', '/impressum'];
  const articles = posts.filter((p) => p.hasPage).map((p) => `/ratgeber/${p.slug}`);
  return [...pages, ...articles].map((path) => ({
    url: `${site.url}${path}`,
    lastModified: new Date(),
    changeFrequency: path === '' ? 'monthly' : 'yearly',
    priority: path === '' ? 1 : 0.7,
  }));
}
