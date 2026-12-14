/**
 * alyaoffcid-scraper — unofficial ESM client for Alya Community.
 *
 *   import { createAlya } from 'alyaoffcid-scraper';
 *   const alya = createAlya();
 *   const { data } = alya.anime.home();
 *
 * Or use the pre-built default instance:
 *
 *   import alya from 'alyaoffcid-scraper';
 *   console.log(await alya.anime.home());
 */

import { createClient, ApiError } from './client.js';
import { BASE_URL, ENDPOINTS, UPSTREAM, MUSIC_FILTERS } from './config.js';
import { createAnimeModule } from './modules/anime.js';
import { createDracinModule } from './modules/dracin.js';
import { createKomikModule } from './modules/komik.js';
import { createMusicModule } from './modules/music.js';
import { createDownloaderModule } from './modules/downloader.js';
import { createAuthModule } from './modules/auth.js';
import { createDonationModule } from './modules/donation.js';
import { createMediaModule } from './modules/media.js';
import * as realtime from './modules/realtime.js';
import * as apk from './apk-info.js';

/**
 * Build a fully-wired client.
 * @param {object} [opts] forwarded to createClient (baseUrl, timeout, fetchImpl, headers)
 */
export function createAlya(opts = {}) {
  const client = createClient(opts);
  return {
    client,
    config: { baseUrl: client.baseUrl, endpoints: ENDPOINTS, upstream: UPSTREAM, musicFilters: MUSIC_FILTERS },
    anime: createAnimeModule(client),
    dracin: createDracinModule(client),
    komik: createKomikModule(client),
    music: createMusicModule(client),
    downloader: createDownloaderModule(client),
    auth: createAuthModule(client),
    donation: createDonationModule(client),
    media: createMediaModule(client),
    realtime,
    apk,
  };
}

const alya = createAlya();

export default alya;
export {
  createClient,
  ApiError,
  BASE_URL,
  ENDPOINTS,
  UPSTREAM,
  MUSIC_FILTERS,
  realtime,
  apk,
};
export { createAnimeModule } from './modules/anime.js';
export { createDracinModule } from './modules/dracin.js';
export { createKomikModule } from './modules/komik.js';
export { createMusicModule } from './modules/music.js';
export { createDownloaderModule } from './modules/downloader.js';
export { createAuthModule } from './modules/auth.js';
export { createDonationModule } from './modules/donation.js';
export { createMediaModule } from './modules/media.js';
