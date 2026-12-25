import type { MetadataRoute } from 'next';
import { TOTAL_POKEMON } from '@/lib/constants/generations';
import { SITE_URL } from '@/lib/constants/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const cards = Array.from({ length: TOTAL_POKEMON }, (_, index) => `/pokemon/${index + 1}`);
  return ['', '/pokemon', '/wall', '/quiz', ...cards].map((path) => ({ url: `${SITE_URL}${path}` }));
}
