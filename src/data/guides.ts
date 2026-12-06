import type { LocaleCode } from '../i18n/locales';

export type GuideCategory = 'mirroring' | 'camera' | 'media' | 'setup' | 'compare';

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
  'live-camera-stream-iphone-to-screen',
  'remote-camera-shutter-group-photos',
  'cast-local-videos-photos-iphone-tv',
  'cast-pdf-files-presentations-to-browser',
  'multi-browser-casting-up-to-3-screens',
  '30-languages-auto-system-localization',
  'fix-iphone-screen-mirroring-lag',
  'same-wifi-bonjour-airplayx-local',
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
      'Use Screen Mirroring: Browser Cast to mirror your iPhone or iPad screen to Chrome or Edge on Windows over local Wi-Fi — zero desktop client needed.',
    readTime: '3 min read',
    specPill: 'Chrome / Edge • Local Wi-Fi',
    specs: [
      { label: 'Receiver App', value: 'None (Chrome / Edge)' },
      { label: 'Connection', value: 'Local Wi-Fi (IP / QR)' },
      { label: 'Simultaneous', value: 'Up to 3 browsers' },
      { label: 'Streaming', value: 'Local Wi-Fi' },
    ],
    steps: [
      {
        title: 'Connect iPhone and Windows PC to the same Wi-Fi',
        body: 'Make sure both devices are on the same local router network. Avoid guest Wi-Fi networks with client isolation enabled.',
      },
      {
        title: 'Start Screen Mirroring in the app',
        body: 'Open Screen Mirroring: Browser Cast on your iPhone or iPad and choose Screen Mirroring to start the local browser server.',
      },
      {
        title: 'Open the local URL in Chrome or Edge on your PC',
        body: 'Type the displayed local web address (or scan the QR code if using a laptop/tablet) into Chrome or Edge.',
      },
      {
        title: 'Start iOS Screen Broadcast',
        body: 'Follow the in-app prompt to start iOS Screen Broadcast. Your iPhone screen appears in the PC browser within seconds.',
      },
    ],
    checklist: [
      'Allow Local Network permission for the app in iOS Settings.',
      'Use 5 GHz Wi-Fi or wired Ethernet on the PC for the lowest latency.',
      'Use recent versions of Chrome or Edge for best WebRTC compatibility.',
    ],
    faqs: [
      {
        q: 'Do I need to install any Windows driver or receiver software?',
        a: 'No. Simply open the local address shown in the app inside Chrome or Edge on Windows. No receiver app is required.',
      },
      {
        q: 'Does it work over USB or only Wi-Fi?',
        a: 'It streams wirelessly over your local Wi-Fi network directly to your browser.',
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
      'Mirror your iPhone screen, photos, or PDFs directly to Safari or Chrome on any Mac over local Wi-Fi — ideal for demos and app testing without cables.',
    readTime: '3 min read',
    specPill: 'Safari / Chrome • Local Wi-Fi',
    specs: [
      { label: 'Browsers', value: 'Safari, Chrome, Edge' },
      { label: 'Bonjour URL', value: 'http://airplayx.local' },
      { label: 'Simultaneous', value: 'Up to 3 browsers' },
      { label: 'Latency', value: 'Ultra-low local WebRTC' },
    ],
    steps: [
      {
        title: 'Connect iPhone and Mac to the same Wi-Fi',
        body: 'Ensure both your iPhone and Mac are connected to the same local Wi-Fi network.',
      },
      {
        title: 'Open http://airplayx.local on your Mac',
        body: 'In Safari or Chrome on macOS, visit http://airplayx.local or enter the IP address shown in the app.',
      },
      {
        title: 'Choose Screen Mirroring, Camera, Photos, or Files',
        body: 'Select the mode you want in the iOS app and start broadcasting to your Mac browser.',
      },
      {
        title: 'View full screen in your Mac browser',
        body: 'Enter full-screen mode in Safari or Chrome for clean presentations and app demos.',
      },
    ],
    checklist: [
      'Both iPhone and Mac are on the same local Wi-Fi.',
      'Use a recent version of Safari, Chrome, or Edge on macOS.',
    ],
    faqs: [
      {
        q: 'Does this work on older Macs too?',
        a: 'Yes! Because it uses a standard web browser (Safari, Chrome, or Edge), it works on any Mac regardless of whether the Mac supports native AirPlay Receiver.',
      },
    ],
  },
  {
    slug: 'cast-iphone-to-smart-tv-browser',
    category: 'mirroring',
    badge: 'Smart TV • Browser',
    shortTitle: 'Smart TV Browser Cast',
    title: 'Cast iPhone to a Compatible Smart TV Browser with airplayx.local',
    excerpt:
      'Open http://airplayx.local or scan the QR code in your Smart TV’s built-in web browser to mirror your iPhone screen, photos, and videos wirelessly — no TV app needed.',
    readTime: '3 min read',
    specPill: 'TV Browser • airplayx.local',
    specs: [
      { label: 'TV Address', value: 'http://airplayx.local' },
      { label: 'Receiver App', value: 'TV Built-in Browser' },
      { label: 'Simultaneous', value: 'Up to 3 browsers' },
      { label: 'Port Fallback', value: 'Port 80 or 8080' },
    ],
    steps: [
      {
        title: 'Start the app on your iPhone',
        body: 'Connect your iPhone and Smart TV to the same Wi-Fi and open Screen Mirroring: Browser Cast.',
      },
      {
        title: 'Open your Smart TV’s built-in web browser',
        body: 'Launch the web browser on your Smart TV (such as Samsung, LG, Sony, or Android TV with a compatible browser).',
      },
      {
        title: 'Type http://airplayx.local or the shown IP',
        body: 'Enter http://airplayx.local (or the numeric address shown in the app if your TV browser does not resolve .local).',
      },
      {
        title: 'Choose Screen Mirroring, Photos, or Videos',
        body: 'Pick what you want to share in the app and watch it live in your TV’s browser.',
      },
    ],
    checklist: [
      'Ensure your Smart TV has a compatible modern browser (WebRTC / HTML5 video support).',
      'If .local does not resolve on your TV, use the numeric IP address shown in the app.',
    ],
    faqs: [
      {
        q: 'Do I need DLNA or AirPlay on my TV?',
        a: 'No! It works purely through your TV’s web browser, so you do not need DLNA or AirPlay support.',
      },
    ],
  },
  {
    slug: 'live-camera-stream-iphone-to-screen',
    category: 'camera',
    badge: 'Live Camera • Teaching & Demos',
    shortTitle: 'Live Camera to Browser',
    title: 'Stream iPhone Live Camera to a Compatible Browser for Teaching & Demos',
    excerpt:
      'Turn your iPhone into a wireless document camera or demo cam. Stream live camera video to a compatible browser on a projector, laptop, or TV.',
    readTime: '3 min read',
    specPill: 'Live Camera • Browser View',
    specs: [
      { label: 'Use Cases', value: 'Teaching, Product Demos, Docs' },
      { label: 'Receiver', value: 'Any Compatible Browser' },
      { label: 'Controls', value: 'Remote Photo & Recording' },
      { label: 'Free Quota', value: '3 shots/day (Unlimited in Pro)' },
    ],
    steps: [
      {
        title: 'Open Live Camera in the app',
        body: 'Choose Live Camera mode to stream your iPhone’s camera feed over local Wi-Fi.',
      },
      {
        title: 'Open the receiver page in a browser',
        body: 'Scan the QR code or open the local address in Chrome, Safari, or Edge on your classroom projector computer or big screen.',
      },
      {
        title: 'Position your iPhone over the subject',
        body: 'Mount your iPhone on a stand to show physical products, handwritten notes, or experiments in real time.',
      },
      {
        title: 'Capture remotely when needed',
        body: 'Trigger the remote shutter from the browser to save high-resolution snapshots during your session.',
      },
    ],
    checklist: [
      'Grant Camera and Microphone permissions when prompted.',
      'Ensure good lighting on the object or document you are demonstrating.',
    ],
    faqs: [
      {
        q: 'Can I use the rear camera for sharper document text?',
        a: 'Yes, you can stream your iPhone’s high-resolution rear camera feed for crisp document and product demonstrations.',
      },
    ],
  },
  {
    slug: 'remote-camera-shutter-group-photos',
    category: 'camera',
    badge: 'Live Camera • Remote Shutter',
    shortTitle: 'Remote Camera & Group Photos',
    title: 'Live Camera & Remote Shutter: Frame Portraits & Group Photos From a Compatible Browser',
    excerpt:
      'Mount your iPhone on a tripod, preview the live camera view in a browser on your iPad, laptop, or another phone, and tap the shutter remotely.',
    readTime: '3 min read',
    specPill: 'Remote Shutter • Live Preview',
    specs: [
      { label: 'Preview Device', value: 'iPad, Phone, Mac, or PC Browser' },
      { label: 'Best For', value: 'Couple Portraits, Group Shots, Selfies' },
      { label: 'Receiver App', value: 'None (Browser Only)' },
      { label: 'Free Quota', value: '3 remote shots/day' },
    ],
    steps: [
      {
        title: 'Mount your iPhone on a stand or tripod',
        body: 'Place your iPhone where you want the shot framed and select Live Camera in the app.',
      },
      {
        title: 'Open the browser preview on another device',
        body: 'Scan the QR code with your iPad, another phone, or laptop browser to see exactly what your iPhone camera sees.',
      },
      {
        title: 'Check framing and pose before shooting',
        body: 'Frame a portrait for your partner, line up a group photo, or step into the shot yourself while watching the live browser preview.',
      },
      {
        title: 'Press the remote shutter in the browser',
        body: 'Tap the remote shutter button right from the browser to capture a crisp full-resolution photo.',
      },
    ],
    checklist: [
      'Allow Photo Library Add permission so captured photos save to your iPhone.',
      'Keep both devices on the same local Wi-Fi.',
    ],
    faqs: [
      {
        q: 'Does the second phone or iPad need the app installed?',
        a: 'No! Just open the QR link in Safari or Chrome on the second phone or iPad to preview and trigger the shutter.',
      },
    ],
  },
  {
    slug: 'cast-local-videos-photos-iphone-tv',
    category: 'media',
    badge: 'Media • Photos & Videos',
    shortTitle: 'Photos, Live Photos & Videos',
    title: 'Cast Photos, Live Photos & Local Videos to a Compatible Browser',
    excerpt:
      'Share album photos, Live Photos, and local videos from your iPhone straight to a TV, Mac, or PC browser for family moments on a bigger screen.',
    readTime: '3 min read',
    specPill: 'Original Quality • Browser Player',
    specs: [
      { label: 'Media Types', value: 'Photos, Live Photos, Local Videos' },
      { label: 'Receiver', value: 'TV, Mac, PC, or iPad Browser' },
      { label: 'Cloud Upload', value: 'None (Local Wi-Fi)' },
      { label: 'Free Quota', value: '3 casts/day (Unlimited in Pro)' },
    ],
    steps: [
      {
        title: 'Open the app and connect your browser',
        body: 'Scan the QR code or enter the local address in your TV, laptop, or tablet browser.',
      },
      {
        title: 'Choose Photos or Videos in the app',
        body: 'Select photos, Live Photos, or local videos from your iPhone library.',
      },
      {
        title: 'Watch together on the bigger browser screen',
        body: 'Your media streams directly over local Wi-Fi to the browser without uploading anything to the cloud.',
      },
    ],
    checklist: [
      'Grant Photo Library access when prompted.',
      'Keep the app active in the foreground while casting large local videos.',
    ],
    faqs: [
      {
        q: 'Are Live Photos supported?',
        a: 'Yes! You can share standard photos, Live Photos, and local videos directly to the connected browser.',
      },
    ],
  },
  {
    slug: 'cast-pdf-files-presentations-to-browser',
    category: 'media',
    badge: 'Files • Meetings & Teaching',
    shortTitle: 'PDFs & Files to Browser',
    title: 'Share PDFs, Documents & Presentations to a Browser for Meetings & Teaching',
    excerpt:
      'Wirelessly share PDFs, documents, and slide decks from your iPhone or iPad to any meeting room or classroom browser without USB drives or cables.',
    readTime: '3 min read',
    specPill: 'PDF & Docs • Wireless Share',
    specs: [
      { label: 'File Types', value: 'PDFs, Documents, Slides' },
      { label: 'Use Cases', value: 'Meetings, Classrooms, Workshops' },
      { label: 'Multi-Viewer', value: 'Up to 3 browsers at once' },
      { label: 'Receiver App', value: 'None' },
    ],
    steps: [
      {
        title: 'Connect the presentation computer’s browser',
        body: 'Open Chrome, Safari, or Edge on the meeting room or classroom computer and visit the app’s local address.',
      },
      {
        title: 'Choose Files in the app',
        body: 'Pick a PDF, document, or presentation from the iOS Files app.',
      },
      {
        title: 'Present wirelessly on the big screen',
        body: 'Your document displays in the browser cleanly, ready for meetings or teaching.',
      },
    ],
    checklist: [
      'Make sure the presentation computer and iPhone are on the same local Wi-Fi.',
      'Use PDF format for the most consistent layout across all browsers.',
    ],
    faqs: [
      {
        q: 'Can attendees view the same screen in their own browsers too?',
        a: 'Yes, multiple browsers on the same Wi-Fi can open the address simultaneously (up to 3 simultaneous browsers recommended).',
      },
    ],
  },
  {
    slug: 'multi-browser-casting-up-to-3-screens',
    category: 'mirroring',
    badge: 'Multi-Screen • Up to 3 Browsers',
    shortTitle: 'Multi-Browser Casting (≤3)',
    title: 'Cast to Multiple Browsers at Once (Up to 3 Screens)',
    excerpt:
      'Need to share your iPhone screen or camera to a TV, a laptop, and an iPad at the same time? Open the same local address on multiple browsers.',
    readTime: '2 min read',
    specPill: 'Multi-Receiver • ≤3 Recommended',
    specs: [
      { label: 'Recommended Max', value: 'Up to 3 simultaneous browsers' },
      { label: 'Supported Devices', value: 'TV, PC, Mac, iPad, Phone' },
      { label: 'Setup', value: 'Open same URL on each' },
      { label: 'Network', value: '5 GHz Wi-Fi recommended' },
    ],
    steps: [
      {
        title: 'Start your session on iPhone',
        body: 'Launch Screen Mirroring, Live Camera, Photos, or Files in the app.',
      },
      {
        title: 'Open the same address on additional browsers',
        body: 'Visit the same local URL or scan the QR code on a second or third device on the same Wi-Fi.',
      },
      {
        title: 'Keep simultaneous browsers to 3 or fewer',
        body: 'While multiple browsers can connect at once, staying at 3 or fewer keeps frame rates smooth and latency low.',
      },
    ],
    checklist: [
      'Use 5 GHz Wi-Fi when streaming to 2–3 browsers simultaneously.',
      'Limit simultaneous browsers to 3 or fewer for smooth playback.',
    ],
    faqs: [
      {
        q: 'Why is a maximum of 3 simultaneous browsers recommended?',
        a: 'Each connected browser receives a stream from your iPhone over Wi-Fi. Keeping it to 3 or fewer ensures smooth performance without overloading your phone or router.',
      },
    ],
  },
  {
    slug: '30-languages-auto-system-localization',
    category: 'setup',
    badge: 'Localization • 30 Languages',
    shortTitle: '30 Languages & Auto-Detect',
    title: '30 Languages & Automatic System Language Detection',
    excerpt:
      'Screen Mirroring: Browser Cast supports 30 languages out of the box and automatically follows your iOS system language.',
    readTime: '2 min read',
    specPill: '30 Languages • System Auto-Detect',
    specs: [
      { label: 'Supported', value: '30 Languages' },
      { label: 'Default', value: 'Follows iOS System Language' },
      { label: 'Switchable', value: 'In-App Language Picker' },
      { label: 'Onboarding', value: 'First-Launch Guides Included' },
    ],
    steps: [
      {
        title: 'Automatic system language detection',
        body: 'When you install the app, it automatically matches your iPhone or iPad system language across 30 supported locales.',
      },
      {
        title: 'Switch languages anytime inside the app',
        body: 'Open the in-app language settings if you prefer a different language from your device’s default.',
      },
      {
        title: 'Use built-in feature guides',
        body: 'First-launch onboarding and in-app feature guides walk you through Screen Mirroring, Live Camera, Photos, and Files in your language.',
      },
    ],
    checklist: [
      'Update to v1.5 or later for full 30-language support and follow-system detection.',
      'Check the in-app feature guides if you are casting for the first time.',
    ],
    faqs: [
      {
        q: 'Can I change the app language without changing my iPhone system language?',
        a: 'Yes, you can choose any of the 30 supported languages directly in the app settings, or leave it set to follow your system language.',
      },
    ],
  },
  {
    slug: 'fix-iphone-screen-mirroring-lag',
    category: 'setup',
    badge: 'Troubleshooting • Performance',
    shortTitle: 'Fix Mirroring Lag',
    title: 'How to Reduce Lag & Stutter in Wireless Browser Mirroring',
    excerpt:
      'Practical Wi-Fi and iOS settings to get smooth wireless browser mirroring with minimal latency.',
    readTime: '3 min read',
    specPill: '5 GHz Wi-Fi • Smooth Mirroring',
    specs: [
      { label: 'Recommended Band', value: '5 GHz or Wi-Fi 6' },
      { label: 'Simultaneous', value: 'Max 3 Browsers' },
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
        title: 'Keep simultaneous browsers to 3 or fewer',
        body: 'If your router is far away, closing extra browser tabs and keeping receivers to 3 or fewer keeps frame rate smooth.',
      },
    ],
    checklist: [
      'Keep the app active and follow keep-foreground casting tips for stable sessions.',
      'Use recent versions of Chrome, Safari, or Edge.',
    ],
    faqs: [
      {
        q: 'Why does mirroring pause when I lock my iPhone?',
        a: 'iOS pauses ReplayKit screen capture when the device locks. Keep your screen awake during active mirroring sessions.',
      },
    ],
  },
  {
    slug: 'same-wifi-bonjour-airplayx-local',
    category: 'setup',
    badge: 'Networking • Local Wi-Fi',
    shortTitle: 'How airplayx.local Works',
    title: 'How airplayx.local & Local Wi-Fi Discovery Work (Zero Cloud)',
    excerpt:
      'Understand how Bonjour mDNS, local IP addresses, and Local Network permissions connect your browser without external servers.',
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
        title: 'Embedded HTTP + WebSocket server starts on iPhone',
        body: 'The app binds to port 80 (or 8080 if occupied) on your iPhone’s Wi-Fi interface.',
      },
      {
        title: 'Bonjour advertises airplayx.local',
        body: 'mDNS broadcasts the friendly hostname http://airplayx.local alongside the QR code and numeric IP.',
      },
      {
        title: 'Your browser connects directly over LAN',
        body: 'All HTML5, WebSocket signaling, and WebRTC media packets stay inside your router’s local subnet.',
      },
    ],
    checklist: [
      'Ensure Local Network permission is enabled in iOS Settings.',
      'If your corporate or hotel Wi-Fi blocks mDNS, use the numeric IP address shown in the app.',
    ],
    faqs: [
      {
        q: 'Does airplayx.local work without internet access?',
        a: 'Yes! As long as your Wi-Fi router is powered on and both devices are connected, browser casting works even without internet access.',
      },
    ],
  },
  {
    slug: 'private-local-wifi-screen-mirroring',
    category: 'compare',
    badge: 'Privacy • Browser Cast',
    shortTitle: 'Why Browser Cast & Local Privacy',
    title: 'Browser Cast & 100% Local Wi-Fi: Why Zero Receiver Apps & Zero Cloud Matter',
    excerpt:
      'Skip installing receiver apps on every computer or TV and keep every frame strictly inside your local Wi-Fi.',
    readTime: '3 min read',
    specPill: 'Zero Receiver App • Zero Cloud',
    specs: [
      { label: 'Receiver App', value: 'None (Any Modern Browser)' },
      { label: 'Cloud Video Relay', value: 'None (Local LAN only)' },
      { label: 'Account Required', value: 'None' },
      { label: 'Languages', value: '30 Built-in Languages' },
    ],
    steps: [
      {
        title: 'Works across Windows, Mac, iPad, Phone & Smart TV browsers',
        body: 'Instead of hunting for platform-specific receiver apps, just open Chrome, Safari, Edge, or a compatible TV browser.',
      },
      {
        title: 'No account or sign-up wall',
        body: 'Open the app and start casting immediately without creating an account or linking social profiles.',
      },
      {
        title: 'Safe for confidential slides and personal photos',
        body: 'Your presentations, family photos, Live Photos, and private videos never touch third-party media servers.',
      },
    ],
    checklist: [
      'Works on isolated studio or office Wi-Fi networks with no internet.',
      'Supports 30 languages with automatic system language detection.',
    ],
    faqs: [
      {
        q: 'Why does the app ask for Local Network permission?',
        a: 'iOS requires Local Network permission so the app can host the local web page and stream directly to browsers on your Wi-Fi.',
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
      excerpt: '受信アプリなしでChromeやEdgeにiPhone/iPad画面をリアルタイムでミラーリングできます。',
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
      excerpt: 'テレビにアプリを入れる必要はありません。内蔵ブラウザで http://airplayx.local を開くだけです。',
    },
    'live-camera-stream-iphone-to-screen': {
      badge: 'ライブカメラ • 授業・実演',
      shortTitle: 'ライブカメラをブラウザへ',
      title: 'iPhoneのライブカメラをブラウザに映して実演・授業する方法',
      excerpt: '書画カメラのようにiPhoneカメラをブラウザへリアルタイム配信できます。',
    },
    'remote-camera-shutter-group-photos': {
      badge: 'ライブカメラ • 遠隔シャッター',
      shortTitle: '遠隔カメラ＆集合写真',
      title: '別端末のブラウザで構図を確認しながら遠隔シャッターで撮影する方法',
      excerpt: 'iPadやPC、もう1台のスマホのブラウザでカメラ映像をプレビューし、遠隔でシャッターを切れます。',
    },
    'cast-local-videos-photos-iphone-tv': {
      badge: 'メディア • 写真・Live Photo・動画',
      shortTitle: '写真・Live Photo・動画配信',
      title: '写真・Live Photo・ローカル動画を対応ブラウザへキャスト',
      excerpt: 'クラウドにアップロードせず、家族の写真や動画をテレビやPCのブラウザで楽しめます。',
    },
    'cast-pdf-files-presentations-to-browser': {
      badge: 'ファイル • 会議・授業',
      shortTitle: 'PDF・資料をブラウザへ',
      title: 'PDF・ドキュメント・プレゼン資料をブラウザへワイヤレス共有',
      excerpt: 'USBメモリやケーブルなしで、会議室や教室のブラウザへPDF資料をすぐ表示できます。',
    },
    'multi-browser-casting-up-to-3-screens': {
      badge: 'マルチ画面 • 最大3ブラウザ',
      shortTitle: '複数ブラウザ同時視聴 (≤3)',
      title: '複数のブラウザで同時に視聴する方法（最大3台まで推奨）',
      excerpt: '同じURLを開くだけで、テレビ・PC・iPadなど複数のブラウザで同時に画面を共有できます。',
    },
    '30-languages-auto-system-localization': {
      badge: '多言語 • 30言語対応',
      shortTitle: '30言語＆システム言語連動',
      title: '30言語対応とシステム言語の自動検出',
      excerpt: 'システム言語への自動追従と30言語のアプリ内切り替えに対応し、初回ガイドも収録。',
    },
    'fix-iphone-screen-mirroring-lag': {
      badge: 'トラブル対処 • 低遅延',
      shortTitle: '遅延・カクつきを改善',
      title: 'ワイヤレスブラウザミラーリングの遅延やカクつきを抑える設定ガイド',
      excerpt: '5GHz Wi-Fiの活用や低電力モードの解除など、滑らかな配信のためのポイント。',
    },
    'same-wifi-bonjour-airplayx-local': {
      badge: 'ネットワーク • ローカルWi-Fi',
      shortTitle: 'airplayx.localの仕組み',
      title: 'airplayx.localとローカルWi-Fi接続の仕組み（クラウド不要）',
      excerpt: 'Bonjour mDNSとポート80/8080自動フォールバックによるローカル接続の仕組みを解説。',
    },
    'private-local-wifi-screen-mirroring': {
      badge: 'プライバシー • ブラウザキャスト',
      shortTitle: '受信アプリ不要＆ローカル保護',
      title: 'ブラウザキャスト＆100%ローカルWi-Fi：受信アプリ不要で安全な理由',
      excerpt: 'アカウント不要・クラウド中継なしで、社内資料やプライベート映像を安全に共有。',
    },
  },
  ko: {
    'mirror-iphone-to-pc-browser': {
      badge: '미러링 • Windows PC',
      shortTitle: 'iPhone → PC 브라우저',
      title: '프로그램 설치 없이 Windows PC 브라우저로 iPhone 화면 미러링하기',
      excerpt: '수신 앱 없이 Chrome이나 Edge에서 iPhone/iPad 화면을 실시간으로 미러링하세요.',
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
      title: 'airplayx.local로 호환되는 스마트 TV 브라우저에 iPhone 화면 띄우기',
      excerpt: 'TV 앱 설치 없이 내장 브라우저에서 http://airplayx.local에 접속하면 바로 미러링됩니다.',
    },
    'live-camera-stream-iphone-to-screen': {
      badge: '라이브 카메라 • 수업·발표',
      shortTitle: '라이브 카메라 브라우저 송출',
      title: '수업·발표용으로 iPhone 라이브 카메라를 브라우저에 스트리밍하기',
      excerpt: '실물 화상기처럼 iPhone 카메라를 브라우저에 실시간 송출할 수 있습니다.',
    },
    'remote-camera-shutter-group-photos': {
      badge: '라이브 카메라 • 원격 셔터',
      shortTitle: '원격 카메라 & 단체 사진',
      title: '다른 기기 브라우저로 구도를 보며 원격 셔터로 사진 찍기',
      excerpt: 'iPad, 노트북, 다른 폰 브라우저에서 라이브 카메라를 미리 보고 원격으로 촬영하세요.',
    },
    'cast-local-videos-photos-iphone-tv': {
      badge: '미디어 • 사진·Live Photo·동영상',
      shortTitle: '사진·Live Photo·동영상 전송',
      title: '사진, Live Photo 및 로컬 동영상을 브라우저로 바로 캐스트하기',
      excerpt: '클라우드 업로드 없이 가족 사진과 동영상을 TV나 PC 브라우저에서 크게 감상하세요.',
    },
    'cast-pdf-files-presentations-to-browser': {
      badge: '파일 • 회의·수업',
      shortTitle: 'PDF & 문서 브라우저 공유',
      title: '회의·수업용 PDF, 문서 및 프레젠테이션을 브라우저로 무선 공유하기',
      excerpt: 'USB나 케이블 없이 회의실·강의실 브라우저로 PDF 파일을 바로 띄우세요.',
    },
    'multi-browser-casting-up-to-3-screens': {
      badge: '멀티 화면 • 최대 3개 브라우저',
      shortTitle: '여러 브라우저 동시 시청 (≤3)',
      title: '여러 브라우저에서 동시에 화면 시청하기 (최대 3개 권장)',
      excerpt: '같은 주소를 열면 TV, PC, iPad 등 최대 3개 브라우저에서 동시에 시청할 수 있습니다.',
    },
    '30-languages-auto-system-localization': {
      badge: '현지화 • 30개 언어',
      shortTitle: '30개 언어 & 시스템 자동 감지',
      title: '30개 언어 지원 및 시스템 언어 자동 감지',
      excerpt: 'iOS 시스템 언어를 자동으로 감지하며 앱 내에서 30개 언어를 자유롭게 전환할 수 있습니다.',
    },
    'fix-iphone-screen-mirroring-lag': {
      badge: '문제 해결 • 성능',
      shortTitle: '미러링 끊김 해결',
      title: '무선 브라우저 미러링 지연 및 끊김을 줄이는 방법',
      excerpt: '5GHz Wi-Fi 사용, 저전력 모드 해제 등 부드러운 미러링을 위한 실용 팁.',
    },
    'same-wifi-bonjour-airplayx-local': {
      badge: '네트워크 • 로컬 Wi-Fi',
      shortTitle: 'airplayx.local 작동 원리',
      title: 'airplayx.local 및 로컬 Wi-Fi 검색 작동 방식 (클라우드 없음)',
      excerpt: 'Bonjour mDNS와 포트 80/8080 자동 전환으로 외부 서버 없이 연결하는 원리를 알아봅니다.',
    },
    'private-local-wifi-screen-mirroring': {
      badge: '개인정보 • 브라우저 캐스트',
      shortTitle: '수신 앱 불필요 & 로컬 보안',
      title: '브라우저 캐스트 & 100% 로컬 Wi-Fi: 수신 앱과 클라우드가 없는 이유',
      excerpt: '계정 로그인이나 외부 서버 업로드 없이 로컬 네트워크 안에서만 안전하게 전송됩니다.',
    },
  },
  'zh-tw': {
    'mirror-iphone-to-pc-browser': {
      badge: '螢幕鏡像 • Windows PC',
      shortTitle: 'iPhone 投屏到電腦瀏覽器',
      title: '免裝軟體將 iPhone 螢幕鏡像到 Windows PC 瀏覽器',
      excerpt: '接收端免裝 App，直接在 Chrome 或 Edge 開啟網頁即可觀看手機畫面。',
    },
    'mirror-iphone-to-mac-browser': {
      badge: '螢幕鏡像 • macOS',
      shortTitle: 'iPhone 投屏到 Mac 瀏覽器',
      title: '透過 Wi-Fi 將 iPhone 畫面鏡像到 Mac 的 Safari 或 Chrome',
      excerpt: '無需傳輸線，在 Mac 瀏覽器開啟 http://airplayx.local 即可進行簡報或展示。',
    },
    'cast-iphone-to-smart-tv-browser': {
      badge: '智慧電視 • 瀏覽器',
      shortTitle: '電視瀏覽器免裝投屏',
      title: '用 airplayx.local 將 iPhone 畫面投射到任何相容的智慧電視瀏覽器',
      excerpt: '電視免裝任何接收端 App！在電視內建瀏覽器輸入網址即可無線觀看。',
    },
    'live-camera-stream-iphone-to-screen': {
      badge: '即時相機 • 教學與展示',
      shortTitle: '即時相機投上瀏覽器',
      title: '將 iPhone 即時相機畫面投上瀏覽器大螢幕，輕鬆做教學與實物展示',
      excerpt: '把 iPhone 變成無線實物投影機，在教室或會議室瀏覽器即時觀看鏡頭畫面。',
    },
    'remote-camera-shutter-group-photos': {
      badge: '即時相機 • 遠端遙控拍照',
      shortTitle: '遠端預覽構圖與遙控快門',
      title: '即時相機與遠端遙控拍照：在別台裝置瀏覽器預覽構圖並按下快門',
      excerpt: '把手機架在遠處，在手邊的 iPad、電腦或另一支手機瀏覽器即時預覽並遠端拍照，幫伴侶拍照或多人合照更輕鬆。',
    },
    'cast-local-videos-photos-iphone-tv': {
      badge: '相簿媒體 • 照片與影片',
      shortTitle: '相簿照片、Live Photo 與影片',
      title: '將相簿照片、Live Photo 與本機影片投上相容瀏覽器大螢幕',
      excerpt: '一鍵把手機相簿裡的照片、實況照片與影片投上電視或電腦瀏覽器，家人重溫更盡興。',
    },
    'cast-pdf-files-presentations-to-browser': {
      badge: '檔案文件 • 會議與教學',
      shortTitle: 'PDF 與簡報無線投瀏覽器',
      title: '將 PDF、文件與簡報無線分享到瀏覽器，會議講解更直覺',
      excerpt: '免插隨身碟或傳輸線，直接把手機裡的 PDF 與簡報投上會議室或教室瀏覽器。',
    },
    'multi-browser-casting-up-to-3-screens': {
      badge: '多螢幕接收 • 最多 3 個',
      shortTitle: '多瀏覽器同時接收 (≤3)',
      title: '支援多個瀏覽器同時接收同一畫面（建議不超過 3 個）',
      excerpt: '只要在同一個 Wi-Fi 下開啟相同網址，電視、電腦與平板瀏覽器就能同時觀看。',
    },
    '30-languages-auto-system-localization': {
      badge: '多語言 • 30 種語言',
      shortTitle: '支援 30 種語言與跟隨系統',
      title: '內建 30 種語言本地化與自動跟隨系統語言',
      excerpt: '支援跟隨 iOS 系統語言並提供 30 種語言切換，搭配首次啟動引導快速上手。',
    },
    'fix-iphone-screen-mirroring-lag': {
      badge: '排錯指南 • 流暢度',
      shortTitle: '解決投屏卡頓與延遲',
      title: '如何減少無線瀏覽器投屏的延遲與卡頓，保持流暢體驗',
      excerpt: '善用 5 GHz Wi-Fi、關閉低耗電模式與保持前景執行的實用檢查清單。',
    },
    'same-wifi-bonjour-airplayx-local': {
      badge: '網路原理 • 區域網路',
      shortTitle: 'airplayx.local 連線原理',
      title: 'airplayx.local 與區域網路自動探索是如何運作的（零雲端）',
      excerpt: '深入了解 Bonjour mDNS、80/8080 連接埠自動切換與 iOS 本地網路權限。',
    },
    'private-local-wifi-screen-mirroring': {
      badge: '隱私安全 • 純瀏覽器投屏',
      shortTitle: '免裝接收端 & 區域網路隱私',
      title: '純瀏覽器投屏與 100% 區域網路隱私：為什麼免裝接收端與零雲端很重要',
      excerpt: '免註冊帳號、不經過第三方伺服器，機密簡報與家庭照片只留在您的 Wi-Fi 內。',
    },
  },
  'zh-cn': {
    'mirror-iphone-to-pc-browser': {
      badge: '屏幕镜像 • Windows 电脑',
      shortTitle: 'iPhone 投屏到 PC 浏览器',
      title: '免装软件将 iPhone 屏幕镜像到 Windows 电脑浏览器',
      excerpt: '接收端免装任何客户端，直接在 Chrome 或 Edge 打开网页即可观看手机画面。',
    },
    'mirror-iphone-to-mac-browser': {
      badge: '屏幕镜像 • macOS',
      shortTitle: 'iPhone 投屏到 Mac 浏览器',
      title: '通过 Wi-Fi 将 iPhone 画面镜像到 Mac 的 Safari 或 Chrome',
      excerpt: '无需数据线，在 Mac 浏览器访问 http://airplayx.local 即可轻松演示或分享屏幕。',
    },
    'cast-iphone-to-smart-tv-browser': {
      badge: '智能电视 • 浏览器',
      shortTitle: '电视浏览器免装投屏',
      title: '用 airplayx.local 将 iPhone 画面投射到兼容的智能电视浏览器',
      excerpt: '电视无需安装任何接收端 App！在电视自带浏览器输入网址即可无线观看。',
    },
    'live-camera-stream-iphone-to-screen': {
      badge: '实时相机 • 教学与演示',
      shortTitle: '实时相机投上浏览器',
      title: '将 iPhone 实时相机画面投上浏览器大屏，用于教学与实物展示',
      excerpt: '把 iPhone 变成无线实物展台，在教室投影仪或会议大屏浏览器上实时查看镜头画面。',
    },
    'remote-camera-shutter-group-photos': {
      badge: '实时相机 • 远程遥控拍照',
      shortTitle: '远程预览构图与遥控快门',
      title: '实时相机与远程遥控拍照：在另一台设备的浏览器预览构图并按下快门',
      excerpt: '把手机架在远处，在手边的 iPad、电脑或另一部手机浏览器中实时预览镜头并远程拍照，帮伴侣拍照、多人合影更轻松。',
    },
    'cast-local-videos-photos-iphone-tv': {
      badge: '相册媒体 • 照片与视频',
      shortTitle: '相册照片、Live Photo 与视频',
      title: '将相册照片、Live Photo 与本地视频投上任意浏览器大屏',
      excerpt: '家庭娱乐时一键把相册照片、Live Photo 与本地视频投上电视或电脑浏览器，大屏观看更尽兴。',
    },
    'cast-pdf-files-presentations-to-browser': {
      badge: '文件文档 • 会议与教学',
      shortTitle: 'PDF 与演示文稿投浏览器',
      title: '将 PDF、文档与演示文稿无线分享到浏览器，会议讲解更直观',
      excerpt: '无需 U 盘或数据线，直接把手机里的 PDF、文档和演示文稿投上会议室或教室浏览器。',
    },
    'multi-browser-casting-up-to-3-screens': {
      badge: '多端同看 • 最多 3 个',
      shortTitle: '多浏览器同时接收 (≤3)',
      title: '支持多个浏览器同时接收同一画面（建议同时连接不超过 3 个）',
      excerpt: '在同一 Wi-Fi 下用电视、电脑、iPad 打开同一网址即可同时观看，接收端免装任何客户端。',
    },
    '30-languages-auto-system-localization': {
      badge: '多语言 • 30 种语言',
      shortTitle: '支持 30 种语言与跟随系统',
      title: '内置 30 种语言本地化与自动跟随系统语言',
      excerpt: '支持跟随 iOS 系统语言并提供 30 种语言切换，搭配首次启动引导轻松上手。',
    },
    'fix-iphone-screen-mirroring-lag': {
      badge: '排查优化 • 流畅度',
      shortTitle: '解决投屏卡顿与延迟',
      title: '如何减少无线浏览器投屏的延迟和卡顿，保持流畅体验',
      excerpt: '切换 5 GHz Wi-Fi、关闭低电量模式以及保持前台运行的实用排查指南。',
    },
    'same-wifi-bonjour-airplayx-local': {
      badge: '网络原理 • 局域网',
      shortTitle: 'airplayx.local 工作原理',
      title: 'airplayx.local 与局域网自动发现是怎么工作的（零云端）',
      excerpt: '了解 Bonjour mDNS、80/8080 端口自动回退以及 iOS 本地网络权限如何实现无外网直连。',
    },
    'private-local-wifi-screen-mirroring': {
      badge: '隐私安全 • 纯浏览器投屏',
      shortTitle: '免装接收端 & 局域网隐私',
      title: '纯浏览器投屏与 100% 局域网隐私：为什么免装接收端与零云端很重要',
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
