// Builds esports.json (CS2 and Rainbow Six Siege matches) from the PandaScore API.
// Runs in GitHub Actions so the API token stays in a repository secret and never reaches the page.
// Usage: PANDASCORE_TOKEN=... node scripts/fetch-esports.mjs out/esports.json
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { pathToFileURL } from 'node:url';

const API = 'https://api.pandascore.co';
const GAMES = { cs2: 'csgo', r6: 'r6siege' }; // PandaScore still uses the csgo path for CS2
const DAYS_BACK = 7, DAYS_AHEAD = 14, PER_PAGE = 100, MAX_PAGES = 15;
const STATE = { not_started: 'pre', running: 'in', finished: 'post' };

const https = u => (/^https:\/\//.test(u || '') ? u : '');

// Turns one PandaScore match into the compact form the page reads, or null if it can't be shown yet.
export function compact(m, teams) {
  const s = STATE[m.status];
  const ops = (m.opponents || []).map(o => o.opponent).filter(o => o?.id);
  if (!s || ops.length !== 2) return null; // canceled, postponed, or teams not decided
  for (const t of ops) teams[t.id] = [t.name || '', t.acronym || '', https(t.image_url)];
  const score = id => (m.results || []).find(r => r.team_id === id)?.score ?? null;
  const streams = (m.streams_list || []).filter(x => https(x.raw_url))
    .sort((a, b) => (b.main - a.main) || (b.official - a.official) || ((b.language === 'en') - (a.language === 'en')))
    .slice(0, 3).map(x => [x.raw_url, x.language || '']);
  return {
    id: m.id, d: m.begin_at || m.scheduled_at, s, bo: m.number_of_games || 0,
    t: ops.map(t => t.id), r: s === 'pre' ? null : ops.map(t => score(t.id)), w: m.winner_id || null,
    maps: (m.games || []).filter(g => g.status === 'finished' && g.winner?.id).sort((a, b) => a.position - b.position).map(g => g.winner.id),
    lg: m.league?.name || '', sr: m.serie?.full_name || '', st: m.tournament?.name || '',
    tier: m.tournament?.tier || '', tv: streams, ...(m.forfeit ? { ff: 1 } : {}),
  };
}

async function fetchGame(path, token, now) {
  const day = d => new Date(now + d * 864e5).toISOString();
  const all = [];
  for (let page = 1; page <= MAX_PAGES; page++) {
    const q = new URLSearchParams({ 'range[scheduled_at]': `${day(-DAYS_BACK)},${day(DAYS_AHEAD)}`, sort: 'scheduled_at', per_page: PER_PAGE, page });
    const r = await fetch(`${API}/${path}/matches?${q}`, { headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' }, signal: AbortSignal.timeout(30000) });
    if (!r.ok) throw new Error(`${path}: HTTP ${r.status}`);
    const list = await r.json();
    all.push(...list);
    if (list.length < PER_PAGE) break;
  }
  return all;
}

export function build(raw, now) {
  const teams = {}, games = {};
  for (const [k, list] of Object.entries(raw)) {
    const byId = new Map(list.map(m => [m.id, m]));
    games[k] = [...byId.values()].map(m => compact(m, teams)).filter(m => m?.d);
  }
  return { v: 1, updated: new Date(now).toISOString(), teams, games };
}

// True while a match is live or starts within the hour, so it's worth refreshing again soon.
export const active = (data, now) => Object.values(data.games).flat()
  .some(m => m.s === 'in' || (m.s === 'pre' && Math.abs(new Date(m.d) - now) < 36e5));

async function main() {
  if (process.argv[2] === '--active') {
    process.exitCode = active(JSON.parse(await readFile(process.argv[3], 'utf8')), Date.now()) ? 0 : 1;
    return;
  }
  const out = process.argv[2] || 'out/esports.json', token = process.env.PANDASCORE_TOKEN;
  if (!token) { console.log('::notice::No PANDASCORE_TOKEN secret yet, so there is nothing to fetch.'); return; }
  const now = Date.now(), raw = {};
  try {
    for (const [k, path] of Object.entries(GAMES)) raw[k] = await fetchGame(path, token, now);
  } catch (e) {
    // Leave the last good file in place. The page shows how old it is.
    console.log(`::warning::PandaScore fetch failed (${e.message}). Keeping the previous data.`);
    return;
  }
  const data = build(raw, now);
  await mkdir(dirname(out), { recursive: true });
  await writeFile(out, JSON.stringify(data));
  console.log(Object.entries(data.games).map(([k, m]) => `${k}: ${m.length} matches (${m.filter(x => x.s === 'in').length} live, ${m.filter(x => x.s === 'post' && x.r?.some(v => v != null)).length} finished with scores)`).join('\n'));
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) await main();
