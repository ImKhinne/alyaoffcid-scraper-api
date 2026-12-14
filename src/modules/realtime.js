/**
 * Realtime protocol reference (Firestore + WebRTC), reconstructed from the web
 * bundle. The scraper itself does not open a Firebase connection (that needs
 * the Firebase SDK and an authenticated session); this module exports the
 * schemas and constants so integrators can implement a compatible client.
 */

/** Firestore collections referenced by the client. */
export const COLLECTIONS = Object.freeze([
  'users', 'members', 'messages', 'privateChats', 'presence', 'signals', 'voice',
  'voiceRooms', 'gameRooms', 'watch', 'stats', 'roles', 'bans', 'broadcasts',
  'cards', 'gachaCards', 'gachaState', 'inventory', 'customItems', 'donations',
  'comments', 'likes', 'fragments', 'fragmentTop', 'pins', 'raceScores',
  'showcase', 'stories', 'streamProfiles', 'timelinePosts', 'typing', 'views',
  'animeFavorites', 'animeEps', 'animeProgress', 'musicFavorites', 'musicPlaylists',
  'users/{uid}/stickers', 'users/{uid}/pushSubs',
]);

/** Sub-collections inside a `gameRooms/{CODE}` "nobar" room. */
export const NOBAR_SUBCOLLECTIONS = Object.freeze(['members', 'signals', 'watch', 'messages']);

/**
 * Synchronization document: `gameRooms/{CODE}/watch/state`.
 * `pos` is seconds, `by` is the uid of the controller, `seq` dedupes updates.
 * play/pause/seek are inferred by diffing `playing` and `pos` across `seq`s.
 */
export const WATCH_STATE_EXAMPLE = Object.freeze({
  url: 'https://.../video.m3u8',
  title: 'Episode 1',
  playing: true,
  pos: 0,
  by: 'uid_controller',
  at: 1734000000000,
  seq: 1,
});

/** Chat message shape written by the client. */
export const MESSAGE_SHAPE = Object.freeze({
  uid: 'uid',
  name: 'Display Name',
  text: 'hello', // max 500 chars, history limit 80
  verified: true,
  parent: null, // reply-to message id
  likes: [], // array of uids
  t: 1734000000000,
  img: undefined, // optional image url (max ~800px, quality 0.72)
  sticker: undefined, // optional sticker url (256px)
});

/** ICE servers used by the voice / nobar WebRTC mesh. */
export const ICE_SERVERS = Object.freeze([
  { urls: 'stun:stun.l.google.com:19302' },
  { urls: 'stun:stun1.l.google.com:19302' },
  {
    urls: 'turn:free.expressturn.com:3478',
    username: '<expressturn user>',
    credential: '<expressturn credential>',
  },
]);

/** Voice channels. Max ~6 peers per room (mesh). */
export const VOICE_CHANNELS = Object.freeze(['lounge', 'nobar', 'game', 'santai']);

/** Realtime tunables. */
export const REALTIME = Object.freeze({
  presenceTtlMs: 120_000, // online if now - seenAt < 2 min
  voiceHeartbeatMs: 20_000,
  chatMaxText: 500,
  chatHistoryLimit: 80,
  maxVoicePeers: 6,
  levelDiv: 6,
  tzOffsetHours: 7,
});

/** Bot commands recognised in chat (from the in-app menu config). */
export const BOT_COMMANDS = Object.freeze([
  { cmd: '.dl', mark: 'AIO', name: 'Downloader', hint: 'Unduh video/foto/audio dari link platform apa pun' },
  { cmd: '.amfind', aliases: ['.amfinder'], mark: 'AM', name: 'AM Preset', hint: 'Cari preset Alight Motion dari link TikTok atau kata kunci' },
  { cmd: '.menu', mark: '?', name: 'Daftar perintah', hint: 'Lihat semua menu' },
  { cmd: '.khodam', aliases: ['.cekkhodam'], mark: 'KH', name: 'Cek Khodam', hint: 'Cek khodam pendamping dari nama' },
]);

/** Presence helper mirroring the client rule. */
export function isOnline(seenAt, now = Date.now()) {
  return typeof seenAt === 'number' && now - seenAt < REALTIME.presenceTtlMs;
}
