import records from './nearby.json';

export const attractions = records;

export function nearbyUrl({ slug }: { slug: string }) {
  return `/nearby/${slug}/`;
}
