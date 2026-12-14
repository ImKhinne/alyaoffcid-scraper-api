/**
 * Static facts recovered from `ArchiveTune_16.1.0.apk`
 * (found in "/storage/emulated/0/Project ngasal/"). This is documentation-as-
 * code: it powers the APK section of the README and can be imported by tooling.
 *
 * ArchiveTune is a Kotlin / Jetpack Compose YouTube-Music client (a fork of the
 * InnerTune/OuterTune lineage) by "rukamori". It is NOT a WebView wrapper — all
 * logic lives in native DEX bytecode plus a QuickJS plugin host.
 */

export const APK_METADATA = Object.freeze({
  file: 'ArchiveTune_16.1.0.apk',
  packageName: 'moe.rukamori.archivetune',
  versionName: '16.1.0',
  versionCode: 144,
  minSdk: 26,
  targetSdk: 37,
  compileSdk: 37,
  appLabel: '@string/app_name (Alya of the music-app world: "ArchiveTune")',
  applicationClass: 'moe.rukamori.archivetune.App',
  mainActivity: 'moe.rukamori.archivetune.MainActivity',
  gitRevision: '210a0f430f50981cde5dda262804e7cb3a2939f1',
  author: 'rukamori (me@miuka.moe) — https://github.com/rukamori/ArchiveTune',
});

export const RUNTIME_ARCHITECTURE = Object.freeze({
  kind: 'Native Android (Kotlin + Jetpack Compose)',
  dexFiles: ['classes.dex', 'classes2.dex', 'classes3.dex'],
  nativeLibs: [
    'lib/arm64-v8a/libarchivetune_usb.so',
    'lib/arm64-v8a/libquickjs.so',          // JS plugin sandbox engine
    'lib/arm64-v8a/libdatastore_shared_counter.so',
    'lib/arm64-v8a/libandroidx.graphics.path.so',
  ],
  jsAssets: [
    'assets/youtubei/youtubei.bundle.js',   // bundled ytjs / InnerTube client
    'assets/youtubei/runtime-polyfills.js',
    'assets/module-host.js',                // QuickJS plugin host (fetch/storage sandbox)
    'assets/module-extension.js',           // plugin extension contract (searchTracks/download)
    'assets/po_token.html',                 // BotGuard / poToken minter (WebView)
    'assets/icon_pack/catalog.json',        // launcher icon packs
  ],
  hasWebView: 'Yes — but only for BotGuard poToken minting, not the app UI.',
  hasReactNativeOrFlutter: false,
  usesCompose: true,
});

export const INNERTUBE = Object.freeze({
  baseUrl: 'https://youtubei.googleapis.com/youtubei/v1/',
  apiKey: 'AIzaSyAO_FJ2SlqU8Q4STEHLGCilw_Y9_11qcW8', // public web InnerTube key
  exposedHeaders: [
    'X-Goog-Visitor-Id',
    'X-Youtube-Client-Name',
    'X-Youtube-Client-Version',
    'X-Goog-Api-Format-Version: 2',
  ],
  clients: {
    ANDROID: { version: '21.03.36', sdk: 36 },
    ANDROID_VR: { version: '1.65.10', sdk: 32 },
    ANDROID_MUSIC: { version: '5.34.51' },
    ANDROID_CREATOR: { version: '22.43.101' },
    WEB_REMIX: { version: '1.20250219.01.00', clientNameId: 67 },
    MWEB: { clientNameId: 2 },
    ANDROID_VR_CLIENT_ID: 28,
  },
  poToken: 'BotGuard program rendered in a WebView (assets/po_token.html) to mint visitorData/poToken.',
});

export const STREAMING_PROVIDERS = Object.freeze([
  'YouTube Music (primary, InnerTube)',
  'YouTube (music.youtube.com / www.youtube.com)',
  'Spotify (open.spotify.com)',
  'SoundCloud (api-v2.soundcloud.com)',
  'Bandcamp',
  'Apple Music (music.apple.com)',
  'media.ccc.de (api.media.ccc.de)',
  'GitHub / raw.githubusercontent.com',
]);

export const LYRICS_PROVIDERS = Object.freeze([
  'SimpMusic (https://api-lyrics.simpmusic.org/v1/)',
  'Binimum (https://lyrics-api.binimum.org/)',
  'Boidu (https://lyrics-api.boidu.dev/)',
  'Megalobiz (www.megalobiz.com)',
]);

