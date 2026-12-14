import { ENDPOINTS } from '../config.js';

/**
 * Donation module — Saweria feed + webhook.
 *
 * GET `/api/donation/feed` returns config + recent items. With `?stream=1` the
 * same route upgrades to a Server-Sent Events stream (event: `donation`), which
 * the web client consumes via `new EventSource(...)`.
 */
export function createDonationModule(client) {
  return {
    /** @returns `{ ok, saweriaUrl, discordConfigured, webhookConfigured, items:[...] }` */
    feed: () => client.json(ENDPOINTS.donationFeed, { method: 'GET' }),

    /**
     * Open the SSE stream. Returns the raw Response so callers can read the
     * `text/event-stream` body incrementally.
     */
    feedStream: () =>
      client.raw(ENDPOINTS.donationFeed, {
        query: { stream: 1 },
        headers: { accept: 'text/event-stream' },
      }),

    /**
     * Post a (test) donation and optionally relay to Discord. Requires a
     * Firebase ID token (see media.js for how the client derives it).
     */
    post: (token, { donor, amount, message, sendDiscord = false } = {}) =>
      client.json(ENDPOINTS.donationFeed, {
        method: 'POST',
        headers: { authorization: `Bearer ${token}` },
        body: { donor, amount, message, sendDiscord },
      }),
  };
}

export default createDonationModule;
