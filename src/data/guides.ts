import type { LocaleCode } from '../i18n/locales';

export type GuideCategory = 'mirroring' | 'tv-cast' | 'camera' | 'setup' | 'compare';

export interface GuideSpecItem {
  label: string;
  value: string;
}

export interface GuideStep {
  title: string;
  body: string;
}

export interface GuideFaq {
  q: string;
  a: string;
}

export interface GuideItem {
  slug: string;
  category: GuideCategory;
  badge: string;
  shortTitle: string;
  title: string;
  excerpt: string;
  readTime: string;
  specPill: string;
  specs: GuideSpecItem[];
  steps: GuideStep[];
  checklist: string[];
  faqs: GuideFaq[];
}

interface LocalizedGuideOverride {
  badge?: string;
  shortTitle?: string;
  title?: string;
  excerpt?: string;
  steps?: GuideStep[];
  checklist?: string[];
  faqs?: GuideFaq[];
}

export const GUIDE_SLUGS = [
  'mirror-iphone-to-pc-browser',
  'mirror-iphone-to-mac-browser',
  'cast-iphone-to-smart-tv-browser',
  'dlna-cast-iphone-to-samsung-lg-tv',
  'airplay-2-iphone-to-apple-tv',
  'live-camera-stream-iphone-to-screen',
  'cast-local-videos-photos-iphone-tv',
  'remote-quality-control-1080p-720p',
  'fix-iphone-screen-mirroring-lag',
  'same-wifi-bonjour-airplayx-local',
  'airplayx-vs-airplay-vs-dlna',
  'private-local-wifi-screen-mirroring',
] as const;

export type GuideSlug = (typeof GUIDE_SLUGS)[number];

