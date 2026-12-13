import { getCollection } from 'astro:content';
import inv from '../data/investigations.json';
const esc = (s) => String(s).replace(/[<>&'"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' }[c]));
export async function GET(ctx) {
  const site = new URL(import.meta.env.BASE_URL, ctx.site).href.replace(/\/?$/, '/');
  const notes = (await getCollection('notes', ({ data }) => !data.draft)).map((n) => ({ title: n.data.title, link: `${site}notes/${n.id}/`, date: n.data.date, desc: n.data.dek }));
  const deep = inv.filter((i) => i.slug).map((i) => ({ title: i.title, link: `${site}investigations/${i.slug}/`, date: new Date(i.started + 'T00:00:00Z'), desc: i.dek }));
  const items = [...notes, ...deep].sort((a, b) => b.date - a.date);
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Pool of Curiosity</title><link>${site}</link><description>Questions I fall into, and what I find at the bottom.</description>${items.map((i) => `<item><title>${esc(i.title)}</title><link>${i.link}</link><guid>${i.link}</guid><pubDate>${i.date.toUTCString()}</pubDate><description>${esc(i.desc)}</description></item>`).join('')}</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
