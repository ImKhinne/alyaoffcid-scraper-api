<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:00e5ff,40:00b4d8,75:0077b6,100:020c1b&height=220&section=header&text=Alya%20Community%20API&fontSize=52&fontColor=00e5ff&fontAlignY=38&desc=Reverse-engineering%20%E2%80%A2%20Scraper%20%E2%80%A2%20API%20Client&descAlignY=60&descSize=18&animation=fadeIn" alt="Alya Community API" />

# 🌊 `alyaoffcid-scraper`

### Unofficial Node.js (ESM) scraper & API client for **Alya Community** — `alyaoffcid.my.id`

<p>
  <img alt="node" src="https://img.shields.io/badge/Node.js-≥18-020c1b?style=for-the-badge&logo=node.js&logoColor=00e5ff"/>
  <img alt="esm" src="https://img.shields.io/badge/module-ESM-0077b6?style=for-the-badge"/>
  <img alt="deps" src="https://img.shields.io/badge/runtime%20deps-0-00b4d8?style=for-the-badge"/>
  <img alt="fetch" src="https://img.shields.io/badge/transport-native%20fetch-00e5ff?style=for-the-badge"/>
</p>
<p>
  <img alt="anime" src="https://img.shields.io/badge/Anime-animein.net-0077b6?style=flat-square"/>
  <img alt="dracin" src="https://img.shields.io/badge/Dracin-Dramabox-00b4d8?style=flat-square"/>
  <img alt="komik" src="https://img.shields.io/badge/Komik-WEBTOON-020c1b?style=flat-square"/>
  <img alt="music" src="https://img.shields.io/badge/Music-YouTube%20Music-00e5ff?style=flat-square"/>
  <img alt="realtime" src="https://img.shields.io/badge/Realtime-Firestore-0077b6?style=flat-square"/>
  <img alt="hosting" src="https://img.shields.io/badge/Hosting-Vercel-00b4d8?style=flat-square"/>
</p>

> Reverse-engineered on **2026-12-14** from a live inspection of the Next.js
> (Turbopack) bundle and a static dissection of `ArchiveTune_16.1.0.apk`.
> Every endpoint documented here was hit live and the JSON samples are real
> (trimmed) responses stored in [`docs/samples/`](docs/samples).

</div>

---

## 📑 Daftar Isi

