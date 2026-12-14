/**
 * Central configuration for the Alya Community API client.
 *
 * Everything here was reconstructed from live inspection of the Next.js
 * (Turbopack) bundle served at https://alyaoffcid.my.id and cross-checked
 * against the embedded constants of the ArchiveTune APK (see apk-info.js).
 *
 * No secret is hard-coded: the only "keys" below are public, client-side
 * identifiers that the web app ships to every browser anyway.
 */

export const BASE_URL =
  process.env.ALYA_BASE_URL?.replace(/\/+$/, '') || 'https://alyaoffcid.my.id';

/** Default timeout (ms) applied to every request unless overridden. */
export const DEFAULT_TIMEOUT = Number(process.env.ALYA_TIMEOUT || 30_000);

/**
 * A desktop-ish user agent. The upstream proxies behave the same regardless,
 * but sending a normal UA avoids occasional bot heuristics on the origins.
 */
export const DEFAULT_USER_AGENT =
  process.env.ALYA_UA ||
  'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Mobile Safari/537.36 AlyaScraper/1.0';

/** Logical groups of endpoints, mirrored from the web client's fetch calls. */
export const ENDPOINTS = Object.freeze({
  authGuard: '/api/auth/guard',
  challenge: '/api/challenge',
  ip: '/api/ip',
  push: '/api/push',

  anime: '/api/anime',
  animeImage: '/api/anime-image',
  animeJikan: '/api/anime',

  dracin: '/api/dracin',
  dracinImage: '/api/dracin/img',

  komik: '/api/komik',
  komikImage: '/api/komik/img',

  music: '/api/music',

  aio: '/api/aio',
  aioMedia: '/api/aio/media',
  aioDownload: '/api/download/aio',
  amfind: '/api/amfind',

  mediaDirect: '/api/media/direct',
  mediaUpload: '/api/media/upload',

  alyaAi: '/api/alya-ai',
  sasukeAi: '/api/sasuke-ai',

  donationFeed: '/api/donation/feed',
  donationWebhook: '/api/donation/webhook',

  founder: '/api/founder',

  // Built-in menu / shortcut to the generic downloader.
  downloadShortcut: '/dl',
});

/** Third-party origins the backend proxies to (documented for transparency). */
export const UPSTREAM = Object.freeze({
  animeSource: 'https://xyz-api.animein.net/',
  animeAsset: 'https://animein.net',
  dracinSource: 'Dramabox (dramaboxdb.com / dramaboxapp.com)',
  komikSource: 'WEBTOON (webtoons.com / webtoon-phinf.pstatic.net)',
  musicSource: 'YouTube Music InnerTube',
  downloader: 'https://api.kyzzz.xyz/api/download/aio',
  amfind: 'https://api.kyzzz.xyz/api/tools/amfind',
  aiFallback: 'https://alyaai-rose.vercel.app',
});

/** Music search "filter" values accepted by /api/music?action=search. */
export const MUSIC_FILTERS = Object.freeze(['songs', 'albums', 'artists', 'playlists']);
