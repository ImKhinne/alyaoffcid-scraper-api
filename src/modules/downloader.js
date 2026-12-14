import { ENDPOINTS } from '../config.js';

/**
 * Downloader / tools module.
 *
 * `/api/aio` and `/api/amfind` are server-side proxies around
 * `https://api.kyzzz.xyz` (the upstream requires an x-api-key that the Alya
 * backend injects for you). Because the upstream is aggressive about rate
 * limiting, calls may return `{ ok:false, error:"Too Many Requests" }`
 * (surfaced as an ApiError by the client).
 *
 * Supported AIO targets (observed): TikTok, Instagram, Facebook, X/Twitter,
 * Pinterest, Spotify and similar. YouTube is explicitly NOT supported.
 */
export function createDownloaderModule(client) {
  return {
    /**
     * Universal media downloader.
     * @param {string} url a share/page URL
     * @returns parsed AIO payload (shape depends on provider: `all[]`, `media`, `title`, ...)
     */
    aio: (url) => client.json(ENDPOINTS.aio, { query: { url } }),

    /** Same as {@link aio} but using the free-text `q` param (some providers). */
    aioQuery: (q) => client.json(ENDPOINTS.aio, { query: { q } }),

    /**
     * The signed media gateway. AIO responses return entries like
     * `/api/aio/media?u=<base64url>&k=i|v&s=<sig>` — pass those parts here,
     * or just feed a returned path straight to {@link absolute}.
     */
    aioMedia: ({ u, k, s } = {}) =>
      client.buffer(ENDPOINTS.aioMedia, { query: { u, k, s } }),

    /** Turn a relative AIO path (e.g. "/api/aio/media?u=...") into a full URL. */
    absolute: (maybeRelative) =>
      /^https?:\/\//i.test(maybeRelative)
        ? maybeRelative
        : `${client.baseUrl}${maybeRelative.startsWith('/') ? '' : '/'}${maybeRelative}`,

    /**
     * Alight Motion preset finder.
     * @param {string} url a TikTok link OR a keyword (the server expects `url`)
     */
    amfind: (url) => client.json(ENDPOINTS.amfind, { query: { url } }),
  };
}

export default createDownloaderModule;
