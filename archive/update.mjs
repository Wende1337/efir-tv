// Collects what the stations published on their official YouTube channels in the last 14 days.
// Uses YouTube's public feeds, which list the newest 15 entries each, so the list grows run by run.
// Usage: node archive/update.mjs <old archive.json> <new archive.json>
import {readFileSync, writeFileSync} from 'node:fs';
const [,, oldFile, newFile] = process.argv, DAYS = 14, BASE = process.env.YT_BASE || 'https://www.youtube.com';
const sources = JSON.parse(readFileSync(new URL('./sources.json', import.meta.url)));
let old = {channels: {}};
try { old = JSON.parse(readFileSync(oldFile)); } catch {}
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function get(url) {
  let last;
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch(url, {headers: {'accept-language': 'ru,en;q=0.8'}, signal: AbortSignal.timeout(20000)});
      if (r.ok) return await r.text();
      last = new Error('HTTP ' + r.status);
      if (r.status === 404) break;
    } catch (e) { last = e; }
    await sleep(1500 * (i + 1));
  }
  throw last;
}
const un = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&amp;/g, '&');
const pick = (s, re) => (re.exec(s) || [])[1];
async function idOf(src, known) {
  if (/^UC[\w-]{22}$/.test(src)) return src;
  if (known && known.src === src && known.id && known.last) return known.id;
  const page = await get(`${BASE}/${src}`), id = pick(page, /"externalId":"(UC[\w-]{22})/) || pick(page, /<link rel="canonical" href="[^"]*\/channel\/(UC[\w-]{22})/);
  if (!id) throw new Error('channel id not found');
  return id;
}
const parse = xml => xml.split('<entry>').slice(1).map(e => ({
  v: pick(e, /<yt:videoId>([\w-]{11})</), t: un(pick(e, /<title>([^<]*)</) || ''), d: pick(e, /<published>([^<]+)</),
  short: /href="[^"]*\/shorts\//.test(e)})).filter(x => x.v && x.t && x.d && !x.short);
const now = Date.now(), out = {updated: new Date(now).toISOString(), days: DAYS, channels: {}};
let good = 0;
for (const [name, src] of Object.entries(sources)) {
  const was = old.channels?.[name], items = new Map((was?.items || []).map(x => [x[0], x])), res = {src, id: was?.id};
  const all = [], add = l => { for (const x of l) { all.push(x); items.set(x.v, [x.v, x.t, x.d]); } };
  try {
    res.id = await idOf(src, was);
    // UULF = long videos, UULV = past live shows; the plain channel feed is the fallback
    let n = 0, err;
    for (const p of ['UULF', 'UULV']) {
      try { const l = parse(await get(`${BASE}/feeds/videos.xml?playlist_id=${p}${res.id.slice(2)}`)); add(l); n += l.length; } catch (e) { err = e; }
      await sleep(400);
    }
    const xml = await get(`${BASE}/feeds/videos.xml?channel_id=${res.id}`);
    res.title = un(pick(xml, /<title>([^<]*)</) || '');
    if (!n) { const l = parse(xml); add(l); n = l.length; }
    if (!n) throw err || new Error('no entries');
    res.last = all.map(x => x.d).sort().pop(); // newest upload, however old
    good++;
  } catch (e) { res.error = String(e.message || e); }
  res.items = [...items.values()].filter(x => { const a = now - Date.parse(x[2]); return a >= 0 && a < DAYS * 864e5; }).sort((a, b) => Date.parse(b[2]) - Date.parse(a[2]));
  out.channels[name] = res;
  console.log(name, res.items.length, res.error || 'ok');
}
if (!good) { console.error('Nothing could be read, keeping the old list'); process.exit(1); }
writeFileSync(newFile, JSON.stringify(out));