const EN_GUIDES: GuideItem[] = [
  {
    slug: 'mirror-iphone-to-pc-browser',
    category: 'mirroring',
    badge: 'Mirroring • Windows PC',
    shortTitle: 'iPhone to PC Browser',
    title: 'Mirror iPhone to Windows PC Browser Without Installing Software',
    excerpt:
      'Use AirPlayX’s built-in WebRTC engine to mirror your iPhone or iPad screen to Chrome or Edge on Windows at up to 60 FPS — no desktop client needed.',
    readTime: '3 min read',
    specPill: 'WebRTC • Up to 60 FPS',
    specs: [
      { label: 'Receiver App', value: 'None (Chrome / Edge)' },
      { label: 'Frame Rate', value: 'Up to 60 FPS' },
      { label: 'Connection', value: 'Local Wi-Fi (IP / QR)' },
      { label: 'Quality Modes', value: '1080p / 720p / 540p' },
    ],
    steps: [
      {
        title: 'Connect iPhone and Windows PC to the same Wi-Fi',
        body: 'Make sure both devices are on the same local router network. Avoid guest Wi-Fi networks with client isolation enabled.',
      },
      {
        title: 'Start WebRTC Mirroring in AirPlayX',
        body: 'Open AirPlayX on your iPhone or iPad and tap Start WebRTC Mirroring. The app starts a local HTTP and WebSocket signaling server on your device.',
      },
      {
        title: 'Open the local URL in Chrome or Edge on your PC',
        body: 'Type the displayed local IP address (or scan the QR code if using a tablet/laptop) into Chrome or Edge. The browser will show "Signaling Connected".',
      },
      {
        title: 'Start iOS Screen Broadcast to AirPlayXExtension',
        body: 'Open iOS Control Center, long-press Screen Recording, choose AirPlayXExtension, and tap Start Broadcast. Your iPhone screen appears in the PC browser within seconds.',
      },
    ],
    checklist: [
      'Allow Local Network permission for AirPlayX in iOS Settings.',
      'Use 5 GHz Wi-Fi or wired Ethernet on the PC for the lowest latency.',
      'Click 1080p / 720p / 540p in the browser top bar to match your Wi-Fi speed.',
    ],
    faqs: [
      {
        q: 'Do I need to install Bonjour or any Windows driver?',
        a: 'No. Simply type the local IP address shown in AirPlayX into Chrome or Edge on Windows. No receiver software or driver is required.',
      },
      {
        q: 'Does it work over USB or only Wi-Fi?',
        a: 'AirPlayX streams over your local Wi-Fi network via WebRTC, keeping setup completely wireless.',
      },
    ],
  },
  {
    slug: 'mirror-iphone-to-mac-browser',
    category: 'mirroring',
    badge: 'Mirroring • macOS',
    shortTitle: 'iPhone to Mac Browser',
    title: 'Mirror iPhone to Mac via Safari or Chrome Over Wi-Fi',
    excerpt:
      'Mirror your iPhone screen to any Mac browser or use native AirPlay 2 — ideal for demos, app testing, and sharing without cables.',
    readTime: '3 min read',
    specPill: 'Safari / Chrome • AirPlay 2',
    specs: [
      { label: 'Browsers', value: 'Safari, Chrome, Edge' },
      { label: 'Bonjour URL', value: 'http://airplayx.local' },
      { label: 'Native Option', value: 'Apple AirPlay 2' },
      { label: 'Latency', value: 'Ultra-low local WebRTC' },
    ],
    steps: [
      {
        title: 'Launch AirPlayX on iPhone',
        body: 'Start WebRTC Mirroring in AirPlayX while both your iPhone and Mac are connected to the same Wi-Fi network.',
      },
      {
        title: 'Open http://airplayx.local on your Mac',
        body: 'In Safari or Chrome on macOS, visit http://airplayx.local or enter the IP shown in AirPlayX.',
      },
      {
        title: 'Begin ReplayKit Broadcast',
        body: 'Long-press Screen Recording in iOS Control Center, select AirPlayXExtension, and tap Start Broadcast.',
      },
      {
        title: 'Switch quality or go full screen',
        body: 'Use the browser overlay controls to switch resolution or enter full-screen presentation mode. The bar auto-hides after 3 seconds.',
      },
    ],
    checklist: [
      'Both iPhone and Mac are on the same local Wi-Fi.',
      'For native macOS AirPlay Receiver, you can also tap the AirPlay icon in AirPlayX.',
    ],
    faqs: [
      {
        q: 'Why use browser mirroring on Mac when macOS has AirPlay?',
        a: 'Browser mirroring works on older Macs that do not support AirPlay Receiver, and lets you switch 1080p/720p/540p or push local media directly into a browser tab.',
      },
    ],
  },
  {
    slug: 'cast-iphone-to-smart-tv-browser',
    category: 'tv-cast',
    badge: 'Smart TV • Browser',
    shortTitle: 'Smart TV Browser Cast',
    title: 'Cast iPhone to Any Smart TV Browser with airplayx.local',
    excerpt:
      'No AirPlay on your TV? Open http://airplayx.local in your Smart TV’s built-in web browser to mirror your iPhone screen wirelessly.',
    readTime: '3 min read',
    specPill: 'Bonjour • airplayx.local',
    specs: [
      { label: 'TV Address', value: 'http://airplayx.local' },
      { label: 'Receiver App', value: 'TV Built-in Browser' },
      { label: 'Remote Control', value: '1080p / 720p / 540p' },
      { label: 'Port Fallback', value: 'Port 80 or 8080' },
    ],
    steps: [
      {
        title: 'Start AirPlayX WebRTC Mirroring',
        body: 'Tap Start WebRTC Mirroring on your iPhone. AirPlayX registers the Bonjour hostname airplayx.local on your Wi-Fi.',
      },
      {
        title: 'Open your Smart TV’s web browser',
        body: 'Launch the built-in browser on Samsung, LG, Sony, TCL, or Android TV.',
      },
      {
        title: 'Type http://airplayx.local',
        body: 'Instead of typing numeric IP addresses with a TV remote, enter http://airplayx.local (or the IP + port if your TV does not resolve .local).',
      },
      {
        title: 'Start Screen Broadcast on iPhone',
        body: 'Open Control Center, long-press Screen Recording, and select AirPlayXExtension to mirror straight to the TV.',
      },
    ],
    checklist: [
      'Ensure your TV browser supports WebRTC (modern Tizen, webOS, and Android TV browsers do).',
      'If .local does not resolve on your TV, use the numeric IP address shown in AirPlayX.',
    ],
    faqs: [
      {
        q: 'What if my TV browser cannot resolve airplayx.local?',
        a: 'Some Android TV browsers do not support mDNS (.local). Simply enter the numeric http://192.168.x.x address displayed on your iPhone screen.',
      },
    ],
  },
  {
    slug: 'dlna-cast-iphone-to-samsung-lg-tv',
    category: 'tv-cast',
    badge: 'Smart TV • DLNA',
    shortTitle: 'DLNA to Samsung & LG TV',
    title: 'Cast iPhone Videos & Photos to Samsung, LG & Xiaomi TVs (DLNA)',
    excerpt:
      'AirPlayX scans your local Wi-Fi with UDP SSDP to discover compatible DLNA Smart TVs and push photos, videos, and local files directly.',
    readTime: '3 min read',
    specPill: 'DLNA / UPnP • Local Network',
    specs: [
      { label: 'Discovery', value: 'UDP SSDP Multicast' },
      { label: 'Control', value: 'HTTP / SOAP' },
      { label: 'Supported TVs', value: 'Samsung, LG, Xiaomi, Hisense, TCL' },
      { label: 'Streaming', value: 'Direct local HTTP' },
    ],
    steps: [
      {
        title: 'Turn on your Smart TV on the same Wi-Fi',
        body: 'Ensure your DLNA-compatible TV is powered on and connected to the same router as your iPhone.',
      },
      {
        title: 'Select a local video, photo, or file in AirPlayX',
        body: 'Pick media from your Photos library or Files app. AirPlayX mounts it on your phone’s local HTTP server.',
      },
      {
        title: 'Tap Push Media to TV (DLNA)',
        body: 'AirPlayX scans the local network and lists discovered DLNA renderers by TV name.',
      },
      {
        title: 'Tap your TV to start playback',
        body: 'Your TV switches to the media player and streams directly from your iPhone at full local Wi-Fi speed.',
      },
    ],
    checklist: [
      'Enable DLNA / Screen Share / AllShare on your TV if it is turned off in TV settings.',
      'Check that your router does not block SSDP multicast traffic.',
    ],
    faqs: [
      {
        q: 'Does DLNA work for live screen mirroring?',
        a: 'DLNA is designed for casting video, audio, and photo files. For live screen mirroring, use AirPlayX’s WebRTC Browser Mirroring or Apple AirPlay 2.',
      },
    ],
  },
  {
    slug: 'airplay-2-iphone-to-apple-tv',
    category: 'tv-cast',
    badge: 'Apple Ecosystem • AirPlay 2',
    shortTitle: 'Native AirPlay 2 Cast',
    title: 'Native AirPlay 2 Casting from iPhone to Apple TV & AirPlay TVs',
    excerpt:
      'Use AirPlayX’s built-in system AirPlay 2 route picker to cast media to Apple TV, HomePod, Mac, or AirPlay 2-certified Smart TVs.',
    readTime: '2 min read',
    specPill: 'AirPlay 2 • AVRoutePickerView',
    specs: [
      { label: 'Protocol', value: 'Apple AirPlay 2' },
      { label: 'Targets', value: 'Apple TV, Mac, AirPlay TVs' },
      { label: 'Audio', value: 'Synced native audio' },
      { label: 'Setup', value: '1-tap system picker' },
    ],
    steps: [
      {
        title: 'Connect to the same Wi-Fi as your Apple TV',
        body: 'Ensure your iPhone and Apple TV (or AirPlay 2 TV) are on the same local network.',
      },
      {
        title: 'Tap the AirPlay icon in AirPlayX',
        body: 'In the top bar of AirPlayX, tap the native AirPlay button to open iOS’s official device picker.',
      },
      {
        title: 'Choose your Apple TV or AirPlay 2 display',
        body: 'Select your target device and enjoy native Apple-ecosystem playback.',
      },
    ],
    checklist: [
      'AirPlay is enabled on your Apple TV or AirPlay 2-compatible TV.',
      'Bluetooth and Local Network permissions are enabled on iPhone.',
    ],
    faqs: [
      {
        q: 'When should I use AirPlay 2 vs WebRTC Browser Mirroring?',
        a: 'Use AirPlay 2 when casting to an Apple TV or AirPlay 2 TV. Use WebRTC Browser Mirroring when casting to Windows PCs, Linux, Chromebooks, or TVs without AirPlay.',
      },
    ],
  },
  {
    slug: 'live-camera-stream-iphone-to-screen',
    category: 'camera',
    badge: 'Live Camera • Teaching & Demos',
    shortTitle: 'Live Camera to Big Screen',
    title: 'Stream iPhone Live Camera to a Big Screen for Teaching & Demos',
    excerpt:
      'Turn your iPhone into a wireless document camera or demo cam. Stream live camera video to any browser on a projector or TV with remote shutter controls.',
    readTime: '3 min read',
    specPill: 'Live Camera • Remote Shutter',
    specs: [
      { label: 'Use Cases', value: 'Teaching, Product Demos, Docs' },
      { label: 'Receiver', value: 'Any Browser / Projector' },
      { label: 'Controls', value: 'Remote Photo & Recording' },
      { label: 'Free Quota', value: '3 shots/day (Unlimited in Pro)' },
    ],
    steps: [
      {
        title: 'Open Live Camera in AirPlayX',
        body: 'Choose Live Camera mode in AirPlayX to start streaming your iPhone’s front or rear camera over local Wi-Fi.',
      },
      {
        title: 'Open the viewer page on your classroom or meeting screen',
        body: 'Scan the QR code or open http://airplayx.local in the browser connected to your projector or large monitor.',
      },
      {
        title: 'Position your iPhone over the subject',
        body: 'Mount your iPhone on a stand to show physical products, handwritten notes, science experiments, or artwork in real time.',
      },
      {
        title: 'Trigger remote capture when needed',
        body: 'Use the remote shutter or recording controls to save high-resolution snapshots directly during your presentation.',
      },
    ],
    checklist: [
      'Grant Camera and Microphone permissions to AirPlayX when prompted.',
      'Ensure good lighting on the object or document you are demonstrating.',
    ],
    faqs: [
      {
        q: 'Can I use the rear ultra-wide or main camera for sharper text?',
        a: 'Yes, AirPlayX uses your iPhone’s high-resolution camera feed for crisp document and product demonstrations.',
      },
    ],
  },
  {
    slug: 'cast-local-videos-photos-iphone-tv',
    category: 'camera',
    badge: 'Media Server • Photos & 4K',
    shortTitle: 'Local Media & 4K Cast',
    title: 'Turn Your iPhone Into a Local Media Server for Photos & 4K Videos',
    excerpt:
      'Cast local photos, Live Photos, and 4K videos from your iPhone to Smart TVs or connected browsers with double-buffered streaming and zero cloud compression.',
    readTime: '3 min read',
    specPill: 'Double Buffering • Original Quality',
    specs: [
      { label: 'Media Types', value: 'Videos, Photos, Live Photos, Files' },
      { label: 'Buffering', value: 'Async Double-Buffering' },
      { label: 'Targets', value: 'DLNA TVs & Connected Browsers' },
      { label: 'Compression', value: 'None (Original File)' },
    ],
    steps: [
      {
        title: 'Start the local AirPlayX server',
        body: 'Ensure the local engine is running in AirPlayX so your iPhone can serve media over your Wi-Fi.',
      },
      {
        title: 'Pick a video, photo, or file',
        body: 'Tap Select Local Video or Media Cast to choose a clip from your Photos library or Files.',
      },
      {
        title: 'Choose your Smart TV or All Connected Web Browsers',
        body: 'Send the stream to a discovered DLNA TV, or push it directly to any browser already watching your mirror session.',
      },
    ],
    checklist: [
      'Check that your TV supports the video codec (MP4/H.264 is universally supported; HEVC depends on TV model).',
      'Keep AirPlayX open in the foreground or active while streaming large local files.',
    ],
    faqs: [
      {
        q: 'What does "All Connected Web Browsers" do?',
        a: 'If friends or colleagues are viewing your WebRTC browser mirror, pushing a local video switches their browser directly to native hardware-decoded playback of your file.',
      },
    ],
  },
  {
    slug: 'remote-quality-control-1080p-720p',
    category: 'mirroring',
    badge: 'Quality • Adaptive Bitrate',
    shortTitle: '1080p / 720p / 540p Control',
    title: 'Switch 1080p, 720p & 540p Mirroring Quality From Your Browser',
    excerpt:
      'Adjust resolution and bitrate directly from the receiving browser bar without restarting your iPhone screen broadcast.',
    readTime: '2 min read',
    specPill: 'WebSocket Control • Live Switch',
    specs: [
      { label: 'Presets', value: 'HD 1080p / SD 720p / Smooth 540p' },
      { label: 'Signaling', value: 'Local WebSocket' },
      { label: 'Reconnection', value: 'Zero interruption' },
      { label: 'HUD', value: 'Auto-hides after 3s' },
    ],
    steps: [
      {
        title: 'Move mouse or tap the browser screen',
        body: 'The floating control bar at the top of the AirPlayX receiver web page appears when you move the cursor or tap.',
      },
      {
        title: 'Click HD, SD, or Smooth',
        body: 'The browser sends a WebSocket command to your iPhone, and VideoToolbox reconfigures the hardware encoder on the fly.',
      },
      {
        title: 'Enjoy clean full-screen viewing',
        body: 'After 3 seconds of inactivity, the control bar fades out automatically for an unobstructed view.',
      },
    ],
    checklist: [
      'Use 1080p for presentations, text, and spreadsheets on 5 GHz Wi-Fi.',
      'Use 540p Smooth mode on crowded 2.4 GHz Wi-Fi for the lowest latency.',
    ],
    faqs: [
      {
        q: 'Does changing quality disconnect the stream?',
        a: 'No. AirPlayX dynamically updates the VideoToolbox encoder bitrate and resolution without dropping the WebRTC session.',
      },
    ],
  },
  {
    slug: 'fix-iphone-screen-mirroring-lag',
    category: 'setup',
    badge: 'Troubleshooting • Performance',
    shortTitle: 'Fix Mirroring Lag',
    title: 'How to Reduce Lag & Stutter in Wireless Screen Mirroring',
    excerpt:
      'Practical Wi-Fi and iOS settings to get smooth 60 FPS wireless mirroring with minimal latency.',
    readTime: '3 min read',
    specPill: '5 GHz Wi-Fi • 60 FPS Tips',
    specs: [
      { label: 'Recommended Band', value: '5 GHz or Wi-Fi 6' },
      { label: 'Fallback Quality', value: '720p / 540p Smooth' },
      { label: 'Power Mode', value: 'Disable Low Power Mode' },
      { label: 'Router Setting', value: 'Disable AP Isolation' },
    ],
    steps: [
      {
        title: 'Switch both devices to 5 GHz Wi-Fi',
        body: '2.4 GHz Wi-Fi has limited bandwidth and heavy interference. Connecting both iPhone and receiver to 5 GHz dramatically cuts latency.',
      },
      {
        title: 'Turn off Low Power Mode on iPhone',
        body: 'iOS Low Power Mode throttles hardware video encoding and background networking. Disable it during mirroring.',
      },
      {
        title: 'Lower resolution to 720p or 540p in the browser',
        body: 'If your router is far away, switching from 1080p to 720p or 540p keeps frame rate smooth without buffering.',
      },
    ],
    checklist: [
      'Keep your iPhone and receiver within reasonable range of the Wi-Fi router.',
      'Pause heavy downloads or cloud backups on the same network while presenting.',
    ],
    faqs: [
      {
        q: 'Why does mirroring freeze when I lock my iPhone?',
        a: 'iOS pauses ReplayKit screen capture when the device locks. Keep your screen awake during active mirroring sessions.',
      },
    ],
  },
  {
    slug: 'same-wifi-bonjour-airplayx-local',
    category: 'setup',
    badge: 'Networking • Bonjour mDNS',
    shortTitle: 'How airplayx.local Works',
    title: 'How airplayx.local & Local Wi-Fi Discovery Work (Zero Cloud)',
    excerpt:
      'Understand how Bonjour mDNS, port 80/8080 fallback, and Local Network permissions connect your devices without external servers.',
    readTime: '3 min read',
    specPill: 'Bonjour mDNS • Port 80/8080',
    specs: [
      { label: 'Hostname', value: 'http://airplayx.local' },
      { label: 'Ports', value: '80 (auto-fallback 8080)' },
      { label: 'iOS Permission', value: 'Local Network Access' },
      { label: 'External Traffic', value: '0 bytes' },
    ],
    steps: [
      {
        title: 'AirPlayX starts an embedded HTTP + WebSocket server',
        body: 'Using Swifter inside the app, AirPlayX binds to port 80 (or 8080 if occupied) on your iPhone’s Wi-Fi interface.',
      },
      {
        title: 'Bonjour advertises airplayx.local',
        body: 'mDNS broadcasts the friendly hostname http://airplayx.local so you don’t have to type numeric IPs.',
      },
      {
        title: 'Your browser connects directly over LAN',
        body: 'All HTML5, WebSocket signaling, and WebRTC media packets stay inside your router’s local subnet.',
      },
    ],
    checklist: [
      'Ensure Local Network permission is enabled in iOS Settings > AirPlayX.',
      'If your corporate or hotel Wi-Fi blocks mDNS, use the numeric IP address shown in the app.',
    ],
    faqs: [
      {
        q: 'Does airplayx.local work without internet access?',
        a: 'Yes! As long as your Wi-Fi router is powered on and both devices are connected, AirPlayX works even without an active internet connection.',
      },
    ],
  },
  {
    slug: 'airplayx-vs-airplay-vs-dlna',
    category: 'compare',
    badge: 'Compare • Protocols',
    shortTitle: 'WebRTC vs AirPlay vs DLNA',
    title: 'WebRTC Browser Mirroring vs Apple AirPlay vs DLNA: Which to Use?',
    excerpt:
      'A clear comparison of the three casting protocols built into AirPlayX so you pick the right one for your TV, PC, or Mac.',
    readTime: '3 min read',
    specPill: '3-in-1 Comparison',
    specs: [
      { label: 'WebRTC Browser', value: 'Any PC, Mac, Linux, TV Browser' },
      { label: 'Apple AirPlay 2', value: 'Apple TV, Mac, AirPlay TVs' },
      { label: 'DLNA / UPnP', value: 'Samsung, LG, Xiaomi, Sony TVs' },
      { label: 'Best for Demos', value: 'WebRTC + Live Camera' },
    ],
    steps: [
      {
        title: 'Use WebRTC Browser Mirroring for PCs, projectors & non-AirPlay TVs',
        body: 'Ideal when you want zero receiver software on Windows, Mac, Chromebook, or any Smart TV with a web browser.',
      },
      {
        title: 'Use DLNA for casting local movies and photos to Smart TVs',
        body: 'DLNA hands the media stream directly to the TV’s hardware decoder, saving iPhone battery during long movies.',
      },
      {
        title: 'Use AirPlay 2 for Apple TV and AirPlay-certified displays',
        body: 'Enjoy Apple’s native system integration whenever an Apple TV or AirPlay 2 television is available.',
      },
    ],
    checklist: [
      'Need live iPhone screen on Windows? Choose WebRTC Browser Mirroring.',
      'Watching a 4K video from Photos on a Samsung TV? Choose DLNA.',
    ],
    faqs: [
      {
        q: 'Can I switch between these modes inside one app?',
        a: 'Yes. AirPlayX includes WebRTC Browser Mirroring, Live Camera, DLNA Smart TV Cast, and Apple AirPlay 2 all in one interface.',
      },
    ],
  },
  {
    slug: 'private-local-wifi-screen-mirroring',
    category: 'compare',
    badge: 'Privacy • Local First',
    shortTitle: '100% Local Wi-Fi Privacy',
    title: '100% Local Wi-Fi Screen Mirroring: Why Zero Cloud Relay Matters',
    excerpt:
      'Many screen mirroring apps route your screen through cloud servers or require logins. AirPlayX keeps every frame strictly inside your local Wi-Fi.',
    readTime: '3 min read',
    specPill: 'Zero Cloud • No Account',
    specs: [
      { label: 'Account Required', value: 'None' },
      { label: 'Cloud Video Relay', value: 'None (Local LAN only)' },
      { label: 'Signaling Server', value: 'Embedded on iPhone' },
      { label: 'Offline LAN', value: 'Supported' },
    ],
    steps: [
      {
        title: 'No account or sign-up wall',
        body: 'Open AirPlayX and start mirroring immediately without creating an account or linking social profiles.',
      },
      {
        title: 'On-device signaling & zero-copy IPC',
        body: 'AirPlayX transfers video frames from ReplayKit to the main app via local Unix Domain Sockets and streams directly to your browser.',
      },
      {
        title: 'Safe for confidential slides and personal photos',
        body: 'Your presentations, family photos, and private videos never touch third-party media servers.',
      },
    ],
    checklist: [
      'Works on isolated studio or office Wi-Fi networks with no internet.',
      'Review our straightforward Privacy Policy anytime from the footer.',
    ],
    faqs: [
      {
        q: 'Why does AirPlayX ask for Local Network permission?',
        a: 'iOS requires Local Network permission so AirPlayX can host the local web page, advertise airplayx.local, and discover DLNA TVs on your Wi-Fi.',
      },
    ],
  },
];

