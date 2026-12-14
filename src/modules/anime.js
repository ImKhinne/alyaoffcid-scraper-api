import { ENDPOINTS } from '../config.js';

/**
 * Anime module — wraps `/api/anime?r=<route>...` and `/api/anime-image`.
 *
 * The backend is a thin proxy around the animein.net catalog
 * (upstream host: `https://xyz-api.animein.net/`). Every method returns the
 * `data` payload from the server response (`{ ok:true, data:{...} }` -> `{...}`).
 */
export function createAnimeModule(client) {
  const get = async (route, params = {}) => {
    const res = await client.json(ENDPOINTS.anime, { query: { r: route, ...params } });
    return res.data;
  };

  return {
    /** Generic escape hatch: call any `r=` route with arbitrary params. */
    route: get,

    /** Landing payload: sliders, update, hot, new, today, random, waiting, popular. */
    home: () => get('home'),

    /** Keyword search. @returns arrays keyed by `movie` (and more for some routes). */
    search: (q, page = 1) => get('search', { q, page }),

    /** Full detail for a title id. @returns `{ movie: {...} }` */
    detail: (id) => get('detail', { id }),

    /** Episode list (paginated). @returns `{ episode: [...] }` */
    episodes: (id, page) => get('episodes', { id, page }),

    /** Resolve streaming servers for a title/episode id. @returns `{ episode, all:[{name,quality,type,url}], servers, downloads }` */
    stream: (id) => get('stream', { id }),

    /** Weekly release schedule. @param day optional day key. */
    schedule: (day) => get('schedule', { day }),

    /** Genre listing. @param g genre slug, @param page page number. */
    genre: (g, page = 1) => get('genre', { g, page }),

    /** Donghua (Chinese animation) tab. */
    donghua: (page = 1, extra = {}) => get('donghua', { page, ...extra }),

    /** Korean drama tab. kind: 'tv' | 'latest' | undefined; category optional. */
    drakor: (page = 1, kind, category) => get('drakor', { page, kind, category }),

    /** Jikan (MyAnimeList) search proxy, when the upstream allows it. */
    jikan: (q) => get('jikan', { q }),

    /** Shortcut: resolve an image through the whitelisting proxy. */
    imageUrl(rawUrl) {
      if (!rawUrl) return '';
      return `${client.baseUrl}${ENDPOINTS.animeImage}?url=${encodeURIComponent(rawUrl)}`;
    },
  };
}

export default createAnimeModule;
