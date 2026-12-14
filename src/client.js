import { BASE_URL, DEFAULT_TIMEOUT, DEFAULT_USER_AGENT } from './config.js';

/** Error raised for transport failures or server responses with `{ ok:false }`. */
export class ApiError extends Error {
  constructor(message, { status, body, url } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.body = body;
    this.url = url;
  }
}

/**
 * Build a tiny fetch-based client bound to a base URL.
 *
 * @param {object} [opts]
 * @param {string} [opts.baseUrl]
 * @param {typeof fetch} [opts.fetchImpl]
 * @param {number} [opts.timeout]
 * @param {Record<string,string>} [opts.headers] default headers for every request
 */
export function createClient({
  baseUrl = BASE_URL,
  fetchImpl = globalThis.fetch,
  timeout = DEFAULT_TIMEOUT,
  headers: defaultHeaders = {},
} = {}) {
  if (typeof fetchImpl !== 'function') {
    throw new Error('No fetch implementation available (Node 18+ required).');
  }

  const root = baseUrl.replace(/\/+$/, '');
  const rootUrl = `${root}/`;

  /** Compose a full URL + query string. Empty/null/undefined params are skipped. */
  function url(path, query) {
    const u = new URL(String(path).replace(/^\/+/, ''), rootUrl);
    if (query) {
      for (const [key, value] of Object.entries(query)) {
        if (value === undefined || value === null || value === '') continue;
        u.searchParams.set(key, String(value));
      }
    }
    return u;
  }

  /**
   * Perform a raw request and return the native Response.
   * @param {string} path
   * @param {object} [opts]
   */
  async function raw(path, { query, method = 'GET', headers, body, signal } = {}) {
    const target = url(path, query);
    const controller = signal ? null : new AbortController();
    const timer = controller ? setTimeout(() => controller.abort(), timeout) : null;
    const hdrs = {
      'user-agent': DEFAULT_USER_AGENT,
      accept: 'application/json, text/plain, */*',
      ...defaultHeaders,
      ...headers,
    };
    let payload = body;
    if (body !== undefined && body !== null && typeof body !== 'string' && !(body instanceof Uint8Array)) {
      payload = JSON.stringify(body);
      if (!('content-type' in hdrs) && !('Content-Type' in hdrs)) {
        hdrs['content-type'] = 'application/json';
      }
    }
    try {
      return await fetchImpl(target, {
        method,
        headers: hdrs,
        body: payload,
        redirect: 'follow',
        signal: signal || controller.signal,
      });
    } catch (err) {
      if (err?.name === 'AbortError') {
        throw new ApiError(`Request timed out after ${timeout}ms`, { url: String(target) });
      }
      throw new ApiError(err?.message || 'Network error', { url: String(target) });
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  /**
   * Perform a request and parse JSON. Throws ApiError when the HTTP status is
   * not ok OR when the JSON body contains `{ ok: false }` (the backend uses
   * HTTP 200 even for logical errors).
   */
  async function json(path, opts = {}) {
    const res = await raw(path, opts);
    const text = await res.text();
    let data;
    try {
      data = text ? JSON.parse(text) : null;
    } catch {
      data = text;
    }
    if (!res.ok) {
      const msg = (data && typeof data === 'object' && (data.error || data.message)) || `HTTP ${res.status} ${res.statusText}`;
      throw new ApiError(msg, { status: res.status, body: data, url: res.url });
    }
    if (data && typeof data === 'object' && data.ok === false) {
      throw new ApiError(data.error || 'Upstream reported ok:false', {
        status: res.status,
        body: data,
        url: res.url,
      });
    }
    return data;
  }

  /** GET and return an ArrayBuffer (for images / media streams). */
  async function buffer(path, opts = {}) {
    const res = await raw(path, opts);
    if (!res.ok) {
      throw new ApiError(`HTTP ${res.status}`, { status: res.status, url: res.url });
    }
    return {
      status: res.status,
      contentType: res.headers.get('content-type') || '',
      contentLength: res.headers.get('content-length'),
      acceptRanges: res.headers.get('accept-ranges'),
      contentRange: res.headers.get('content-range'),
      bytes: new Uint8Array(await res.arrayBuffer()),
    };
  }

  return { baseUrl: root, url, raw, json, buffer };
}

export default createClient;