const LOCALIZED_OVERRIDES: Partial<Record<LocaleCode, Partial<Record<GuideSlug, LocalizedGuideOverride>>>> = {
  ja: {
    'mirror-iphone-to-pc-browser': {
      badge: 'ミラーリング • Windows PC',
      shortTitle: 'iPhoneからPCブラウザへ',
      title: 'ソフト不要でiPhone画面をWindows PCのブラウザにミラーリングする方法',
      excerpt: 'AirPlayX内蔵のWebRTCエンジンを使い、受信アプリなしでChromeやEdgeへ最大60FPSで画面共有できます。',
    },
    'mirror-iphone-to-mac-browser': {
      badge: 'ミラーリング • macOS',
      shortTitle: 'iPhoneからMacブラウザへ',
      title: 'Wi-Fi経由でiPhone画面をMacのSafariやChromeにミラーリング',
      excerpt: 'ケーブル不要でMacのブラウザへ画面共有。プレゼンやアプリ検証に最適です。',
    },
    'cast-iphone-to-smart-tv-browser': {
      badge: 'スマートTV • ブラウザ',
      shortTitle: 'テレビブラウザへキャスト',
      title: 'airplayx.localでスマートTVのブラウザにiPhone画面を映す方法',
      excerpt: 'AirPlay非対応のテレビでも、内蔵ブラウザで http://airplayx.local を開くだけでミラーリングできます。',
    },
    'dlna-cast-iphone-to-samsung-lg-tv': {
      badge: 'スマートTV • DLNA',
      shortTitle: 'DLNAでTVへ動画キャスト',
      title: 'DLNA対応スマートTVへiPhoneの動画・写真を直接キャストする方法',
      excerpt: '同一Wi-Fi内のDLNAテレビを自動検出し、写真や動画をテレビ側で直接再生します。',
    },
    'airplay-2-iphone-to-apple-tv': {
      badge: 'Apple • AirPlay 2',
      shortTitle: 'ネイティブAirPlay 2',
      title: 'iPhoneからApple TV・AirPlay 2対応テレビへネイティブキャスト',
      excerpt: 'アプリ内のAirPlay 2ピッカーからApple TVやMacへワンタップで接続できます。',
    },
    'live-camera-stream-iphone-to-screen': {
      badge: 'ライブカメラ • 授業・実演',
      shortTitle: 'ライブカメラ大画面配信',
      title: 'iPhoneのライブカメラを大画面やプロジェクターに映して実演・授業する方法',
      excerpt: '書画カメラのようにiPhoneカメラをブラウザへリアルタイム配信し、遠隔シャッターも操作できます。',
    },
    'cast-local-videos-photos-iphone-tv': {
      badge: 'メディアサーバー • 4K動画',
      shortTitle: '写真・4K動画の直接配信',
      title: 'iPhoneをローカルメディアサーバーにして写真や4K動画をテレビで再生',
      excerpt: 'クラウド圧縮なしでiPhone内の動画・写真・ファイルをテレビや接続中ブラウザへ直接配信。',
    },
    'remote-quality-control-1080p-720p': {
      badge: '画質設定 • 遠隔操作',
      shortTitle: '1080p / 720p / 540p切替',
      title: 'ブラウザ側から1080p・720p・540pの画質をリアルタイム切り替え',
      excerpt: '配信を止めずに、受信側ブラウザのコントロールバーから画質とビットレートを変更できます。',
    },
    'fix-iphone-screen-mirroring-lag': {
      badge: 'トラブル対処 • 低遅延',
      shortTitle: '遅延・カクつきを改善',
      title: 'ワイヤレス画面ミラーリングの遅延やカクつきを抑える設定ガイド',
      excerpt: '5GHz Wi-Fiの活用や低電力モードの解除など、滑らかな60FPS配信のためのポイント。',
    },
    'same-wifi-bonjour-airplayx-local': {
      badge: 'ネットワーク • Bonjour',
      shortTitle: 'airplayx.localの仕組み',
      title: 'airplayx.localとローカルWi-Fi接続の仕組み（クラウド不要）',
      excerpt: 'Bonjour mDNSとポート80/8080自動フォールバックがどのようにローカル接続を実現するか解説。',
    },
    'airplayx-vs-airplay-vs-dlna': {
      badge: '比較 • 3つの方式',
      shortTitle: 'WebRTC vs AirPlay vs DLNA',
      title: 'WebRTCブラウザミラーリング・Apple AirPlay・DLNAの使い分け',
      excerpt: 'PC、Mac、スマートTVなど接続先に応じた最適なキャスト方式を比較します。',
    },
    'private-local-wifi-screen-mirroring': {
      badge: 'プライバシー • ローカル完結',
      shortTitle: '100%ローカルWi-Fi保護',
      title: '完全ローカルWi-Fiミラーリング：クラウド中継を使わない理由',
      excerpt: 'アカウント登録不要・外部サーバー経由なしで、社内資料やプライベート映像を安全に共有。',
    },
  },
  ko: {
    'mirror-iphone-to-pc-browser': {
      badge: '미러링 • Windows PC',
      shortTitle: 'iPhone → PC 브라우저',
      title: '프로그램 설치 없이 Windows PC 브라우저로 iPhone 화면 미러링하기',
      excerpt: 'AirPlayX 내장 WebRTC 엔진으로 수신 앱 없이 Chrome·Edge에 최대 60FPS로 화면을 미러링하세요.',
    },
    'mirror-iphone-to-mac-browser': {
      badge: '미러링 • macOS',
      shortTitle: 'iPhone → Mac 브라우저',
      title: 'Wi-Fi로 Mac Safari·Chrome에서 iPhone 화면 미러링하기',
      excerpt: '케이블 없이 Mac 브라우저로 화면을 공유해 데모나 앱 테스트에 활용하세요.',
    },
    'cast-iphone-to-smart-tv-browser': {
      badge: '스마트 TV • 브라우저',
      shortTitle: '스마트 TV 브라우저 캐스트',
      title: 'airplayx.local로 모든 스마트 TV 브라우저에 iPhone 화면 띄우기',
      excerpt: 'AirPlay가 없는 TV에서도 내장 브라우저로 http://airplayx.local에 접속하면 바로 미러링됩니다.',
    },
    'dlna-cast-iphone-to-samsung-lg-tv': {
      badge: '스마트 TV • DLNA',
      shortTitle: '삼성·LG TV DLNA 캐스트',
      title: '삼성·LG 스마트 TV로 iPhone 동영상·사진 DLNA 전송하기',
      excerpt: '같은 Wi-Fi의 DLNA TV를 자동 검색해 로컬 사진과 동영상을 바로 재생합니다.',
    },
    'airplay-2-iphone-to-apple-tv': {
      badge: 'Apple • AirPlay 2',
      shortTitle: '기본 AirPlay 2 캐스트',
      title: 'iPhone에서 Apple TV 및 AirPlay 2 TV로 네이티브 캐스트하기',
      excerpt: 'AirPlayX 상단 AirPlay 버튼으로 Apple TV 및 호환 디스플레이에 간편하게 연결하세요.',
    },
    'live-camera-stream-iphone-to-screen': {
      badge: '라이브 카메라 • 수업·발표',
      shortTitle: '라이브 카메라 대형 화면',
      title: '수업·발표용으로 iPhone 라이브 카메라를 대형 화면에 스트리밍하기',
      excerpt: '실물 화상기처럼 iPhone 카메라를 브라우저에 실시간 송출하고 원격 촬영도 할 수 있습니다.',
    },
    'cast-local-videos-photos-iphone-tv': {
      badge: '미디어 서버 • 4K 영상',
      shortTitle: '로컬 사진·4K 영상 전송',
      title: 'iPhone을 로컬 미디어 서버로 활용해 사진·4K 동영상을 TV로 재생하기',
      excerpt: '클라우드 압축 없이 iPhone의 사진·동영상·파일을 스마트 TV나 연결된 브라우저로 전송합니다.',
    },
    'remote-quality-control-1080p-720p': {
      badge: '화질 제어 • 원격 전환',
      shortTitle: '1080p / 720p / 540p 전환',
      title: '브라우저에서 1080p·720p·540p 미러링 화질 실시간 변경하기',
      excerpt: '연결을 끊지 않고 수신 브라우저 상단 바에서 해상도와 비트레이트를 즉시 조절할 수 있습니다.',
    },
    'fix-iphone-screen-mirroring-lag': {
      badge: '문제 해결 • 성능',
      shortTitle: '미러링 끊김 해결',
      title: '무선 화면 미러링 지연 및 끊김을 줄이는 방법',
      excerpt: '5GHz Wi-Fi 사용, 저전력 모드 해제 등 부드러운 60FPS 미러링을 위한 실용 팁.',
    },
    'same-wifi-bonjour-airplayx-local': {
      badge: '네트워크 • Bonjour',
      shortTitle: 'airplayx.local 작동 원리',
      title: 'airplayx.local 및 로컬 Wi-Fi 검색 작동 방식 (클라우드 없음)',
      excerpt: 'Bonjour mDNS와 포트 80/8080 자동 전환으로 외부 서버 없이 연결하는 원리를 알아봅니다.',
    },
    'airplayx-vs-airplay-vs-dlna': {
      badge: '비교 • 프로토콜',
      shortTitle: 'WebRTC vs AirPlay vs DLNA',
      title: 'WebRTC 브라우저 미러링 vs Apple AirPlay vs DLNA 비교',
      excerpt: 'PC, Mac, 스마트 TV 환경에 가장 알맞은 전송 방식을 선택하세요.',
    },
    'private-local-wifi-screen-mirroring': {
      badge: '개인정보 • 로컬 전용',
      shortTitle: '100% 로컬 Wi-Fi 보안',
      title: '100% 로컬 Wi-Fi 화면 미러링: 클라우드 중계가 없는 이유',
      excerpt: '계정 로그인이나 외부 서버 업로드 없이 로컬 네트워크 안에서만 안전하게 전송됩니다.',
    },
  },
  'zh-tw': {
    'mirror-iphone-to-pc-browser': {
      badge: '螢幕鏡像 • Windows PC',
      shortTitle: 'iPhone 投屏到電腦瀏覽器',
      title: '免裝軟體將 iPhone 螢幕鏡像到 Windows PC 瀏覽器 (最高 60 FPS)',
      excerpt: '透過 AirPlayX 內建 WebRTC 引擎，直接在 Chrome 或 Edge 開啟網頁即可觀看手機畫面，完全免裝接收端程式。',
    },
    'mirror-iphone-to-mac-browser': {
      badge: '螢幕鏡像 • macOS',
      shortTitle: 'iPhone 投屏到 Mac 瀏覽器',
      title: '透過 Wi-Fi 將 iPhone 畫面鏡像到 Mac 的 Safari 或 Chrome',
      excerpt: '無需傳輸線，在 Mac 瀏覽器開啟 http://airplayx.local 即可進行簡報或 App 展示。',
    },
    'cast-iphone-to-smart-tv-browser': {
      badge: '智慧電視 • 瀏覽器',
      shortTitle: '電視瀏覽器免裝投屏',
      title: '使用 airplayx.local 將 iPhone 畫面投射到任何智慧電視瀏覽器',
      excerpt: '電視沒有 AirPlay 也能用！在電視內建瀏覽器輸入 http://airplayx.local 即可無線鏡像。',
    },
    'dlna-cast-iphone-to-samsung-lg-tv': {
      badge: '智慧電視 • DLNA',
      shortTitle: 'DLNA 投屏三星/LG/小米電視',
      title: '透過 DLNA 將 iPhone 影片與照片直接投射到三星、LG、小米電視',
      excerpt: 'AirPlayX 自動掃描區域網路中的 DLNA 智慧電視，一鍵推送本機照片與高畫質影片。',
    },
    'airplay-2-iphone-to-apple-tv': {
      badge: 'Apple 生態 • AirPlay 2',
      shortTitle: '原生 AirPlay 2 投屏',
      title: '從 iPhone 使用原生 AirPlay 2 投射到 Apple TV 與支援電視',
      excerpt: '點擊 AirPlayX 頂部的 AirPlay 圖示即可呼叫系統選單，流暢連接 Apple TV 與 Mac。',
    },
    'live-camera-stream-iphone-to-screen': {
      badge: '即時相機 • 教學與簡報',
      shortTitle: '即時相機大螢幕展示',
      title: '將 iPhone 即時相機畫面投上大螢幕，輕鬆做教學與實物展示',
      excerpt: '把 iPhone 變成無線實物投影機，在教室或會議室瀏覽器即時觀看鏡頭畫面並遠端拍照。',
    },
    'cast-local-videos-photos-iphone-tv': {
      badge: '本機媒體伺服器 • 4K',
      shortTitle: '相簿照片與 4K 影片直投',
      title: '把 iPhone 變成區域網路媒體伺服器，原畫直投照片與 4K 影片',
      excerpt: '支援非同步雙緩衝串流，無雲端壓縮直接將手機影片推送給智慧電視或已連線的瀏覽器。',
    },
    'remote-quality-control-1080p-720p': {
      badge: '畫質切換 • 遠端控制',
      shortTitle: '1080p / 720p / 540p 切換',
      title: '直接從接收端瀏覽器即時切換 1080p、720p 與 540p 鏡像畫質',
      excerpt: '無需中斷連線，在網頁控制列點選畫質即可即時調整手機硬體編碼輸出。',
    },
    'fix-iphone-screen-mirroring-lag': {
      badge: '排錯指南 • 流暢度',
      shortTitle: '解決投屏卡頓與延遲',
      title: '如何減少無線螢幕鏡像的延遲與卡頓，穩定維持 60 FPS',
      excerpt: '善用 5 GHz Wi-Fi、關閉低耗電模式與調整畫質預設的實用檢查清單。',
    },
    'same-wifi-bonjour-airplayx-local': {
      badge: '網路原理 • Bonjour',
      shortTitle: 'airplayx.local 連線原理',
      title: 'airplayx.local 與區域網路自動探索是如何運作的（零雲端）',
      excerpt: '深入了解 Bonjour mDNS、80/8080 連接埠自動切換與 iOS 本地網路權限。',
    },
    'airplayx-vs-airplay-vs-dlna': {
      badge: '方案比較 • 協定差異',
      shortTitle: 'WebRTC vs AirPlay vs DLNA',
      title: 'WebRTC 瀏覽器鏡像、Apple AirPlay 與 DLNA 該選哪一個？',
      excerpt: '針對 Windows、Mac、智慧電視與簡報場景，一次比較三種投屏協定的優缺點。',
    },
    'private-local-wifi-screen-mirroring': {
      badge: '隱私安全 • 純區域網路',
      shortTitle: '100% 區域網路隱私保護',
      title: '100% 區域網路螢幕鏡像：為什麼零雲端中轉很重要',
      excerpt: '免註冊帳號、不經過第三方媒體伺服器，機密簡報與家庭照片只留在您的 Wi-Fi 內。',
    },
  },
  'zh-cn': {
    'mirror-iphone-to-pc-browser': {
      badge: '屏幕镜像 • Windows 电脑',
      shortTitle: 'iPhone 投屏到 PC 浏览器',
      title: '免装软件将 iPhone 屏幕镜像到 Windows 电脑浏览器 (最高 60 FPS)',
      excerpt: '使用 AirPlayX 内置 WebRTC 引擎，直接在 Chrome 或 Edge 打开网页即可观看手机画面，电脑端无需安装任何接收软件。',
    },
    'mirror-iphone-to-mac-browser': {
      badge: '屏幕镜像 • macOS',
      shortTitle: 'iPhone 投屏到 Mac 浏览器',
      title: '通过 Wi-Fi 将 iPhone 画面镜像到 Mac 的 Safari 或 Chrome',
      excerpt: '无需数据线，在 Mac 浏览器访问 http://airplayx.local 即可轻松演示 App 或分享屏幕。',
    },
    'cast-iphone-to-smart-tv-browser': {
      badge: '智能电视 • 浏览器',
      shortTitle: '电视浏览器免装投屏',
      title: '用 airplayx.local 将 iPhone 屏幕投射到任意智能电视浏览器',
      excerpt: '电视不支持 AirPlay 也能投！在电视自带浏览器输入 http://airplayx.local 即可无线镜像手机画面。',
    },
    'dlna-cast-iphone-to-samsung-lg-tv': {
      badge: '智能电视 • DLNA',
      shortTitle: 'DLNA 投屏小米/海信/三星电视',
      title: '通过 DLNA 将 iPhone 视频和照片直接投射到小米、三星、LG 电视',
      excerpt: 'AirPlayX 通过局域网 UDP SSDP 自动发现兼容 DLNA 的智能电视，一键推送本地视频与照片。',
    },
    'airplay-2-iphone-to-apple-tv': {
      badge: '苹果生态 • AirPlay 2',
      shortTitle: '原生 AirPlay 2 投屏',
      title: '从 iPhone 使用原生 AirPlay 2 投射到 Apple TV 与兼容电视',
      excerpt: '点击 AirPlayX 顶部的官方 AirPlay 图标即可呼出系统设备列表，连接 Apple TV 或支持 AirPlay 2 的 Mac/电视。',
    },
    'live-camera-stream-iphone-to-screen': {
      badge: '实时相机 • 教学与演示',
      shortTitle: '实时相机大屏展示',
      title: '将 iPhone 实时相机画面投上大屏，用于教学、实物展示与演讲',
      excerpt: '把 iPhone 变成无线实物展台，在教室投影仪或会议大屏浏览器上实时查看镜头画面并远程抓拍。',
    },
    'cast-local-videos-photos-iphone-tv': {
      badge: '本地媒体服务器 • 4K',
      shortTitle: '相册照片与 4K 视频直投',
      title: '把 iPhone 变成局域网媒体服务器，原画直投照片与 4K 视频',
      excerpt: '内置异步双缓冲流技术，无云端压缩直接将手机视频推送给智能电视或已连接的网页浏览器。',
    },
    'remote-quality-control-1080p-720p': {
      badge: '画质控制 • 远程切换',
      shortTitle: '1080p / 720p / 540p 切换',
      title: '直接在浏览器端实时切换 1080p、720p 与 540p 镜像画质',
      excerpt: '无需断开重连，在接收端网页顶部控制栏点击即可动态调整手机硬件编码分辨率。',
    },
    'fix-iphone-screen-mirroring-lag': {
      badge: '排查优化 • 流畅度',
      shortTitle: '解决投屏卡顿与延迟',
      title: '如何减少无线屏幕镜像的延迟和卡顿，稳定实现 60 FPS',
      excerpt: '切换 5 GHz Wi-Fi、关闭低电量模式以及合理选择清晰度的实用排查指南。',
    },
    'same-wifi-bonjour-airplayx-local': {
      badge: '网络原理 • Bonjour',
      shortTitle: 'airplayx.local 工作原理',
      title: 'airplayx.local 与局域网自动发现是怎么工作的（零云端）',
      excerpt: '了解 Bonjour mDNS、80/8080 端口自动回退以及 iOS 本地网络权限如何实现无外网直连。',
    },
    'airplayx-vs-airplay-vs-dlna': {
      badge: '对比评测 • 协议选择',
      shortTitle: 'WebRTC vs AirPlay vs DLNA',
      title: 'WebRTC 浏览器镜像、Apple AirPlay 与 DLNA 该怎么选？',
      excerpt: '针对 Windows 电脑、Mac、智能电视和现场演示场景，全面对比三种投屏协议。',
    },
    'private-local-wifi-screen-mirroring': {
      badge: '隐私安全 • 纯局域网',
      shortTitle: '100% 局域网隐私保护',
      title: '100% 局域网屏幕镜像：为什么零云端中转如此重要',
      excerpt: '无需注册登录、不经第三方服务器中转，商务演示文稿与家庭私人照片全程留在您的本地 Wi-Fi 内。',
    },
  },
};

export function getGuidesForLocale(locale: LocaleCode): GuideItem[] {
  const overrides = LOCALIZED_OVERRIDES[locale];
  if (!overrides) return EN_GUIDES;
  return EN_GUIDES.map((g) => {
    const ov = overrides[g.slug as GuideSlug];
    return ov ? { ...g, ...ov } : g;
  });
}

export function getGuideBySlug(locale: LocaleCode, slug: string): GuideItem | undefined {
  return getGuidesForLocale(locale).find((g) => g.slug === slug);
}

export function getRelatedGuides(locale: LocaleCode, currentSlug: string, limit = 3): GuideItem[] {
  const all = getGuidesForLocale(locale);
  const current = all.find((g) => g.slug === currentSlug);
  const sameCat = all.filter((g) => g.slug !== currentSlug && g.category === current?.category);
  const others = all.filter((g) => g.slug !== currentSlug && g.category !== current?.category);
  return [...sameCat, ...others].slice(0, limit);
}
