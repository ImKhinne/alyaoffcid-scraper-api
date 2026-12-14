import { ENDPOINTS } from '../config.js';

/**
 * Media module — Supabase-backed uploads.
 *
 * The backend forwards uploads to Supabase Storage bucket `media` on project
 * `yhpqfcbiutiswjbpkikr.supabase.co`. Two flows exist in the web client:
 *
 *  1. Small files (<= 280 KB): sent to `/api/media/direct` as JSON chunks
 *     (`init` -> upload -> `done`), authenticated with a Firebase ID token and
 *     an optional `X-Firebase-AppCheck` header.
 *  2. Larger files: multipart POST to `/api/media/upload` via XHR with the same
 *     Authorization + optional AppCheck headers.
 *
 * These calls require a valid Firebase ID token, which in turn requires a real
 * Firebase login. The helpers below accept a token you already obtained.
 */
export function createMediaModule(client) {
  const authHeaders = (token, appCheck) => {
    const h = { authorization: `Bearer ${token}` };
    if (appCheck) h['x-firebase-appcheck'] = appCheck;
    return h;
  };

  return {
    /**
     * Low-level JSON step for the small-file flow.
     * `action` ∈ {'init','upload','done'}; payload depends on the step.
     */
    direct: (token, payload, appCheck) =>
      client.json(ENDPOINTS.mediaDirect, {
        method: 'POST',
        headers: authHeaders(token, appCheck),
        body: payload,
      }),

    /**
     * Multipart upload for larger files.
     * @param {string} token Firebase ID token
     * @param {Blob|Uint8Array} file
     * @param {string} kind media kind (e.g. 'image', 'audio', 'video')
     * @param {string} [filename]
     * @param {string} [appCheck] X-Firebase-AppCheck token
     */
    async upload(token, file, kind, filename = 'upload.bin', appCheck) {
      const form = new FormData();
      form.append('file', file instanceof Blob ? file : new Blob([file]), filename);
      form.append('kind', kind);
      return client.json(ENDPOINTS.mediaUpload, {
        method: 'POST',
        headers: authHeaders(token, appCheck),
        body: form,
      });
    },
  };
}

export default createMediaModule;
