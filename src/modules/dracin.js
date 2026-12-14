import { ENDPOINTS } from '../config.js';

/**
 * Dracin module — wraps `/api/dracin?action=<action>...` and `/api/dracin/img`.
 *
 * Upstream source is Dramabox (dramaboxdb.com / dramaboxapp.com). Every method
 * returns the `data` payload of `{ ok:true, data:{...} }`.
 *
 * Confirmed actions: home, search, detail, stream, browse, feed.
 * `stream` returns an object where `episode.stream_url_hls` holds the HLS URL
 * and `episode.playback_type` is typically `HLS_STREAM`.
 */
export function createDracinModule(client) {
  const call = async (action, params = {}) => {
    const res = await client.json(ENDPOINTS.dracin, { query: { action, ...params } });
    return res.data;
  };

  return {
    /** Generic escape hatch for any action. */
    action: call,

    /** Home: categories, sections, and the full drama list. */
    home: () => call('home'),

    /** Keyword search. @param q 1..120 chars. */
    search: (q, page = 1) => call('search', { q, page }),

    /** Detail incl. `episodes[]` and `recommends[]`. */
    detail: (dramaId) => call('detail', { drama_id: dramaId }),

    /** Resolve a playable HLS stream for an episode number (1-based). */
    stream: (dramaId, episode = 1) =>
      call('stream', { drama_id: dramaId, episode }),

    /** Browse a category. @param categoryId from {@link home}.categories[].category_id */
    browse: (categoryId, page = 1) => call('browse', { category_id: categoryId, page }),

    /** Section feed. @param position e.g. 'homepage-banner'; @param page */
    feed: (position, page = 1) => call('feed', { position, page }),

    /** Image proxy URL (fixes hotlink/referrer issues). */
    imageUrl(rawUrl) {
      if (!rawUrl) return '';
      return `${client.baseUrl}${ENDPOINTS.dracinImage}?u=${encodeURIComponent(rawUrl)}`;
    },
  };
}

export default createDracinModule;
