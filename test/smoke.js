/**
 * Live smoke test — hits every module against the real backend and stores a
 * sample of each successful payload under test/out/ for documentation.
 *
 * Run:  node test/smoke.js
 *
 * Exit code is 0 when all *core* checks pass. Downloader checks are best-effort
 * because the upstream (api.kyzzz.xyz) aggressively rate-limits.
 */

import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import alya, { ApiError } from '../src/index.js';

const OUT = join(dirname(fileURLToPath(import.meta.url)), 'out');
await mkdir(OUT, { recursive: true });

const results = [];
let hardFail = 0;
let softFail = 0;

async function check(name, fn, { soft = false, save = name } = {}) {
  const started = Date.now();
  try {
    const value = await fn();
    const ms = Date.now() - started;
    results.push({ name, ok: true, ms, soft });
    const body = JSON.stringify(value, null, 2);
    if (save && body) {
      await writeFile(join(OUT, `${save}.json`), body.slice(0, 200_000));
    }
    const summary = summarize(value);
    console.log(`  PASS  ${name} (${ms}ms) ${summary}`);
    return value;
  } catch (err) {
    const ms = Date.now() - started;
    const reachable = err instanceof ApiError && (err.status === undefined || err.body);
    const ok = soft && reachable; // logical error from upstream still proves reachability
    results.push({ name, ok, ms, soft, error: err.message, reachable });
    if (ok) {
      console.log(`  WARN  ${name} (${ms}ms) reachable but: ${err.message}`);
    } else {
      console.log(`  FAIL  ${name} (${ms}ms) ${err.message}`);
      if (soft) softFail += 1;
      else hardFail += 1;
    }
    return null;
  }
}

function summarize(v) {
  if (v == null) return '';
  if (Array.isArray(v)) return `[${v.length} items]`;
  if (typeof v === 'object') {
    const keys = Object.keys(v);
    return `{${keys.slice(0, 5).join(',')}${keys.length > 5 ? ',…' : ''}}`;
  }
  return String(v).slice(0, 60);
}

console.log('\n== auth / infra ==');
await check('auth.guard', () => alya.auth.guard(), { save: 'auth_guard' });
await check('auth.ip', () => alya.auth.ip(), { save: 'ip' });
await check('donation.feed', () => alya.donation.feed(), { save: 'donation_feed' });

console.log('\n== anime ==');
const home = await check('anime.home', () => alya.anime.home(), { save: 'anime_home' });
await check('anime.search', () => alya.anime.search('naruto', 1), { save: 'anime_search' });
await check('anime.detail', () => alya.anime.detail('338'), { save: 'anime_detail' });
await check('anime.episodes', () => alya.anime.episodes('338'), { save: 'anime_episodes' });
await check('anime.stream', () => alya.anime.stream('338'), { save: 'anime_stream' });
await check('anime.donghua', () => alya.anime.donghua(1), { save: 'anime_donghua' });
await check('anime.schedule', () => alya.anime.schedule(), { save: 'anime_schedule' });
if (!home) console.log('  (anime.home failed — id 338 used as a stable fixture)');

console.log('\n== dracin ==');
await check('dracin.home', () => alya.dracin.home(), { save: 'dracin_home' });
await check('dracin.search', () => alya.dracin.search('cinta', 1), { save: 'dracin_search' });
await check('dracin.detail', () => alya.dracin.detail('41000119953'), { save: 'dracin_detail' });
await check('dracin.stream', () => alya.dracin.stream('41000119953', 1), { save: 'dracin_stream' });

console.log('\n== komik ==');
await check('komik.home', () => alya.komik.home(), { save: 'komik_home' });
const webtoonUrl = 'https://m.webtoons.com/id/fantasy/survivalism/list?title_no=11721';
await check('komik.detail', () => alya.komik.detail(webtoonUrl), { save: 'komik_detail' });
await check(
  'komik.chapter',
  () =>
    alya.komik.chapter(
      'https://m.webtoons.com/id/fantasy/survivalism/episode-1/viewer?title_no=11721&episode_no=1',
    ),
  { save: 'komik_chapter' },
);

console.log('\n== music ==');
await check('music.search', () => alya.music.search('believer', 'songs'), { save: 'music_search' });
await check('music.explore', () => alya.music.explore(), { save: 'music_explore' });
await check('music.charts', () => alya.music.charts('ID'), { save: 'music_charts' });
await check('music.lyrics', () => alya.music.lyrics({ q: 'believer imagine dragons' }), {
  save: 'music_lyrics',
});
await check(
  'music.stream(range)',
  async () => {
    const r = await alya.music.stream('yt_1fjOsZjqQA0', { start: 0, end: 1023 });
    return { status: r.status, contentType: r.contentType, bytes: r.bytes.length };
  },
  { save: 'music_stream_meta' },
);

console.log('\n== downloader / tools (soft, upstream rate-limits) ==');
await check(
  'downloader.amfind',
  () => alya.downloader.amfind('https://www.tiktok.com/@tiktok/video/7106594312292453675'),
  { soft: true, save: 'amfind' },
);
await check(
  'downloader.aio',
  () => alya.downloader.aio('https://www.tiktok.com/@tiktok/video/7106594312292453675'),
  { soft: true, save: 'aio' },
);

console.log('\n== summary ==');
const passed = results.filter((r) => r.ok).length;
console.log(`  ${passed}/${results.length} checks passed`);
if (softFail) console.log(`  soft failures: ${softFail} (upstream rate limits, non-fatal)`);
console.log(`  samples written to ${OUT}`);
console.log(hardFail ? `\n  RESULT: FAIL (${hardFail} hard failures)` : '\n  RESULT: OK');
process.exit(hardFail ? 1 : 0);
