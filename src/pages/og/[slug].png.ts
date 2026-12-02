import type { APIRoute, GetStaticPaths } from 'astro';
import { formatDate, getWriting } from '../../lib/content';
import { renderSocialCard } from '../../lib/social-card';
import { profile } from '../../data/profile';

// One social card per published article: /og/<article-slug>.png
export const getStaticPaths = (async () =>
  (await getWriting()).map((entry) => ({
    params: { slug: entry.id },
    props: { entry },
  }))) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props, site }) => {
  const { entry } = props;
  const png = await renderSocialCard({
    title: entry.data.title,
    category: entry.data.category,
    author: profile.name,
    date: formatDate(entry.data.publishedDate),
    domain: site?.host ?? 'femrebora.com',
  });
  return new Response(new Uint8Array(png), {
    headers: { 'Content-Type': 'image/png' },
  });
};
