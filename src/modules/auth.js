import { ENDPOINTS } from '../config.js';

/**
 * Auth-guard module — wraps the server-side helpers used during login.
 *
 * The real authentication is Firebase Auth (email/password + Google), handled
 * client-side by the Firebase JS SDK. These endpoints only enforce policy
 * (invite requirement, Gmail-only, login rate limiting) and the anti-bot
 * challenge (Cloudflare Turnstile / Firebase App Check).
 */
export function createAuthModule(client) {
  return {
    /** GET: policy flags. @returns `{ ok, gmailOnly, inviteRequired, turnstileRequired }` */
    guard: () => client.json(ENDPOINTS.authGuard, { method: 'GET' }),

    /** POST {action:'check-login', email} — pre-flight before attempting sign-in. */
    checkLogin: (email) =>
      client.json(ENDPOINTS.authGuard, { method: 'POST', body: { action: 'check-login', email } }),

    /** POST {action:'record-success', email} — record a successful login attempt. */
    recordSuccess: (email) =>
      client.json(ENDPOINTS.authGuard, { method: 'POST', body: { action: 'record-success', email } }),

    /** POST {action:'record-fail', email} — record a failed login attempt (rate limiting). */
    recordFail: (email) =>
      client.json(ENDPOINTS.authGuard, { method: 'POST', body: { action: 'record-fail', email } }),

    /** POST {token} — verify a Turnstile token. Returns `{ ok }` or throws with `error`. */
    challenge: (token) =>
      client.json(ENDPOINTS.challenge, { method: 'POST', body: { token } }),

    /** GET: caller IP. @returns `{ ip }` */
    ip: () => client.json(ENDPOINTS.ip, { method: 'GET' }),
  };
}

export default createAuthModule;