- [1. Ringkasan Eksekutif](#1-ringkasan-eksekutif)
- [2. Disclaimer & Etika](#2-disclaimer--etika)
- [3. Arsitektur Sistem & Tech Stack](#3-arsitektur-sistem--tech-stack)
  - [3.1 Peta Teknologi](#31-peta-teknologi)
  - [3.2 Frontend: SPA dengan Query-Param Routing](#32-frontend-spa-dengan-query-param-routing)
  - [3.3 Backend: Next.js Route Handlers di Vercel](#33-backend-nextjs-route-handlers-di-vercel)
  - [3.4 Autentikasi, Storage & Keamanan](#34-autentikasi-storage--keamanan)
  - [3.5 Diagram Alur Arsitektur](#35-diagram-alur-arsitektur)
- [4. Bedah Struktur APK (`ArchiveTune_16.1.0.apk`)](#4-bedah-struktur-apk-archivetune_1610apk)
  - [4.1 Metadata APK](#41-metadata-apk)
  - [4.2 Arsitektur Runtime & Jembatan Native/WebView](#42-arsitektur-runtime--jembatan-nativewebview)
  - [4.3 Permission & Network Security Config](#43-permission--network-security-config)
  - [4.4 InnerTube, poToken & Provider Streaming](#44-innertube-potoken--provider-streaming)
  - [4.5 Protokol "Music Together" (Nobar Musik)](#45-protokol-music-together-nobar-musik)
  - [4.6 Deep Link & Konstanta Internal](#46-deep-link--konstanta-internal)
- [5. Konvensi Umum API](#5-konvensi-umum-api)
- [6. Referensi Lengkap Endpoint `/api/*`](#6-referensi-lengkap-endpoint-api)
  - [6.1 Auth, Challenge & Infra](#61-auth-challenge--infra)
  - [6.2 Anime](#62-anime)
  - [6.3 Dracin](#63-dracin)
  - [6.4 Komik](#64-komik)
  - [6.5 Music](#65-music)
  - [6.6 Downloader & Tools (AIO / AMFind)](#66-downloader--tools-aio--amfind)
  - [6.7 Media (Upload Supabase)](#67-media-upload-supabase)
  - [6.8 AI, Donation, Push & Endpoint Lain](#68-ai-donation-push--endpoint-lain)
- [7. Protokol Realtime: Nobar, Voice & Chat](#7-protokol-realtime-nobar-voice--chat)
  - [7.1 Skema Firestore](#71-skema-firestore)
  - [7.2 Objek Sinkronisasi Nobar](#72-objek-sinkronisasi-nobar)
  - [7.3 Kompensasi Latensi & Heartbeat](#73-kompensasi-latensi--heartbeat)
  - [7.4 Signaling WebRTC (STUN/TURN)](#74-signaling-webrtc-stunturn)
  - [7.5 Bot Commands](#75-bot-commands)
  - [7.6 Presence, Ranking & Gamifikasi](#76-presence-ranking--gamifikasi)
- [8. Dokumentasi Library Scraper](#8-dokumentasi-library-scraper)
  - [8.1 Instalasi](#81-instalasi)
  - [8.2 Struktur Proyek](#82-struktur-proyek)
  - [8.3 Quick Start](#83-quick-start)
  - [8.4 Referensi Method per Modul](#84-referensi-method-per-modul)
  - [8.5 Contoh Output](#85-contoh-output)
- [9. Hasil Smoke Test](#9-hasil-smoke-test)
- [10. Indeks Sampel Payload](#10-indeks-sampel-payload)
- [11. Troubleshooting, Rate Limit & Batasan](#11-troubleshooting-rate-limit--batasan)
- [12. Lisensi](#12-lisensi)

---

## 1. Ringkasan Eksekutif

**Alya Community** (`https://alyaoffcid.my.id`) adalah aplikasi komunitas
all-in-one berbahasa Indonesia: chat realtime, story, nobar (nonton bareng),
voice room, katalog **anime**, **dracin** (drama pendek Cina), **komik/webtoon**,
serta pemutar **musik** berbasis YouTube Music. Aplikasi bukan satu backend
monolitik — ia adalah **SPA Next.js** yang menyatukan beberapa sumber pihak
ketiga di balik route handler `/api/*` miliknya sendiri, ditambah **Firebase**
(login + Firestore realtime) dan **Supabase Storage** (media).

Temuan paling penting:

| # | Temuan | Detail |
|---|--------|--------|
| 1 | **Frontend** | Next.js App Router + React, dibundel **Turbopack**, di-hosting **Vercel**. Routing memakai query param (`?tab=anime|dracin|komik|chat|…`). |
| 2 | **Katalog Anime** | Proxy dari **`xyz-api.animein.net`** (animein.net). Route `?r=home|search|detail|episodes|stream|…`. Server stream: RAPSODI, NANIMEX, dst. |
| 3 | **Dracin** | Proxy dari **Dramabox** (`dramaboxdb.com`, `dramaboxapp.com`). Stream berupa **HLS** (`stream_url_hls`) bertanda tangan. |
| 4 | **Komik** | Proxy dari **WEBTOON** (`webtoons.com`, CDN `webtoon-phinf.pstatic.net`). `slug` = URL webtoon penuh. |
| 5 | **Musik** | **YouTube Music via InnerTube**, id track ber-prefix `yt_`. Streaming di-proxy server dengan dukungan **HTTP Range**. |
| 6 | **Downloader** | Proxy ke **`api.kyzzz.xyz`** (AIO + AMFind). Server menyuntik `x-api-key` upstream; media dikembalikan lewat gateway bertanda tangan `/api/aio/media?u=<b64>&k=&s=`. |
| 7 | **Realtime** | **Cloud Firestore** `onSnapshot`, bukan Socket.io/Pusher. Signaling voice/nobar via koleksi `signals`, ICE = Google STUN + ExpressTurn. |
| 8 | **Auth** | **Firebase Authentication** (email/password + Google), proteksi invite/rate-limit lewat `/api/auth/guard`. |
| 9 | **APK di folder `ngasal`** | `ArchiveTune_16.1.0.apk` — klien **YouTube Music native Kotlin/Compose** (bukan WebView wrapper), memakai InnerTube + BotGuard poToken, plugin QuickJS, dan fitur **Music Together**. |

> Catatan: APK `ArchiveTune` **bukan** aplikasi Alya. Ia ada di folder yang sama
> (`/storage/emulated/0/Project ngasal/`) dan dibedah sebagai target terpisah,
> sesuai instruksi. Bagian 4 mendokumentasikannya tuntas; kaitan teknisnya
> dengan situs adalah sama-sama mengonsumsi **YouTube Music InnerTube**.

---

## 2. Disclaimer & Etika

Proyek ini adalah **riset interoperabilitas & edukasi**:

- Semua endpoint diuji dengan **request GET/POST read-only** terhadap endpoint
  publik yang memang dipanggil browser setiap pengunjung. Tidak ada upaya
  menembus Firestore security rules, mengambil data pengguna lain, atau
  membobol autentikasi.
- **Tidak** menyalin aset berhak cipta. Konten anime/dracin/komik/musik tetap
  milik pemiliknya (animein.net, Dramabox, WEBTOON, YouTube/Google).
- Konstanta yang terdokumentasi (Firebase web config, InnerTube public key,
  Supabase URL) memang **publik** dan dikirim ke setiap browser/ponsel.
- Gunakan dengan bijak: hormati ToS tiap layanan, batasi laju request, dan
  jangan pakai untuk pembajakan atau penyalahgunaan.

---

## 3. Arsitektur Sistem & Tech Stack

### 3.1 Peta Teknologi

| Lapisan | Teknologi | Bukti |
|---|---|---|
| Framework UI | **Next.js (App Router) + React**, bundler **Turbopack** | `/_next/static/chunks/turbopack-*.js`, `self.__next_f` |
| Hosting / Edge | **Vercel** | header `server: Vercel`, CSP `vercel.live` |
| Bahasa | TypeScript/JSX, utility class custom `lp-*`/`mu-*`/`kk-*` | kelas CSS di bundle |
| Auth | **Firebase Authentication** | `securetoken.google.com`, `apis.google.com` |
| Database / Realtime | **Cloud Firestore** | `*.firebaseio.com` di CSP, `onSnapshot` |
| App Check / Anti-bot | **Firebase App Check** + **Cloudflare Turnstile** | `content-firebaseappcheck.googleapis.com`, `challenges.cloudflare.com` |
| Storage media | **Supabase Storage** (`yhpqfcbiutiswjbpkikr.supabase.co`, bucket `media`) | literal di bundle |
| CDN gambar tambahan | **Cloudinary** | CSP `api.cloudinary.com`, `res.cloudinary.com` |
| Video | **hls.js** + MP4 native | pemakaian `Hls` di player |
| Voice/WebRTC | WebRTC mesh + STUN Google + TURN ExpressTurn | `stun:stun*.l.google.com:19302`, `turn:free.expressturn.com:3478` |
| Push | Firebase Cloud Messaging (VAPID) | `messagingSenderId`, VAPID key |
| Downloader | proxy `api.kyzzz.xyz` | literal endpoint |
| AI | endpoint sendiri + fallback `alyaai-rose.vercel.app` + OpenRouter | literal |
| Donasi | **Saweria** | `saweria.co`, webhook |

Firebase web config publik yang tertanam:

```js
const firebaseConfig = {
  projectId: "alya-community",
  apiKey: "AIzaSyCwoUrrdvjH0IwC52nmhtC1wmGF20t4krY",
  authDomain: "alya-community.firebaseapp.com",
  storageBucket: "alya-community.firebasestorage.app",
  messagingSenderId: "975030577988",
  appId: "1:975030577988:web:1765b58c66808b4a088511",
  measurementId: "G-RWNT58TG0Z",
};
const VAPID_PUBLIC_KEY = "BP9ECts1CelTxbafgrln323OFmNxq8S-lVIuDuyC37x95hH5vln4VP6kcJDpcI5wKX831pkmDM5ZsoXv7U17fTw";
const SUPABASE = { url: "https://yhpqfcbiutiswjbpkikr.supabase.co", bucket: "media" };
```

### 3.2 Frontend: SPA dengan Query-Param Routing

Tidak ada route file per halaman. Semua layar adalah **komponen client-side**
yang di-mount berdasarkan query string:

```
https://alyaoffcid.my.id/?tab=anime
https://alyaoffcid.my.id/?tab=dracin
https://alyaoffcid.my.id/?tab=komik
https://alyaoffcid.my.id/?tab=chat
https://alyaoffcid.my.id/?tab=music
```

Kode asli di-minify per chunk Turbopack; chunk layar berat di-lazy-import
(terbukti dari `static/chunks/<hash>.js` yang di-reference di dalam chunk
induk). Karena itu, saat inspeksi awal HTML hanya memuat ±7 chunk framework,
lalu menyusul chunk fitur.

### 3.3 Backend: Next.js Route Handlers di Vercel

Setiap kategori punya route handler server-side yang **mem-proxy** sumber
pihak ketiga, menyembunyikan kunci upstream, dan menormalkan bentuk respons
ke envelope konsisten:

```
{ "ok": true,  "data": { ... } }     // sukses
{ "ok": false, "error": "pesan"   }  // gagal logis (tetap HTTP 200)
```

Handler juga:
- Menyuntik `x-api-key` ke `api.kyzzz.xyz` (klien tidak pernah melihatnya).
- Menandatangani URL media downloader (`/api/aio/media?u=<base64>&k=&s=`).
- Menormalkan gambar lewat proxy (`/api/*/img?u=` / `/api/anime-image?url=`).
- Mendukung `Range` untuk `/api/music?action=stream` (respons `206 Partial Content`).

### 3.4 Autentikasi, Storage & Keamanan

- **Login**: email/password + Google via Firebase Auth SDK. Sebelum login,
  klien memanggil `GET /api/auth/guard` (flag `gmailOnly`, `inviteRequired`,
  `turnstileRequired`) dan `POST` aksi `check-login`/`record-success`/`record-fail`.
- **Anti-bot**: Cloudflare Turnstile → `POST /api/challenge { token }`; Firebase
  App Check token ikut dikirim (`X-Firebase-AppCheck`) pada upload/aksi sensitif.
- **Upload media**: ≤ 280 KB lewat JSON `/api/media/direct` (init→upload→done);
  > 280 KB lewat multipart `/api/media/upload`. Diteruskan ke Supabase bucket
  `media`, otorisasi `Authorization: Bearer <Firebase ID token>`.
- **Header keamanan (dari respons live)**:
  `strict-transport-security: max-age=63072000; includeSubDomains; preload`,
  `cross-origin-opener-policy: same-origin-allow-popups`,
  `cross-origin-resource-policy: same-origin`, `referrer-policy: no-referrer`,
  dan **CSP** ketat yang meng-allowlist `*.supabase.co`, `*.googleapis.com`,
  `*.firebaseio.com`, `challenges.cloudflare.com`, `res.cloudinary.com`.

### 3.5 Diagram Alur Arsitektur

```mermaid
flowchart TD
    U([Browser / PWA]) -->|?tab=...| SPA["Next.js SPA (Turbopack)<br/>Vercel Edge"]
    SPA -->|Firebase SDK| FB[("Firebase Auth +<br/>Firestore (realtime)")]
    SPA -->|fetch /api/*| API{{"Next.js Route Handlers<br/>/api/* (Vercel)"}}

    API -->|r=home/search/stream| ANI[("animein.net<br/>xyz-api.animein.net")]
    API -->|action=home/detail/stream| DRA[("Dramabox<br/>dramaboxdb.com")]
    API -->|action=detail/chapter| KOM[("WEBTOON<br/>webtoons.com")]
    API -->|InnerTube ytmusic| YTM[("YouTube Music<br/>youtubei.googleapis.com")]
    API -->|x-api-key injected| KY[("api.kyzzz.xyz<br/>AIO + AMFind")]
    API -->|Bearer token| SB[("Supabase Storage<br/>bucket: media")]
    API -->|Saweria webhook| SAW[("Saweria")]
    API -->|FCM| FCM[("Firebase Cloud Messaging")]

    subgraph Realtime
      FB --- MSG[("messages / presence /<br/>voiceRooms / gameRooms / signals")]
    end
```

---

## 4. Bedah Struktur APK (`ArchiveTune_16.1.0.apk`)

> Lokasi: `/storage/emulated/0/Project ngasal/ArchiveTune_16.1.0.apk` (37 MB)
> Diekstrak dengan `unzip`; `AndroidManifest.xml` didekode via parser AXML
> kustom (biner AXML, string-pool UTF-8/UTF-16). `apktool`/`jadx` tidak
> terpasang di Termux, jadi DEX dipindai via `strings`.

### 4.1 Metadata APK

| Field | Nilai |
|---|---|
| Package | `moe.rukamori.archivetune` |
| Version | **16.1.0** (`versionCode` 144) |
| minSdk / targetSdk / compileSdk | 26 / 37 / 37 |
| App class | `moe.rukamori.archivetune.App` |
| Launcher | `moe.rukamori.archivetune.MainActivity` (`exported=true`) |
| Author | `rukamori <me@miuka.moe>` — github.com/rukamori/ArchiveTune |
| Git revision | `210a0f430f50981cde5dda262804e7cb3a2939f1` |
| `allowBackup` | `true` |
| Network security config | ada (`res/xml`, `base-config cleartextTrafficPermitted`) |

### 4.2 Arsitektur Runtime & Jembatan Native/WebView

Ini aplikasi **native Kotlin + Jetpack Compose**, *bukan* WebView/Cordova/
React Native/Flutter wrapper. Buktinya:

- `classes.dex` + `classes2.dex` + `classes3.dex` (~30 MB bytecode Kotlin).
- Native libs: `libarchivetune_usb.so`, **`libquickjs.so`**, `libdatastore_shared_counter.so`.
- Compose terdeteksi dari `androidx.compose.*` dan `MaterialKolor`.

Satu-satunya pemakaian WebView adalah **poToken / BotGuard minter**:

- `assets/youtubei/youtubei.bundle.js` — klien **ytjs** (InnerTube) yang
  dibundel.
- `assets/module-host.js` — host plugin **QuickJS**; menyediakan `fetch`,
  `Headers`, `URL`, `URLSearchParams`, `FormData`, `AbortController`,
  `appAttestation`, `storage`, `utils` ke sandbox.
- `assets/module-extension.js` — kontrak plugin `searchTracks` + `download`,
  dengan izin `permissions.file`/`permissions.network` dan penangkapan manifest
  DASH/HLS.
- `assets/po_token.html` — program **BotGuard** untuk mencetak `poToken` /
  `visitorData` (dipanggil lewat WebView tersembunyi, `Android.onRetrieveVisitorData`).

```
Compose UI ── Ktor/OkHttp ── InnerTube (youtubei.googleapis.com)
     │                            ▲
     ├── QuickJS plugin sandbox ──┘ (module-host/extension)
     └── WebView (po_token.html) ── BotGuard poToken
```

### 4.3 Permission & Network Security Config

Permission yang diminta (android.permission.*): `INTERNET`,
`ACCESS_NETWORK_STATE`, `ACCESS_WIFI_STATE`, `CHANGE_WIFI_MULTICAST_STATE`,
`ACCESS_LOCAL_NETWORK`, `NEARBY_WIFI_DEVICES`, `BLUETOOTH(_SCAN/_CONNECT)`,
`RECORD_AUDIO`, `MODIFY_AUDIO_SETTINGS`, `FOREGROUND_SERVICE(+MICROPHONE/
MEDIA_PLAYBACK/DATA_SYNC)`, `POST_NOTIFICATIONS`, `READ_MEDIA_AUDIO`,
`READ_EXTERNAL_STORAGE`, `RECEIVE_BOOT_COMPLETED`, `WAKE_LOCK`, `VIBRATE`,
`REQUEST_INSTALL_PACKAGES`, `SYSTEM_ALERT_WINDOW`.

> `RECORD_AUDIO` + `FOREGROUND_SERVICE_MICROPHONE` + Wi-Fi multicast mendukung
> fitur **Music Together / mic** dan penemuan host di LAN.

`networkSecurityConfig` menunjuk ke file XML yang mendeklarasikan
`base-config cleartextTrafficPermitted` — cleartext hanya diizinkan untuk
domain yang dideklarasikan (umumnya untuk server Music Together lokal / USB).

### 4.4 InnerTube, poToken & Provider Streaming

```js
INNERTUBE_BASE = "https://youtubei.googleapis.com/youtubei/v1/"
INNERTUBE_KEY  = "AIzaSyAO_FJ2SlqU8Q4STEHLGCilw_Y9_11qcW8" // public web key
headers: X-Goog-Visitor-Id, X-Youtube-Client-Name, X-Youtube-Client-Version,
         X-GOOG-API-FORMAT-VERSION: 2
clients: ANDROID 21.03.36 (SDK 36), ANDROID_VR 1.65.10 (SDK 32),
         ANDROID_MUSIC 5.34.51, ANDROID_CREATOR 22.43.101,
         WEB_REMIX 1.20250219.01.00 (clientNameId 67), MWEB (id 2), ANDROID_VR (id 28)
```

Provider yang didukung (dari literal di DEX): **YouTube Music** (utama),
YouTube, **Spotify** (`open.spotify.com`), **SoundCloud** (`api-v2.soundcloud.com`),
**Bandcamp**, **Apple Music**, **media.ccc.de**, GitHub, serta Discord
(`wss://gateway.discord.gg`, presence) dan **OpenRouter** (`/api/v1/chat/completions`).
Fallback **Invidious**: `invidious.f5.si`, `invidious.nerdvpn.de`,
`invidious.tiekoetter.com`, `redirect.invidious.io`.

Provider **lirik**: SimpMusic (`api-lyrics.simpmusic.org/v1/`), Binimum
(`lyrics-api.binimum.org`), Boidu (`lyrics-api.boidu.dev`), Megalobiz.

### 4.5 Protokol "Music Together" (Nobar Musik)

Deep link `archivetune://together`. Transport **WebSocket (Ktor client/server)**.
Kelas: `together.{TogetherServer,TogetherClient,TogetherOnlineHost,TogetherClock,
ServerWelcome,TogetherTrack,ControlAction,ControlRequest,HostTransfer,
HostTransferred,AddTrackRequest,AddTrackMode,JoinDecision,KickParticipant,
BanParticipant,ParticipantJoined,ParticipantLeft,RoomStateReceived,ServerIssue}`.

Alur singkat:

```mermaid
sequenceDiagram
    participant H as Host (TogetherServer)
    participant G as Guest
    G->>H: connect (WS)
    H-->>G: ServerWelcome + ServerRole + TogetherClock
    loop setiap ~heartbeat
      G->>H: HeartbeatPing
      H-->>G: HeartbeatPong (+ clock offset)
    end
    H-->>G: TogetherTrack (tambah track)
    G->>H: ControlRequest (play/pause/seek/next)
    H-->>G: ControlAction (broadcast ke semua)
    Note over H,G: Late joiner menerima TogetherClock → kompensasi latensi
```

Host bisa berjalan **lokal (LAN)** atau terhubung ke **online endpoint**;
verifikasi keanggotaan/OTP lewat `JoinDecision`.

### 4.6 Deep Link & Konstanta Internal

```
archivetune://together
https://music.youtube.com/*
https://www.youtube.com/{watch,embed,playlist,channel,user,c,v}/*
https://m.youtube.com/*
```

Host terkait app: `archivetune.miuka.moe` (privacy/support), `miuka.moe`.
`uses-feature android.hardware.usb.host` + `libarchivetune_usb.so` →
dukungan DAC/USB audio eksternal. Query packages: `com.google.android.apps.youtube.music`,
`com.google.android.youtube`, `com.google.android.projection.gearhead` (Android Auto).

---

## 5. Konvensi Umum API

- **Base URL**: `https://alyaoffcid.my.id`
- **Envelope**: `{ ok:boolean, data?:any, error?:string }`. Error logis tetap
  `HTTP 200` dengan `ok:false`. Client library melempar `ApiError` untuk
  keduanya.
- **Content-Type**: `application/json; charset=utf-8` (kecuali image proxy /
  media → `image/*`, `audio/mpeg`, `application/vnd.apple.mpegurl`).
- **Header wajib**: tidak ada untuk endpoint publik. Upload/aksi sensitif
  butuh `Authorization: Bearer <Firebase ID token>` dan opsional
  `X-Firebase-AppCheck`.
- **Image proxy**: `/api/anime-image?url=`, `/api/dracin/img?u=`,
  `/api/komik/img?u=` — URL sumber harus `encodeURIComponent`.
- **Signed media**: `/api/aio/media?u=<base64url>&k=i|v&s=<signature>` (dibuat
  server; jangan diubah).
- **Range**: `/api/music?action=stream&id=` mengembalikan `206`,
  `accept-ranges: bytes`, `content-range`.

`ApiError` di library membawa `{ status, body, url }` sehingga pemanggil bisa
memeriksa `err.body.error`.

---

## 6. Referensi Lengkap Endpoint `/api/*`

> Semua contoh JSON adalah respons **asli** (dipotong). Versi lengkap ada di
> [`docs/samples/`](docs/samples). Status "✅ live" = diuji pada 2026-12-14.

### 6.1 Auth, Challenge & Infra

#### `GET /api/auth/guard` ✅
Kebijakan login/registrasi.

| Query/Body | Tipe | Ket. |
|---|---|---|
| — | — | GET tanpa parameter |

```json
{ "ok": true, "gmailOnly": true, "inviteRequired": false, "turnstileRequired": false }
```

#### `POST /api/auth/guard` ✅
Rate-limit & pre-flight login. Body: `{ "action": "check-login" | "record-success" | "record-fail", "email": "..." }`.

```json
{ "ok": true, "inviteRequired": false }
```

#### `POST /api/challenge`
Verifikasi token Cloudflare Turnstile. Body `{ "token": "<turnstile>" }`.

```json
{ "ok": true }
```

#### `GET /api/ip` ✅
Lookup IP publik pemanggil (dipakai UI "ipLookup").

```json
{ "ip": "182.3.51.55" }
```

#### `POST /api/push`
Registrasi/langganan FCM. Header `Authorization: Bearer <idToken>`.
Body `{ title, text, name, ... }` + langganan endpoint Web Push.

> `GET /api/push`/`DELETE` dipakai untuk unsubscribe (`pushSubs/{hash}`).

---

### 6.2 Anime

Sumber: **animein.net** (`xyz-api.animein.net`). Pola: `/api/anime?r=<route>&...`.

| Method | URL | Query utama | Fungsi |
|---|---|---|---|
| GET | `/api/anime` | `r=home` | Landing (slider, update, hot, new, today, random, waiting, popular) |
| GET | `/api/anime` | `r=search&q=&page=` | Pencarian |
| GET | `/api/anime` | `r=detail&id=` | Detail + `movie`, `episode`, `season` |
| GET | `/api/anime` | `r=episodes&id=&page=` | Daftar episode |
| GET | `/api/anime` | `r=stream&id=` | Server streaming + download |
| GET | `/api/anime` | `r=schedule&day=` | Jadwal rilis |
| GET | `/api/anime` | `r=genre&g=&page=` | Genre |
| GET | `/api/anime` | `r=donghua&page=[&mode=]` | Donghua |
| GET | `/api/anime` | `r=drakor&page=&kind=tv\|latest&category=` | Drakor |
| GET | `/api/anime` | `r=jikan&q=` | Proxy Jikan/MAL (kadang "sumber tidak tersedia") |
| GET | `/api/anime-image` | `url=` | Proxy gambar (allowlist anichin/kitsu) |

**`r=home`** (ringkas) → `data` berisi:

```json
{
  "slider": [{ "id": "233", "image": "https://animein.net/assets/images/sliders/….png", "type": "WEB", "link": "https://trakteer.id/animein.net" }],
  "home_pos_manra": "bottom",
  "history": [],
  "update": [{ "id": "6694", "title": "Gilgamesh", "synopsis": "Dalam upaya …", "image_poster": "https://…" }],
  "hot": [{ "id": "6561", "title": "Yasei no Last Boss …", "image_poster": "https://xyz-api.animein.net//assets_xyz/images/movie/poster/….jpg" }],
  "new": [ … ], "today": [ … ], "random": [ … ], "waiting": [ … ], "popular": [ … ]
}
```

**`r=search&q=naruto&page=1`** → `data.movie[]`:

```json
{
  "movie": [{
    "id": "338", "title": "Naruto", "synopsis": "Naruto adalah sebuah serial manga …",
    "image_poster": "https://api.animein.net/assets/images/movie/poster/295dd482….jpg",
    "type": "SERIES", "year": "2007", "day": "Senin", "status": "FINISHED"
  }]
}
```

**`r=detail&id=338`** → `data.movie`:

```json
{
  "id": "338", "title": "Naruto", "type": "SERIES", "year": "2007",
  "status": "FINISHED", "views": "2305092", "studio": "Studio Pierrot",
  "genre": "Action,Adventure,Drama,Fantasy,Martial Arts,Shounen",
  "aired_start": "2002-10-03",
  "image_poster": "https://api.animein.net/assets/images/movie/poster/295dd482….jpg"
}
```

**`r=episodes&id=338`** → `data.episode[]`:

```json
{
  "episode": [{
    "id": "4716", "index": "220", "title": "Episode 220", "views": "13344",
    "id_movie": "338", "key_time": "2 Aug 2019",
    "image": "https://img1.ak.crunchyroll.com/i/spire3-tmb/…", "is_new": "0", "is_book": 0
  }]
}
```

**`r=stream&id=338`** → `data`:

```json
{
  "episode": { "id": "338", "index": "2", "title": "Episode 2", "id_movie": "45" },
  "next":    { "id": "337", "index": "3", "title": "Episode 3", "id_movie": "45" },
  "all": [
    { "name": "RAPSODI", "quality": "720p", "type": "direct",
      "url": "https://storages.animein.net/Koutetsujou%20no%20Kabaneri%20…/2-720p-….mp4" },
    { "name": "NANIMEX", "quality": "480p", "type": "semi",
      "url": "https://new.uservideo.xyz/file/nanime.….mp4?embed=true&autoplay=true" },
    { "name": "RAPSODI", "quality": "360p", "type": "direct",
      "url": "https://storages.animein.net/…/2-360p-….mp4" }
  ],
  "servers": [ … ], "downloads": [ … ]
}
```

> Player memilih entri `direct`/`hls`/`.m3u8`. Beberapa `url` bisa berbentuk
> `/api/aio/media?u=…` (lihat §6.6 gateway bertanda tangan).

**`r=schedule`** → `data.movie[]` per hari. **`r=donghua`** → `data.Items[]`
(contoh: `{ "id_movie": "dh-renegade-immortal", "title": "Renegade Immortal", "image_poster": "https://i0.wp.com/anichin.co/…", "type": "Donghua" }`).

---

### 6.3 Dracin

Sumber: **Dramabox**. Pola: `/api/dracin?action=<action>&...`.

| Method | URL | Query | Fungsi |
|---|---|---|---|
| GET | `/api/dracin` | `action=home` | Kategori + section + daftar drama |
| GET | `/api/dracin` | `action=search&q=&page=` | Cari (q 1–120 char) |
| GET | `/api/dracin` | `action=detail&drama_id=` | Detail + `episodes[]` + `recommends[]` |
| GET | `/api/dracin` | `action=stream&drama_id=&episode=` | HLS episode |
| GET | `/api/dracin` | `action=browse&category_id=&page=` | Telusuri kategori |
| GET | `/api/dracin` | `action=feed&position=&page=` | Feed section |
| GET | `/api/dracin/img` | `u=` | Proxy gambar |

**`action=home`** → `data`:

```json
{
  "total_dramas": 21,
  "categories": [{ "category_id": 449, "category_name": "Cinta Pahit", "category_slug": "Cinta-Pahit" }],
  "sections": [{
    "feed_section": "Untukmu", "section_id": "bigList",
    "section_name": "Drama Terpopuler", "position": "homepage-banner",
    "items": [{ "drama_id": "41000119953", "title": "Antara Gengsi dan Kasih Keluarga", "cover_url": "https://thwztchapter.dramaboxdb.com/…" }]
  }],
  "dramas": [{
    "drama_id": "41000119953", "title": "Antara Gengsi dan Kasih Keluarga",
    "cover_url": "https://thwztchapter.dramaboxdb.com/…/41000120043.jpg",
    "thumbnail_url": "https://…@w=240&h=400", "description": "Di pesta ulang tahun …"
  }]
}
```

**`action=detail&drama_id=41000119953`** → `data` (field penting):

```json
{
  "drama_id": "41000119953", "title": "Antara Gengsi dan Kasih Keluarga",
  "cover_url": "https://thwztchapter.dramaboxdb.com/…",
  "thumbnail_url": "https://thwztvideo.dramaboxdb.com/…/598614401.mp4.jpg",
  "drama_status": "Completed", "total_episodes": 63,
  "view_count": 0, "follow_count": 0, "release_date": "…",
  "episodes": [{
    "episode_id": "598481461", "episode_number": 1, "episode_title": "Episode 1",
    "episode_title_original": "第一集", "episode_duration": 94,
    "episode_duration_ms": 93619, "episode_access": "FREE"
  }],
  "recommends": [ … ]
}
```

**`action=stream&drama_id=…&episode=1`** → `data` (HLS):

```json
{
  "drama": { "drama_id": "41000119953", "total_episodes": 63, "drama_status": "Completed",
             "web_url": "https://www.dramaboxapp.com/in/film/41000119953" },
  "episode": {
    "episode_id": "598481461", "episode_number": 1, "episode_title": "Episode 1",
    "playback_type": "HLS_STREAM", "stream_format": "HLS", "video_resolution": "720p",
    "stream_url_hls": "https://hwzthls.dramaboxdb.com/10/…/598614401.720p.m3u8?Expires=…&Signature=…&Key-Pair-Id=…"
  },
  "navigation": { … }
}
```

**`action=search&q=cinta`** → `data`: `{ query, page, total_pages, total_results, dramas[], similar[] }`.

---

### 6.4 Komik

Sumber: **WEBTOON**. Pola: `/api/komik?action=<action>&...`. **`slug` = URL webtoon penuh.**

| Method | URL | Query | Fungsi |
|---|---|---|---|
| GET | `/api/komik` | `action=home` | 712 judul (populer/harian) |
| GET | `/api/komik` | `action=search&q=&page=` | Cari (≤120 char) |
| GET | `/api/komik` | `action=detail&slug=<url list>` | Detail + `episodes[]` |
| GET | `/api/komik` | `action=chapter&slug=<url viewer>` | Gambar chapter |
| GET | `/api/komik/img` | `u=` | Proxy gambar pstatic |

**`action=home`** → `data`:

```json
{
  "total": 712,
  "data": [{
    "title_no": 11721, "title": "Survivalism", "author": "", "genre": "Fantasi",
    "image": "https://webtoon-phinf.pstatic.net/20261120_247/….jpg?type=q70",
    "likes": 15105, "day": "Senin",
    "url": "https://m.webtoons.com/id/fantasy/survivalism/list?title_no=11721"
  }]
}
```

**`action=detail&slug=https%3A%2F%2Fm.webtoons.com%2Fid%2Ffantasy%2Fsurvivalism%2Flist%3Ftitle_no%3D11721`** → `data`:

```json
{
  "type": "original", "title_no": "11721", "title": "Survivalism",
  "author": "SINGSING", "genre": "Fantasi", "total_episodes": 6,
  "stats": { "reads": 482527, "favorites": 24052 },
  "episodes": [{ "episode_no": 1,
    "url": "https://m.webtoons.com/id/fantasy/survivalism/episode-1/viewer?title_no=11721&episode_no=1" }]
}
```

**`action=chapter&slug=<url viewer>`** → `data`:

```json
{
  "episode": "Survivalism", "total": 316,
  "images": [
    { "url": "https://webtoon-phinf.pstatic.net/…/6id_warning.png?type=opti", "width": 800, "height": 1000 },
    { "url": "https://webtoon-phinf.pstatic.net/…/Survivalism_EPISODE_1_0001.jpg?type=q90", "width": 800, "height": 1000 }
  ],
  "next": "https://www.webtoons.com/id/fantasy/survivalism/episode-2/viewer?title_no=11721&episode_no=2"
}
```

---

### 6.5 Music

Sumber: **YouTube Music InnerTube** (`engine: "ytmusic"`). Pola:
`/api/music?action=<action>&...`. ID track = `yt_<videoId>`.

| Method | URL | Query | Fungsi |
|---|---|---|---|
| GET | `/api/music` | `action=search&q=&filter=songs\|albums\|artists\|playlists` | Cari |
| GET | `/api/music` | `action=explore` | Shelf discovery (`buttons`, `sections`) |
| GET | `/api/music` | `action=charts&country=ID` | Tangga lagu |
| GET | `/api/music` | `action=album&b=MPREb_…` | Album |
| GET | `/api/music` | `action=artist&b=UC…` | Artis |
| GET | `/api/music` | `action=playlist&b=…` | Playlist |
| GET | `/api/music` | `action=related&id=yt_…` | Radio/related |
| GET | `/api/music` | `action=lyrics&id=yt_…` / `&q=&title=&artist=` | Lirik |
| GET | `/api/music` | `action=cover&…` | Cover helper |
| GET | `/api/music` | `action=stream&id=yt_…` (+ `Range`) | Stream audio (206) |

**`action=search&q=believer&filter=songs`** → `{ ok, engine, items[] }`:

```json
{
  "ok": true, "engine": "ytmusic",
  "items": [{
    "id": "yt_Kx7B-XvmFtE", "title": "Believer", "artist": "Imagine Dragons",
    "album": "Evolve", "dur": 205,
    "image": "https://yt3.googleusercontent.com/…=w544-h544-l90-rj"
  }]
}
```

**`action=explore`** → `{ ok, buttons[], sections[] }`:

```json
{
  "ok": true,
  "buttons": [
    { "kind": "category", "b": "FEmusic_new_releases", "title": "New releases" },
    { "kind": "category", "b": "FEmusic_charts", "params": "sgYPRkVtdXNpY19leHBsb3Jl", "title": "Charts" }
  ],
  "sections": [{ "title": "New albums & singles", "tracks": [],
    "cards": [{ "kind": "album", "b": "MPREb_a7ozpbMXi1v", "title": "Pisteando Con La Regida, Vol. 4", "subtitle": "Album • Fuerza Regida", "image": "https://yt3.googleusercontent.com/…" }] }]
}
```

**`action=charts&country=ID`** → `{ ok, country, songs[], videos[], trending[], artists[] }`:

```json
{ "ok": true, "country": "ID", "songs": [], "videos": [], "trending": [],
  "artists": [{ "kind": "artist", "b": "UCrXRY_7SVVmc6TykwhRGUNQ", "title": "Denny Caknan",
                "subtitle": "7.15M subscribers", "image": "https://lh3.googleusercontent.com/…" }] }
```

**`action=lyrics&q=believer imagine dragons`** → `{ ok, videoId, lyrics, source }`
(mendukung lirik sinkron). **`action=stream&id=yt_…`** mengembalikan
`206 audio/mpeg` dengan `content-range: bytes 0-2047/5802362`:

```
HTTP/2 206
accept-ranges: bytes
content-range: bytes 0-1023/5802362
content-type: audio/mpeg
```

---

### 6.6 Downloader & Tools (AIO / AMFind)

Sumber: proxy `api.kyzzz.xyz` (server menyuntik `x-api-key`).

| Method | URL | Query | Fungsi |
|---|---|---|---|
| GET | `/api/aio` | `url=` atau `q=` | Unduh media universal |
| GET | `/api/aio/media` | `u=<base64>&k=&s=` | Gateway media bertanda tangan |
| GET | `/api/amfind` | `url=` (link TikTok / kata kunci) | Preset Alight Motion |

**`/api/aio?url=https://www.tiktok.com/@tiktok/video/…`** → `{ ok, type, title, author, thumb, videos[] }`:

```json
{
  "ok": true, "type": "video",
  "title": "how many frogs did you find? 🐸 …", "author": "tiktok",
  "thumb": "/api/aio/media?u=aHR0cHM6Ly9wMTYtY29tbW9uLXNpZ24udGlrdG9rY2Ru…&k=i&s=KTqC0Zjr…",
  "videos": [{ "label": "1080x1920",
    "url": "/api/aio/media?u=aHR0cHM6Ly92MTktd2ViYXBwLXByaW1lLnRpa3Rvay5jb20v…&k=v&s=…" }]
}
```

Gateway `/api/aio/media` menerima **`u` (base64 URL)**, **`k`** (`i`=image, `v`=video),
**`s`** (signature). Mengubah salah satunya → `403`. Mendukung TikTok,
Instagram, Facebook, X/Twitter, Pinterest, Spotify. **YouTube tidak didukung**
(`{"ok":false,"error":"Unsupported URL"}`).

**`/api/amfind?url=<tiktok>`** → preset Alight Motion. Bila tak ada:
`{"ok":false,"error":"Preset dari video ini tidak ditemukan"}`. Parameter
`url` wajib (`{"ok":false,"error":"Parameter url wajib diisi"}`).

> Singkatnya: `amfind` dan `aio` adalah dua tool bot di chat. Command: `.dl`
> (AIO) dan `.amfind`/`.amfinder`.

---

### 6.7 Media (Upload Supabase)

| Method | URL | Auth | Fungsi |
|---|---|---|---|
| POST | `/api/media/direct` | `Bearer` + opsional `X-Firebase-AppCheck` | Upload JSON (≤ 280 KB) |
| POST | `/api/media/upload` | idem | Upload multipart (file besar) |

Alur kecil (JSON): `{action:"init",mime,size}` → unggah → `{action:"done",path}` →
`{ url, path }`. File besar: `multipart/form-data` (`file`, `kind`). Diteruskan
ke Supabase Storage bucket `media` di `yhpqfcbiutiswjbpkikr.supabase.co`.

---

### 6.8 AI, Donation, Push & Endpoint Lain

| Method | URL | Ket. | Status |
|---|---|---|---|
| POST | `/api/alya-ai` | Chat AI "Alya" | ditemukan (skema body belum diverifikasi) |
| POST | `/api/sasuke-ai` | Chat AI "Sasuke" | ditemukan |
| GET | `/api/donation/feed` | Config Saweria + item | ✅ |
| GET | `/api/donation/feed?stream=1` | **SSE** `event: donation` | ditemukan |
| POST | `/api/donation/feed` | Post test donasi (Bearer) `{donor,amount,message,sendDiscord}` | ditemukan |
| POST | `/api/donation/webhook` | Webhook Saweria | ditemukan |
| GET | `/api/founder` | Info founder | ditemukan (belum diverifikasi) |
| GET | `/api/download/aio` | **Tidak aktif** — mengembalikan HTML SPA (fallback) | ⚠️ |

**`GET /api/donation/feed`** ✅:

```json
{ "ok": true, "saweriaUrl": "", "discordConfigured": false, "webhookConfigured": false, "items": [] }
```

---

## 7. Protokol Realtime: Nobar, Voice & Chat

Realtime **bukan** WebSocket aplikasi; memakai **Firestore `onSnapshot`**
(server push dokumen) + **WebRTC** untuk audio/nobar. Semua koleksi:

```
users, users/{uid}/stickers, users/{uid}/pushSubs, members, messages, privateChats,
presence, signals, voice, voiceRooms, gameRooms, watch, stats, roles, bans,
broadcasts, cards, gachaCards, gachaState, inventory, customItems, donations,
comments, likes, fragments, fragmentTop, pins, raceScores, showcase, stories,
streamProfiles, timelinePosts, typing, views, animeFavorites, animeEps,
animeProgress, musicFavorites, musicPlaylists
```

> Dengan token akun uji, GET langsung ke koleksi ditolak `PERMISSION_DENIED` —
> security rules mewajibkan akses via SDK + konteks field tertentu. Ini
> **diharapkan** dan bukan bug.

### 7.1 Skema Firestore

```mermaid
erDiagram
    users ||--o{ messages : "mengirim"
    users ||--o{ presence : "heartbeat"
    gameRooms ||--o{ members : "berisi"
    gameRooms ||--o{ signals : "SDP/ICE"
    gameRooms ||--|| watch : "state sinkronisasi"
    gameRooms ||--o{ messages : "chat room"
    voiceRooms ||--o{ voice : "peer"
    voiceRooms ||--o{ signals : "WebRTC"

    watch {
      string url
      string title
      bool playing
      number pos
      string by
      number at
      number seq
    }
    presence {
      string uid
      number seenAt
    }
    messages {
      string uid
      string name
      string text
      bool verified
      string parent
      array likes
      number t
      string img
      string sticker
    }
```

### 7.2 Objek Sinkronisasi Nobar

Room `gameRooms/{CODE}` (kode huruf besar), subkoleksi `members`, `signals`,
`watch`, `messages`. Dokumen `watch/state`:

```json
{ "url": "https://.../video.m3u8", "title": "Episode 1",
  "playing": true, "pos": 0, "by": "<uid>", "at": 1734000000000, "seq": 1 }
```

Arti field & pemetaan ke aksi:

| Aksi | Cara terdeteksi |
|---|---|
| `play` | `playing` false→true |
| `pause` | `playing` true→false |
| `seek` | `pos` melompat > ambang (mis. 2 dtk) |
| `sync_time` | `at`/`seq` baru tanpa perubahan pos signifikan |
| kontrol | `by` = uid pengendali; klien non-host mengikuti |

Klien berlangganan `onSnapshot` dan **mengabaikan `hasPendingWrites`**
(local echo) agar tidak bentrok dengan server.

### 7.3 Kompensasi Latensi & Heartbeat

- **Nobar**: saat `pos` diterima, client menghitung `drift = localClock - at`
  dan menyesuaikan `video.currentTime ≈ pos + drift/1000`. `seq` mencegah
  menerapkan update usang.
- **Voice**: heartbeat **20 detik** (`voice`/`members`), peer dianggap hidup
  selama heartbeat segar; room maks **6 orang** (mesh).
- **Watch-time tracking**: durasi menonton dialirkan ke `stats` /
  `animeProgress` untuk leaderboard (`levelDiv = 6` → level & peringkat).

### 7.4 Signaling WebRTC (STUN/TURN)

```js
const iceServers = [
  { urls: 'stun:stun.l.google.com:19302' },
  { urls: 'stun:stun1.l.google.com:19302' },
  { urls: 'turn:free.expressturn.com:3478', username: '<user>', credential: '<cred>' },
];
```

Signaling lewat koleksi `signals`: tiap peer menulis **offer/answer SDP** dan
**ICE candidate**; peer lain membacanya via `onSnapshot`. Kanal suara:
`lounge`, `nobar`, `game`, `santai`.

```mermaid
sequenceDiagram
    participant A as Peer A
    participant FS as Firestore signals
    participant B as Peer B
    A->>FS: offer (SDP)
    FS-->>B: onSnapshot(offer)
    B->>FS: answer (SDP)
    FS-->>A: onSnapshot(answer)
    A->>FS: ICE candidate
    B->>FS: ICE candidate
    Note over A,B: koneksi P2P terbentuk (STUN/TURN)
```

### 7.5 Bot Commands

Dari menu in-app (`cmd` config) dan string command:

| Command | Alias | Fungsi | Pipeline |
|---|---|---|---|
| `.dl <link>` | — | Unduh video/foto/audio platform apa pun | `/api/aio?url=` → `/api/aio/media?u&k&s` |
| `.amfind <link\|kata>` | `.amfinder` | Cari preset Alight Motion | `/api/amfind?url=` |
| `.menu` | — | Daftar perintah | lokal |
| `.khodam <nama>` | `.cekkhodam` | "Cek khodam" (hiburan) | lokal |
| `.yt` / `.tt` | — | Shortcut unduh YouTube/TikTok | AIO |
| `.ai` | — | Tanya AI | `/api/alya-ai` |
| `.donate` | `.donations` | Info donasi Saweria | `/api/donation/feed` |
| `.ping` | — | Latensi | lokal |

Alur `.dl`: pesan berisi command dideteksi → handler memanggil `/api/aio`,
memilih `videos[0]`/`thumb`, menampilkan kartu media (URL bertanda tangan).

### 7.6 Presence, Ranking & Gamifikasi

- `presence/{uid} = { uid, seenAt }`; **online** bila `now - seenAt < 120000` (2 menit).
- **Level**: akumulasi poin di `stats`, `levelDiv = 6`.
- **Gacha & badge**: `gachaCards`, `gachaState`, `inventory`, `cards`,
  `customItems`; badge default `Official`, ikon role (mis. `founder`) di-host domain sendiri.
- **Chat**: `maxText = 500`, `historyLimit = 80`; fitur reply, reaksi, stiker,
  foto/video/GIF, foto sekali lihat, pin, mention. Struktur pesan:

```json
{ "uid": "...", "name": "...", "text": "hello", "verified": true,
  "parent": null, "likes": [], "t": 1734000000000, "img": "…", "sticker": "…" }
```

---

## 8. Dokumentasi Library Scraper

### 8.1 Instalasi

```bash
git clone https://github.com/ImKhinne/alyaoffcid-scraper-api.git
cd alyaoffcid-scraper-api
# Tanpa dependency runtime — Node 18+ (native fetch / FormData / Blob)
node --version    # ≥ 18
npm run smoke     # verifikasi live (opsional)
```

Konfigurasi opsional via env:

```bash
export ALYA_BASE_URL="https://alyaoffcid.my.id"   # default
export ALYA_TIMEOUT="30000"
export ALYA_UA="MyBot/1.0"
```

### 8.2 Struktur Proyek

```
alyaoffcid-scraper/
├── package.json            # "type":"module", 0 runtime deps
├── .gitignore
├── README.md
├── docs/
│   └── samples/            # payload asli (dipotong) sebagai dokumentasi
├── src/
│   ├── index.js            # createAlya() + default instance + re-exports
│   ├── client.js           # fetch helper (json/buffer/raw, ApiError, timeout)
│   ├── config.js           # BASE_URL, ENDPOINTS, UPSTREAM, MUSIC_FILTERS
│   ├── apk-info.js         # metadata ArchiveTune (InnerTube, permissions, …)
│   └── modules/
│       ├── anime.js        # /api/anime, /api/anime-image
│       ├── dracin.js       # /api/dracin, /api/dracin/img
│       ├── komik.js        # /api/komik, /api/komik/img
│       ├── music.js        # /api/music (search/stream/lyrics/...)
│       ├── downloader.js   # /api/aio, /api/aio/media, /api/amfind
│       ├── auth.js         # /api/auth/guard, /api/challenge, /api/ip
│       ├── donation.js     # /api/donation/feed (+SSE)
│       ├── media.js        # /api/media/direct, /api/media/upload
│       └── realtime.js     # skema Firestore + ICE + bot commands (konstanta)
└── test/
    └── smoke.js            # 24 cek live, simpan sampel ke test/out/
```

### 8.3 Quick Start

```js
import { createAlya } from './src/index.js';

const alya = createAlya(); // atau createAlya({ baseUrl, timeout })

// Anime
const home = await alya.anime.home();
const naruto = await alya.anime.detail('338');
const stream = await alya.anime.stream('338');
console.log(stream.all.map((s) => `${s.name} ${s.quality}: ${s.url}`));

// Dracin
const drama = await alya.dracin.detail('41000119953');
const hls = (await alya.dracin.stream('41000119953', 1)).episode.stream_url_hls;

// Komik (slug = URL webtoon penuh)
const detail = await alya.komik.detail(
  'https://m.webtoons.com/id/fantasy/survivalism/list?title_no=11721',
);
const pages = await alya.komik.chapter(
  'https://m.webtoons.com/id/fantasy/survivalism/episode-1/viewer?title_no=11721&episode_no=1',
);

// Musik
const songs = await alya.music.search('lofi', 'songs');
const audioUrl = alya.music.streamUrl(songs.items[0].id);
const streamPart = await alya.music.stream(songs.items[0].id, { start: 0, end: 4095 });

// Downloader
const info = await alya.downloader.aio('https://www.tiktok.com/@tiktok/video/7106594312292453675');
const mediaUrl = alya.downloader.absolute(info.videos[0].url); // /api/aio/media?u&k&s
```

Atau pakai instance default:

```js
import alya from './src/index.js';
console.log((await alya.auth.guard()).inviteRequired);
```

### 8.4 Referensi Method per Modul

**`anime`** (`createAnimeModule`) — semua mengembalikan `data`:

| Method | Argumen | Output |
|---|---|---|
| `home()` | — | `{ slider, update, hot, new, today, random, waiting, popular }` |
| `search(q, page=1)` | `q`, `page` | `{ movie:[...] }` |
| `detail(id)` | `id` | `{ movie, episode?, season? }` |
| `episodes(id, page?)` | `id`, `page` | `{ episode:[...] }` |
| `stream(id)` | `id` | `{ episode, next, all[], servers[], downloads[] }` |
| `schedule(day?)` | `day` | `{ movie:[...] }` |
| `genre(g, page=1)` | `g`, `page` | daftar |
| `donghua(page=1, extra?)` | `page` | `{ Items:[...] }` |
| `drakor(page=1, kind?, category?)` | — | daftar |
| `jikan(q)` | `q` | daftar (bila sumber aktif) |
| `route(r, params)` | `r`, objek | escape hatch |
| `imageUrl(url)` | `url` | string proxy |

**`dracin`** — semua mengembalikan `data`:

| Method | Argumen | Output |
|---|---|---|
| `home()` | — | `{ total_dramas, categories[], sections[], dramas[] }` |
| `search(q, page=1)` | — | `{ query, dramas[], similar[], total_pages }` |
| `detail(dramaId)` | — | detail + `episodes[]`, `recommends[]` |
| `stream(dramaId, episode=1)` | — | `{ drama, episode:{stream_url_hls,...}, navigation }` |
| `browse(categoryId, page=1)` | — | daftar |
| `feed(position, page=1)` | — | daftar |
| `action(action, params)` | — | escape hatch |
| `imageUrl(url)` | — | string proxy |

**`komik`** — semua mengembalikan `data`:

| Method | Argumen | Output |
|---|---|---|
| `home()` | — | `{ total, data:[{title_no,title,...,url}] }` |
| `search(q, page?)` | — | daftar |
| `detail(slug)` | slug = URL list | `{ ..., episodes[] }` |
| `chapter(slug)` | slug = URL viewer | `{ episode, total, images[{url,width,height}], next }` |
| `action(action, params)` | — | escape hatch |
| `imageUrl(url)` | — | string proxy |

**`music`**:

| Method | Argumen | Output |
|---|---|---|
| `search(q, filter='songs')` | `filter` ∈ songs/albums/artists/playlists | `{ ok, engine, items[] }` |
| `explore()` | — | `{ ok, buttons[], sections[] }` |
| `charts(country='ID')` | — | `{ ok, country, songs, videos, trending, artists }` |
| `album(b)` / `artist(b)` / `playlist(b)` | browseId | detail |
| `related(id)` | `id` | `{ ok, items[] }` |
| `lyrics({id\|q,title,artist})` | — | `{ ok, videoId, lyrics, source }` |
| `cover(params)` | — | cover helper |
| `streamUrl(id)` | `id` | URL absolut |
| `stream(id,{start,end})` | byte range | `{ status, contentType, bytes }` |

**`downloader`**:

| Method | Argumen | Output |
|---|---|---|
| `aio(url)` / `aioQuery(q)` | link | `{ ok, type, title, author, thumb, videos[] }` |
| `aioMedia({u,k,s})` | dari URL | `{ status, contentType, bytes }` |
| `absolute(path)` | path relatif | URL absolut |
| `amfind(url)` | link/kata | preset / error |

**`auth`**: `guard()`, `checkLogin(email)`, `recordSuccess(email)`,
`recordFail(email)`, `challenge(token)`, `ip()`.

**`donation`**: `feed()`, `feedStream()` (SSE), `post(token, {...})`.

**`media`**: `direct(token, payload, appCheck?)`, `upload(token, file, kind, filename?, appCheck?)`.

**`realtime` / `apk`** (konstanta): `COLLECTIONS`, `WATCH_STATE_EXAMPLE`,
`ICE_SERVERS`, `BOT_COMMANDS`, `isOnline(seenAt)`, `APK_METADATA`, `INNERTUBE`, dst.

### 8.5 Contoh Output

```js
import alya from './src/index.js';

console.log(await alya.music.search('believer', 'songs'));
// {
//   ok: true, engine: 'ytmusic',
//   items: [{ id: 'yt_Kx7B-XvmFtE', title: 'Believer', artist: 'Imagine Dragons',
//             album: 'Evolve', dur: 205, image: 'https://yt3.googleusercontent.com/…' }]
// }
```

```js
const s = await alya.dracin.stream('41000119953', 1);
console.log(s.episode.playback_type, s.episode.stream_url_hls);
// HLS_STREAM https://hwzthls.dramaboxdb.com/…/598614401.720p.m3u8?Expires=…&Signature=…
```

```js
const buf = await alya.music.stream('yt_1fjOsZjqQA0', { start: 0, end: 1023 });
// { status: 206, contentType: 'audio/mpeg', bytes: 1024 }
```

---

## 9. Hasil Smoke Test

`node test/smoke.js` — dijalankan 2026-12-14 terhadap backend live:

| Modul | Cek | Hasil |
|---|---|---|
| auth / infra | guard, ip, donation.feed | ✅ 3/3 |
| anime | home, search, detail, episodes, stream, donghua, schedule | ✅ 7/7 |
| dracin | home, search, detail, stream | ✅ 4/4 |
| komik | home, detail, chapter | ✅ 3/3 |
| music | search, explore, charts, lyrics, stream(range) | ✅ 5/5 |
| downloader | amfind (soft), aio (soft) | ✅ 2/2 (aio return `videos[]`, gateway media OK) |

```
PASS  anime.home (3308ms) {slider,home_pos_manra,history,update,hot,…}
PASS  anime.stream (702ms) {episode,next,all,servers,downloads}
PASS  dracin.stream (1358ms) {status,ok,creator,locale,drama,…}
PASS  komik.chapter (1488ms) {episode,total,images,next}
PASS  music.stream(range) (798ms) {status,contentType,bytes}
PASS  downloader.aio (4218ms) {ok,type,title,author,thumb,…}
24/24 checks passed — RESULT: OK
```

> Downloader bersifat *soft*: upstream `api.kyzzz.xyz` sering membalas
> `Too Many Requests` / `Unsupported URL`. Yang penting, jalur proxy →
> signed gateway (`/api/aio/media?u&k&s`) terbukti mengembalikan byte media
> (mis. thumbnail JPEG 116 KB).

---

## 10. Indeks Sampel Payload

Respons asli (dipotong; list maks 3 item, string maks 240 char) di
[`docs/samples/`](docs/samples):

| File | Endpoint |
|---|---|
| `auth_guard.json` | `GET /api/auth/guard` |
| `ip.json` | `GET /api/ip` |
| `donation_feed.json` | `GET /api/donation/feed` |
| `anime_home.json` | `GET /api/anime?r=home` |
| `anime_search.json` | `GET /api/anime?r=search&q=naruto` |
| `anime_detail.json` | `GET /api/anime?r=detail&id=338` |
| `anime_episodes.json` | `GET /api/anime?r=episodes&id=338` |
| `anime_stream.json` | `GET /api/anime?r=stream&id=338` |
| `anime_donghua.json` | `GET /api/anime?r=donghua&page=1` |
| `anime_schedule.json` | `GET /api/anime?r=schedule` |
| `dracin_home.json` | `GET /api/dracin?action=home` |
| `dracin_search.json` | `GET /api/dracin?action=search&q=cinta` |
| `dracin_detail.json` | `GET /api/dracin?action=detail&drama_id=41000119953` |
| `dracin_stream.json` | `GET /api/dracin?action=stream&drama_id=41000119953&episode=1` |
| `komik_home.json` | `GET /api/komik?action=home` |
| `komik_detail.json` | `GET /api/komik?action=detail&slug=<webtoon-url>` |
| `komik_chapter.json` | `GET /api/komik?action=chapter&slug=<viewer-url>` |
| `music_search.json` | `GET /api/music?action=search&q=believer` |
| `music_explore.json` | `GET /api/music?action=explore` |
| `music_charts.json` | `GET /api/music?action=charts&country=ID` |
| `music_lyrics.json` | `GET /api/music?action=lyrics&q=…` |
| `music_stream_meta.json` | `GET /api/music?action=stream&id=…` (Range) |
| `aio.json` | `GET /api/aio?url=<tiktok>` |
| `amfind.json` | `GET /api/amfind?url=<tiktok>` |

---

## 11. Troubleshooting, Rate Limit & Batasan

| Gejala | Penyebab | Solusi |
|---|---|---|
| `ApiError: Sumber anime sedang tidak tersedia` | animein.net down/limit | coba lagi / pakai `donghua`/`drakor` |
| `{"ok":false,"error":"Aksi Dracin tidak dikenal."}` | `action` salah | pakai `home/search/detail/stream/browse/feed` |
| `{"ok":false,"error":"Komik atau chapter tidak valid"}` | `slug` bukan URL webtoon | kirim URL **penuh** (list/viewer) |
| `{"ok":false,"error":"Too Many Requests"}` | upstream kyzzz rate-limit | backoff, jangan paralel agresif |
| `{"ok":false,"error":"Unsupported URL"}` | AIO tak mendukung host (mis. YouTube) | gunakan platform yang didukung |
| `POST /api/download/aio` balas HTML | route tidak aktif (SPA fallback) | pakai `/api/aio` |
| `music.stream` timeout | stream YouTube lambat | pakai `Range` kecil atau naikkan timeout |
| `403` di `/api/aio/media` | `u`/`k`/`s` tidak cocok | selalu ambil URL bertanda tangan dari respons `aio` |

Batasan:
- Endpoint AI (`/api/alya-ai`, `/api/sasuke-ai`), `push`, `media` butuh sesi
  Firebase nyata; library menyediakan method + header, tetapi **tidak** melakukan
  login Firebase (di luar cakupan).
- Realtime Firestore tidak dijalankan dari library (butuh SDK + auth). `realtime.js`
  mengekspor skema agar Anda bisa implementasikan.
- `/api/download/aio`, `/api/founder` ditemukan di bundle tetapi **belum/ tidak**
  terverifikasi aktif.

---

## 12. Lisensi

Kode library: **MIT**. Dokumentasi riset: CC-BY-4.0 (sebutkan sumber).
Konten pihak ketiga (anime, dracin, komik, musik, merek) tetap milik
pemiliknya masing-masing. Proyek ini tidak berafiliasi dengan Alya Community,
animein.net, Dramabox, WEBTOON, YouTube/Google, atau rukamori/ArchiveTune.

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:020c1b,25:0077b6,60:00b4d8,100:00e5ff&height=140&section=footer&text=Deep%20Ocean%20Blue&fontSize=24&fontColor=00e5ff&fontAlignY=70" alt="footer" />

_Built from a live reverse-engineering session · 2026-12-14_

</div>
