import { LEADERSHIP_THOUGHTS_DUMMY_DATA } from '@/lib/db/dummy';

export function slugifyTag(tag: string): string {
  return tag
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export type LeadershipTagInfo = {
  slug: string;
  label: string;
  count: number;
};

export function getAllLeadershipThoughtTags(): LeadershipTagInfo[] {
  const map = new Map<string, LeadershipTagInfo>();

  for (const article of LEADERSHIP_THOUGHTS_DUMMY_DATA) {
    for (const tag of article.tags) {
      const slug = slugifyTag(tag);
      if (!slug) continue;
      const existing = map.get(slug);
      if (existing) {
        existing.count += 1;
      } else {
        map.set(slug, { slug, label: tag, count: 1 });
      }
    }
  }

  return Array.from(map.values());
}

export function getLeadershipThoughtsByTagSlug(tagSlug: string) {
  const normalized = slugifyTag(tagSlug);
  const matching = LEADERSHIP_THOUGHTS_DUMMY_DATA.filter((article) =>
    article.tags.some((t) => slugifyTag(t) === normalized)
  );
  const label =
    matching[0]?.tags.find((t) => slugifyTag(t) === normalized) ??
    tagSlug.replace(/-/g, ' ').toUpperCase();

  return { label, articles: matching };
}
