import type { APIRoute } from 'astro';
import { attractions, nearbyUrl } from '@/data/nearby';

export const prerender = true;

export const GET: APIRoute = ({ site }) => {
  const paths = ['/', '/nearby/', '/nearby/sendagi-nezu-hongo-walk/', '/nearby/sendagi-nezu-hongo-map/', ...attractions.map(nearbyUrl)];
  const entries = paths.map((path) => `  <url><loc>${new URL(path, site).href}</loc></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
