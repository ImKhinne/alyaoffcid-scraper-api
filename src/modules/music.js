import { ENDPOINTS, MUSIC_FILTERS } from '../config.js';

/**
 * Music module — wraps `/api/music?action=<action>...`.
 *
 * Upstream is YouTube Music via InnerTube (engine tag `ytmusic`). Track ids are
 * prefixed with `yt_` (e.g. `yt_1fjOsZjqQA0`); the `yt_` prefix is stripped by
 * the backend before hitting YouTube.
 *
 * Streaming bytes are proxied through the server so the browser never sees the
 * googlevideo URL. The proxy honours HTTP Range requests.
 */
export function createMusicModule(client) {
  const call = async (params) => client.json(ENDPOINTS.music, { query: params });

  return {
    /** Generic escape hatch. */
    action: call,

    /** Search. filter ∈ {'songs','albums','artists','playlists'}. */
    search: (q, filter = 'songs') => {
      if (!MUSIC_FILTERS.includes(filter)) {
        throw new Error(`filter must be one of ${MUSIC_FILTERS.join(', ')}`);
      }
      return call({ action: 'search', q, filter });
    },

    /** Explore / discovery shelves (buttons + sections). */
    explore: () => call({ action: 'explore' }),

    /** Charts for a country (default ID = Indonesia). */
    charts: (country = 'ID') => call({ action: 'charts', country }),

    /** Album detail. @param b browseId (e.g. MPREb_...) */
    album: (b) => call({ action: 'album', b }),

    /** Artist detail. @param b channelId (UC...) */
    artist: (b) => call({ action: 'artist', b }),

    /** Playlist detail. @param b playlist id. */
    playlist: (b) => call({ action: 'playlist', b }),

    /** Related / radio tracks. @param id track id. */
    related: (id) => call({ action: 'related', id }),

    /**
     * Lyrics. Provide either a track id (InnerTube lyrics) or a free-text query.
     * @param {{id?:string, q?:string, title?:string, artist?:string}} args
     */
    lyrics: ({ id, q, title, artist } = {}) =>
      call({ action: 'lyrics', id, q, title, artist }),

    /** Cover art (server-side helper; accepts arbitrary params like id/size). */
    cover: (params = {}) => call({ action: 'cover', ...params }),

    /** Direct streaming URL (Range-capable) for use in <audio> or ffmpeg. */
    streamUrl: (id) =>
      `${client.baseUrl}${ENDPOINTS.music}?action=stream&id=${encodeURIComponent(id)}`,

    /**
     * Fetch a byte range of the stream (defaults to first 2 KiB) — useful to
     * verify the track is reachable without downloading the whole file.
     * @returns {Promise<{status:number,contentType:string,bytes:Uint8Array}>}
     */
    stream: (id, { start = 0, end = 2047 } = {}) =>
      client.buffer(ENDPOINTS.music, {
        query: { action: 'stream', id },
        headers: { range: `bytes=${start}-${end}` },
      }),
  };
}

export default createMusicModule;