export const INVIDIOUS_FALLBACKS = Object.freeze([
  'invidious.f5.si',
  'invidious.nerdvpn.de',
  'invidious.tiekoetter.com',
  'redirect.invidious.io',
]);

export const AI_PROVIDER = Object.freeze({
  chat: 'https://openrouter.ai/api/v1/chat/completions',
  models: 'https://openrouter.ai/api/v1/models',
});

/** "Music Together" group-listening protocol (deep link archivetune://together). */
export const MUSIC_TOGETHER = Object.freeze({
  deepLink: 'archivetune://together',
  transport: 'WebSocket (Ktor client/server)',
  messageTypes: [
    'ServerWelcome', 'TogetherClock', 'HeartbeatPing', 'HeartbeatPong',
    'TogetherTrack', 'ControlAction', 'ControlRequest', 'HostTransfer',
    'HostTransferred', 'AddTrackRequest', 'AddTrackMode', 'JoinDecision',
    'KickParticipant', 'BanParticipant', 'ParticipantJoined', 'ParticipantLeft',
    'RoomStateReceived', 'ServerIssue',
  ],
  roles: ['Host', 'Guest', 'Authority'],
  notes: 'Host runs a TogetherServer (LAN) or connects to an online endpoint; late joiners receive a TogetherClock to compensate latency.',
});

export const DEEP_LINKS = Object.freeze([
  'archivetune://together',
  'https://music.youtube.com/*',
  'https://www.youtube.com/watch|embed|playlist|channel|user|c|v/*',
  'https://m.youtube.com/*',
]);

export const PERMISSIONS = Object.freeze([
  'android.permission.INTERNET',
  'android.permission.ACCESS_NETWORK_STATE',
  'android.permission.ACCESS_WIFI_STATE',
  'android.permission.CHANGE_WIFI_MULTICAST_STATE',
  'android.permission.ACCESS_LOCAL_NETWORK',
  'android.permission.NEARBY_WIFI_DEVICES',
  'android.permission.BLUETOOTH',
  'android.permission.BLUETOOTH_SCAN',
  'android.permission.BLUETOOTH_CONNECT',
  'android.permission.RECORD_AUDIO',
  'android.permission.MODIFY_AUDIO_SETTINGS',
  'android.permission.FOREGROUND_SERVICE',
  'android.permission.FOREGROUND_SERVICE_MICROPHONE',
  'android.permission.FOREGROUND_SERVICE_MEDIA_PLAYBACK',
  'android.permission.FOREGROUND_SERVICE_DATA_SYNC',
  'android.permission.POST_NOTIFICATIONS',
  'android.permission.READ_MEDIA_AUDIO',
  'android.permission.READ_EXTERNAL_STORAGE',
  'android.permission.RECEIVE_BOOT_COMPLETED',
  'android.permission.WAKE_LOCK',
  'android.permission.VIBRATE',
  'android.permission.REQUEST_INSTALL_PACKAGES',
  'android.permission.SYSTEM_ALERT_WINDOW',
]);

export const NETWORK_SECURITY = Object.freeze({
  networkSecurityConfig: 'res/xml (base-config cleartextTrafficPermitted) — cleartext allowed only where declared',
  usesCleartextTrafficFlag: 'not set at manifest level (delegated to network_security_config)',
  allowBackup: true,
  exportedActivities: ['moe.rukamori.archivetune.MainActivity'],
  dynamicReceiverPermission: 'moe.rukamori.archivetune.DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION',
});

export const APK_INTERESTING_CLASSES = Object.freeze([
  'moe.rukamori.archivetune.innertube.*',
  'moe.rukamori.archivetune.together.{TogetherServer,TogetherClient,TogetherOnlineHost}',
  'moe.rukamori.archivetune.utils.YTPlayerUtils',
  'moe.rukamori.archivetune.innertube.NewPipeDownloaderImpl',
  'moe.rukamori.archivetune.{simpmusic,binimum,megalobiz}.{*}Lyrics',
]);

export default {
  APK_METADATA,
  RUNTIME_ARCHITECTURE,
  INNERTUBE,
  STREAMING_PROVIDERS,
  LYRICS_PROVIDERS,
  INVIDIOUS_FALLBACKS,
  AI_PROVIDER,
  MUSIC_TOGETHER,
  DEEP_LINKS,
  PERMISSIONS,
  NETWORK_SECURITY,
};
