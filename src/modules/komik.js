import { ENDPOINTS } from '../config.js';

/**
 * Komik module — wraps `/api/komik?action=<action>...` and `/api/komik/img`.
 *
 * Upstream source is WEBTOON Indonesia (webtoons.com). The `slug` for detail
 * and chapter is the FULL webtoons URL (the server parses it), e.g.
 *   detail : https://m.webtoons.com/id/fantasy/survivalism/list?title_no=11721
 *   chapter: https://m.webtoons.com/id/fantasy/survivalism/episode-1/viewer?title_no=11721&episode_no=1
 * Every method returns the `data` payload of `{ ok:true, data:{...} }`.
 */
export function createKomikModule(client) {
  const call = async (action, params = {}) => {
    const res = await client.json(ENDPOINTS.komik, { query: { action, ...params } });
    return res.data;
  };

  return {
    /** Generic escape hatch for any action. */
    action: call,

    /** Home listing. @returns `{ total, data:[{title_no,title,author,genre,image,likes,day,url}] }` */
    home: () => call('home'),

    /** Keyword search (max 120 chars). */
    search: (q, page) => call('search', { q, page }),

    /** Detail by webtoons URL. @returns `{ type,title_no,title,synopsis,author,genre,stats,tags,total_episodes,episodes[] }` */
    detail: (slug) => call('detail', { slug }),

    /** Chapter page images by webtoons viewer URL. @returns `{ episode,total,images:[{url,width,height}],next }` */
    chapter: (slug) => call('chapter', { slug }),

    /** Image proxy URL (avoids pstatic hotlink protection). */
    imageUrl(rawUrl) {
      if (!rawUrl) return '';
      return `${client.baseUrl}${ENDPOINTS.komikImage}?u=${encodeURIComponent(rawUrl)}`;
    },
  };
}

export default createKomikModule;
