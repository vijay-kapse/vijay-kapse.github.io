import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
export async function GET(context) {
  const posts = await getCollection('writing');
  return rss({
    title: 'Vijay Kapse', description: 'Write-ups of projects and open source fixes', site: context.site,
    items: posts.map((p) => ({ title: p.data.title, description: p.data.summary, pubDate: p.data.date, link: `/writing/${p.id}/` })),
  });
}
