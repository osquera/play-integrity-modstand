import { getCollection } from 'astro:content';
import { keyForSlug, routes, type Lang, type RouteKey } from './ui';

/** Static paths for all non-home content pages in a language. Fails the build on unknown keys. */
export async function pagePaths(lang: Lang) {
  const entries = (await getCollection('pages')).filter((e) => e.id.startsWith(`${lang}/`));
  return entries
    .filter((e) => e.data.key !== 'home')
    .map((entry) => {
      const key = entry.data.key as RouteKey;
      if (!(key in routes)) throw new Error(`Unknown page key "${entry.data.key}" in ${entry.id}`);
      const slug = routes[key][lang];
      if (keyForSlug(slug, lang) !== key) throw new Error(`Slug mismatch for ${entry.id}`);
      return { params: { slug }, props: { entry } };
    });
}
