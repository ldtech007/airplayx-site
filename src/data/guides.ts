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
  'mirror-iphone-to-hotel-tv-browser',
  'mirror-iphone-to-chromebook-browser',
  'mirror-iphone-to-projector',
] as const;

export type GuideSlug = (typeof GUIDE_SLUGS)[number];

const EN_GUIDES: GuideItem[] = [
  {
    slug: 'mirror-iphone-to-pc-browser',
    category: 'mirroring',
    badge: 'Mirroring • Windows PC',
    shortTitle: 'iPhone to PC Browser',
    title: 'Mirror iPhone to PC Browser: No Software Needed',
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
    title: 'Mirror iPhone to Mac via Safari or Chrome',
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
    title: 'Cast iPhone to a Compatible Smart TV Browser',
    excerpt:
      'Open http://airplayx.local or scan the QR code in your Smart TV’s web browser to mirror your iPhone screen, photos, and videos — no TV app needed.',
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
    title: 'Stream iPhone Live Camera to a Compatible Browser',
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
    title: 'Live Camera & Remote Shutter: Group Photos',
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
    title: 'Cast Photos & Videos to a Compatible Browser',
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
    title: 'Share PDFs & Presentations to a Browser',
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
    title: 'Cast to Multiple Browsers (Up to 3 Screens)',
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
    title: '30 Languages & Automatic System Detection',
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
    title: 'How to Reduce Lag & Stutter in Mirroring',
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
    title: 'How airplayx.local & Local Discovery Work',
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
    title: 'Browser Cast & 100% Local Wi-Fi: Zero Cloud',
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
  {
    slug: 'mirror-iphone-to-hotel-tv-browser',
    category: 'mirroring',
    badge: 'Mirroring • Hotel TV',
    shortTitle: 'iPhone to Hotel TV',
    title: 'Mirror iPhone to Hotel TV Browser, No Apple TV',
    excerpt:
      'Open the hotel TV browser and connect to Screen Mirroring: Browser Cast over room Wi-Fi or your iPhone hotspot. No Apple TV, cables, or TV app needed.',
    readTime: '4 min read',
    specPill: 'Hotel TV Browser • Wi-Fi or Hotspot',
    specs: [
      { label: 'Receiver App', value: 'None (TV Browser)' },
      { label: 'Network', value: 'Hotel Wi-Fi or iPhone Hotspot' },
      { label: 'Connection', value: 'Local address or QR code' },
      { label: 'Simultaneous', value: 'Up to 3 browsers' },
    ],
    steps: [
      {
        title: 'Check the hotel TV has a usable web browser',
        body: 'Most modern hotel TVs (Samsung, LG, Sony, Android TV) have a built-in web browser — open it and confirm you can type a web address. If the TV is locked to a hotel portal with no browser, use your laptop’s browser instead.',
      },
      {
        title: 'Connect your iPhone and the TV to the same network',
        body: 'Join both devices to the hotel Wi-Fi first. Hotel networks often isolate devices from each other, so if the TV cannot reach your phone, open the numeric IP address shown in the app instead of http://airplayx.local.',
      },
      {
        title: 'If hotel Wi-Fi blocks device-to-device traffic, use your iPhone Personal Hotspot',
        body: 'Turn on Personal Hotspot on your iPhone and connect the TV to it. Your phone and the TV now share a local network, so open the address shown in the app in the TV browser. The mirrored stream travels directly between the two devices over that local network.',
      },
      {
        title: 'Open the address in the TV browser and start Screen Mirroring',
        body: 'Scan the QR code or type the local address into the TV browser, then choose Screen Mirroring in Screen Mirroring: Browser Cast and start iOS Screen Broadcast. Your iPhone screen appears on the hotel TV within seconds.',
      },
      {
        title: 'Watch your photos, videos, and apps on the big screen',
        body: 'Show trip photos, downloaded videos, maps, or a presentation from your phone. Note that some streaming apps block screen capture, so protected playback may show a black screen — your own photos and videos play fine.',
      },
    ],
    checklist: [
      'Allow Local Network permission for the app in iOS Settings.',
      'If the TV browser cannot resolve airplayx.local, use the numeric IP address shown in the app.',
      'Keep your iPhone screen awake — iOS pauses screen capture when the device locks.',
    ],
    faqs: [
      {
        q: 'Do I need an Apple TV or Chromecast in the hotel room?',
        a: 'No. The hotel TV’s built-in browser is the receiver — just open the local address shown in the app. No extra hardware or TV app is needed.',
      },
      {
        q: 'Will hotel Wi-Fi work, or do I need my Personal Hotspot?',
        a: 'Try the hotel Wi-Fi first. If the TV cannot see your iPhone — common when the network isolates devices — switch the TV to your iPhone Personal Hotspot and use the numeric IP address shown in the app.',
      },
      {
        q: 'Does mirroring over a hotspot use up my mobile data?',
        a: 'The mirrored screen travels directly between your iPhone and the TV over the local hotspot network, so the stream itself does not use mobile data. Anything the TV itself loads from the internet while on your hotspot does use data, so keep the TV’s own streaming apps closed while you mirror.',
      },
    ],
  },
  {
    slug: 'mirror-iphone-to-chromebook-browser',
    category: 'mirroring',
    badge: 'Mirroring • Chromebook',
    shortTitle: 'iPhone to Chromebook',
    title: "Mirror iPhone to Chromebook Without a Receiver",
    excerpt:
      "Yes — mirror an iPhone to a Chromebook without an Apple TV or receiver app. Open Chrome, go to the local address in Screen Mirroring: Browser Cast, same Wi-Fi.",
    readTime: '3 min read',
    specPill: 'Chrome on ChromeOS • Local Wi-Fi',
    specs: [
      { label: 'Receiver App', value: 'None (Chrome browser)' },
      { label: 'Connection', value: 'Local Wi-Fi (IP / QR)' },
      { label: 'Simultaneous', value: 'Up to 3 browsers' },
      { label: 'Sender', value: 'iPhone / iPad, iOS 16+' },
    ],
    steps: [
      {
        title: 'Connect the iPhone and Chromebook to the same Wi-Fi',
        body: 'Join both devices to the same local network. On school or office Wi-Fi, devices are sometimes isolated from each other — if the Chromebook cannot reach your phone, try a network you control, such as your iPhone Personal Hotspot with the Chromebook joined to it.',
      },
      {
        title: 'Start Screen Mirroring in the app',
        body: 'Open Screen Mirroring: Browser Cast on your iPhone or iPad and choose Screen Mirroring. The app shows a local web address and a QR code for the receiver.',
      },
      {
        title: 'Open the local address in Chrome on the Chromebook',
        body: 'Type the displayed address into Chrome on the Chromebook. If http://airplayx.local does not resolve, use the numeric IP address shown in the app instead. Nothing needs to be installed on the Chromebook.',
      },
      {
        title: 'Start iOS Screen Broadcast and present',
        body: 'Follow the in-app prompt to start iOS Screen Broadcast. Your iPhone screen appears in the Chrome tab within seconds — handy for showing a phone-only app, photos, or a live demo on a classroom Chromebook or a projector connected to it.',
      },
    ],
    checklist: [
      'Allow Local Network permission for the app in iOS Settings.',
      'Keep the Chromebook plugged in and its screen awake during a long presentation.',
      'Use the numeric IP address if the school network blocks .local names.',
    ],
    faqs: [
      {
        q: 'Can a Chromebook receive AirPlay from an iPhone?',
        a: 'Chromebooks do not have a built-in AirPlay receiver, so the iPhone Screen Mirroring menu will not list one. The browser route avoids that: Chrome on the Chromebook opens the local address from Screen Mirroring: Browser Cast and acts as the receiver, with no extension or receiver app to install.',
      },
      {
        q: 'Does this work on a school-managed Chromebook?',
        a: 'It only needs Chrome and a shared local network, so there is nothing to install — useful when you cannot add apps. If the school Wi-Fi isolates devices from each other, the page will not load; joining the Chromebook to your iPhone Personal Hotspot puts both on one local network instead.',
      },
      {
        q: 'Can students watch on their own Chromebooks at the same time?',
        a: 'Up to 3 browsers can watch the same session at once, which suits a small group gathered around a few Chromebooks. For a whole class, mirror to one Chromebook connected to the classroom projector or display.',
      },
    ],
  },
  {
    slug: 'mirror-iphone-to-projector',
    category: 'mirroring',
    badge: 'Mirroring • Projector',
    shortTitle: 'iPhone to Projector',
    title: 'Mirror iPhone to a Projector Without Apple TV',
    excerpt:
      'Mirror your iPhone to a classroom or meeting-room projector with no Apple TV: open the local address from Screen Mirroring: Browser Cast in a browser.',
    readTime: '3 min read',
    specPill: 'Projector + Browser • Local Wi-Fi',
    specs: [
      { label: 'Receiver App', value: 'None (web browser)' },
      { label: 'Connection', value: 'Local Wi-Fi (IP / QR)' },
      { label: 'Simultaneous', value: 'Up to 3 browsers' },
      { label: 'Sender', value: 'iPhone / iPad, iOS 16+' },
    ],
    steps: [
      {
        title: 'Give the projector a browser',
        body: 'Most projectors have no browser of their own, so connect a laptop to the projector by HDMI and use Chrome, Edge, or Safari on that laptop as the receiver. A smart projector with a built-in browser can open the address directly.',
      },
      {
        title: 'Put the iPhone and receiver on the same Wi-Fi',
        body: 'Join the iPhone and the laptop (or smart projector) to the same local network. If classroom or office Wi-Fi isolates devices from each other, join the laptop to your iPhone Personal Hotspot instead.',
      },
      {
        title: 'Start Screen Mirroring in the app',
        body: 'Open Screen Mirroring: Browser Cast on your iPhone or iPad and choose Screen Mirroring. The app shows a local web address and a QR code for the receiver.',
      },
      {
        title: 'Open the address, broadcast, and go full screen',
        body: 'Type the displayed address into the browser on the laptop. If http://airplayx.local does not resolve, use the numeric IP address shown in the app. Then start iOS Screen Broadcast from the in-app prompt and put the browser in full screen so only your iPhone screen fills the projector.',
      },
    ],
    checklist: [
      'Allow Local Network permission for the app in iOS Settings.',
      'Test the HDMI input and browser full screen before your class or meeting starts.',
      'Turn on Do Not Disturb so notifications do not appear on the big screen.',
    ],
    faqs: [
      {
        q: 'My projector has no browser or Wi-Fi. Can I still mirror?',
        a: 'Yes, as long as a laptop connected to the projector by HDMI can open a browser. The laptop receives your iPhone screen over local Wi-Fi and the projector simply displays the laptop screen, so the projector itself needs no wireless features.',
      },
      {
        q: 'What if there is no usable Wi-Fi in the room?',
        a: 'Turn on Personal Hotspot on the iPhone and join the laptop to it. That puts both devices on one local network you control, which is also the usual fix when school or office Wi-Fi isolates devices from each other.',
      },
      {
        q: 'Will the picture lag behind my voice?',
        a: 'Mirroring over Wi-Fi always adds some delay, so it suits slides, photos, demos, and walkthroughs better than fast games. A strong 5 GHz network, the receiver close to the router, and fewer busy apps on the iPhone all help keep it smooth.',
      },
    ],
  },
];

const LOCALIZED_OVERRIDES: Partial<Record<LocaleCode, Partial<Record<GuideSlug, LocalizedGuideOverride>>>> = {
  ja: {
    'mirror-iphone-to-projector': {
      badge: "ミラーリング • プロジェクター",
      shortTitle: "iPhoneからプロジェクターへ",
      title: "Apple TVなしでiPhone画面をプロジェクターに映す方法",
      excerpt: "Apple TVなしで教室や会議室のプロジェクターにiPhoneを映せます。Screen Mirroring: Browser Castのローカルアドレスをブラウザで開くだけです。",
      steps: [
        {
          title: "プロジェクターにブラウザを用意する",
          body: "多くのプロジェクターにはブラウザがないので、ノートPCをHDMIでつなぎ、ChromeやEdge、Safariを受信側にします。ブラウザ内蔵のスマートプロジェクターなら直接開けます。"
        },
        {
          title: "iPhoneと受信側を同じWi-Fiにつなぐ",
          body: "iPhoneとノートPC（またはスマートプロジェクター）を同じネットワークにつなぎます。教室や会社のWi-Fiで端末同士が分離されている場合は、ノートPCをiPhoneのインターネット共有につなぎましょう。"
        },
        {
          title: "アプリでスクリーンミラーリングを開始する",
          body: "iPhoneまたはiPadでScreen Mirroring: Browser Castを開き、スクリーンミラーリングを選ぶと、ローカルアドレスとQRコードが表示されます。"
        },
        {
          title: "アドレスを開いて全画面表示する",
          body: "表示されたアドレスをノートPCのブラウザに入力します。http://airplayx.local が開けないときは数字のIPアドレスを使ってください。アプリの案内で画面ブロードキャストを開始し、ブラウザを全画面にすればiPhone画面だけが映ります。"
        },
      ],
      checklist: [
        "iOSの設定でアプリのローカルネットワーク許可をオンにする。",
        "授業や会議の前にHDMI入力とブラウザの全画面表示を試しておく。",
        "通知が大画面に出ないよう、おやすみモードをオンにする。",
      ],
      faqs: [
        {
          q: "ブラウザもWi-Fiもないプロジェクターでも映せますか？",
          a: "はい。HDMIでつないだノートPCでブラウザが開ければ大丈夫です。ノートPCがローカルWi-FiでiPhone画面を受け取り、プロジェクターはその画面を表示するだけなので、無線機能は不要です。"
        },
        {
          q: "部屋に使えるWi-Fiがない場合は？",
          a: "iPhoneのインターネット共有をオンにしてノートPCをつなぎましょう。自分で管理できる同じネットワークになり、学校や会社のWi-Fiで端末が分離される場合の対処にもなります。"
        },
        {
          q: "映像は声より遅れますか？",
          a: "Wi-Fiミラーリングには多少の遅延があるため、速いゲームよりスライド、写真、デモ、操作説明に向いています。5GHzの安定したネットワークと、ルーターに近い受信側が滑らかさの助けになります。"
        },
      ],
    },
    'mirror-iphone-to-pc-browser': {
      badge: 'ミラーリング • Windows PC',
      shortTitle: 'iPhoneからPCブラウザへ',
      title: 'ソフト不要でiPhone画面をWindows PCのブラウザにミラーリングする方法',
      excerpt: '受信アプリなしでChromeやEdgeにiPhone/iPad画面をリアルタイムでミラーリングできます。',
      steps: [
        {
          title: "iPhoneとWindows PCを同じWi-Fiに接続する",
          body: "両方の端末が同じルーターのネットワークにつながっていることを確認してください。クライアント分離が有効なゲストWi-Fiは避けましょう。"
        },
        {
          title: "アプリでスクリーンミラーリングを開始する",
          body: "iPhoneまたはiPadで「Screen Mirroring: Browser Cast」を開き、「スクリーンミラーリング」を選ぶと、ローカルブラウザサーバーが起動します。"
        },
        {
          title: "PCのChromeまたはEdgeでローカルURLを開く",
          body: "表示されたローカルアドレスをChromeやEdgeに入力してください（ノートPCやタブレットならQRコードの読み取りでもOKです）。"
        },
        {
          title: "iOSの画面ブロードキャストを開始する",
          body: "アプリ内の案内に従って画面ブロードキャストを開始すると、数秒でiPhoneの画面がPCのブラウザに映ります。"
        },
      ],
      checklist: [
        "iOSの設定でアプリの「ローカルネットワーク」許可をオンにする。",
        "遅延を抑えるなら5GHz Wi-Fi、PCは有線LAN接続がおすすめ。",
        "WebRTCの互換性を高めるため、ChromeやEdgeは最新版を使う。",
      ],
      faqs: [
        {
          q: "Windows用のドライバや受信ソフトは必要ですか？",
          a: "不要です。アプリに表示されたローカルアドレスをWindowsのChromeやEdgeで開くだけで使えます。受信アプリは必要ありません。"
        },
        {
          q: "USB接続でも使えますか？それともWi-Fiだけですか？",
          a: "Wi-Fi経由のみです。ローカルWi-Fiを通じてブラウザへ直接ワイヤレス配信します。"
        },
      ],
    },
    'mirror-iphone-to-mac-browser': {
      badge: 'ミラーリング • macOS',
      shortTitle: 'iPhoneからMacブラウザへ',
      title: 'Wi-Fi経由でiPhone画面をMacのSafariやChromeにミラーリング',
      excerpt: 'ケーブル不要でMacのブラウザへ画面共有。プレゼンやアプリ検証に最適です。',
      steps: [
        {
          title: "iPhoneとMacを同じWi-Fiに接続する",
          body: "iPhoneとMacの両方が同じローカルWi-Fiネットワークにつながっていることを確認してください。"
        },
        {
          title: "Macで http://airplayx.local を開く",
          body: "macOSのSafariやChromeで http://airplayx.local にアクセスするか、アプリに表示されたIPアドレスを入力してください。"
        },
        {
          title: "ミラーリング／カメラ／写真／ファイルから選ぶ",
          body: "iOSアプリで使いたいモードを選んで、Macのブラウザへの配信を開始します。"
        },
        {
          title: "Macのブラウザで全画面表示する",
          body: "SafariやChromeを全画面表示にすれば、プレゼンやアプリのデモがすっきり映せます。"
        },
      ],
      checklist: [
        "iPhoneとMacが同じローカルWi-Fiにつながっていること。",
        "macOSでは最新版のSafari、Chrome、Edgeを使う。",
      ],
      faqs: [
        {
          q: "古いMacでも使えますか？",
          a: "はい。標準的なWebブラウザ（Safari、Chrome、Edge）を使う仕組みなので、Mac本体がAirPlayレシーバーに対応しているかどうかに関係なく、どのMacでも使えます。"
        },
      ],
    },
    'cast-iphone-to-smart-tv-browser': {
      badge: 'スマートTV • ブラウザ',
      shortTitle: 'テレビブラウザへキャスト',
      title: 'airplayx.localでスマートTVのブラウザにiPhone画面を映す方法',
      excerpt: 'テレビにアプリを入れる必要はありません。内蔵ブラウザで http://airplayx.local を開くだけです。',
      steps: [
        {
          title: "iPhoneでアプリを起動する",
          body: "iPhoneとスマートTVを同じWi-Fiに接続し、「Screen Mirroring: Browser Cast」を開きます。"
        },
        {
          title: "スマートTV内蔵のWebブラウザを開く",
          body: "スマートTVのWebブラウザを起動してください（Samsung、LG、Sony、Android TVなど、対応ブラウザを搭載したモデル）。"
        },
        {
          title: "http://airplayx.local か表示されたIPを入力する",
          body: "http://airplayx.local を入力してください。テレビのブラウザで「.local」が解決できない場合は、アプリに表示された数字のIPアドレスを使ってください。"
        },
        {
          title: "ミラーリング／写真／動画から選ぶ",
          body: "アプリで共有したいものを選ぶと、テレビのブラウザにそのままライブで映ります。"
        },
      ],
      checklist: [
        "スマートTVにWebRTC／HTML5動画対応のモダンなブラウザが搭載されていること。",
        "テレビで「.local」が解決できない場合は、アプリ表示の数字IPアドレスを使う。",
      ],
      faqs: [
        {
          q: "テレビにDLNAやAirPlay機能は必要ですか？",
          a: "不要です。テレビのWebブラウザだけで完結するので、DLNAやAirPlayに対応していなくても使えます。"
        },
      ],
    },
    'live-camera-stream-iphone-to-screen': {
      badge: 'ライブカメラ • 授業・実演',
      shortTitle: 'ライブカメラをブラウザへ',
      title: 'iPhoneのライブカメラをブラウザに映して実演・授業する方法',
      excerpt: '書画カメラのようにiPhoneカメラをブラウザへリアルタイム配信できます。',
      steps: [
        {
          title: "アプリでライブカメラを開く",
          body: "ライブカメラモードを選ぶと、iPhoneのカメラ映像がローカルWi-Fi経由で配信されます。"
        },
        {
          title: "ブラウザで受信ページを開く",
          body: "QRコードを読み取るか、教室のプロジェクター用PCや大画面のChrome、Safari、Edgeでローカルアドレスを開いてください。"
        },
        {
          title: "映したいものの上にiPhoneをセットする",
          body: "スタンドにiPhoneを取り付ければ、実物商品や手書きメモ、実験の様子をリアルタイムで映せます。"
        },
        {
          title: "必要に応じてリモートで撮影する",
          body: "ブラウザ側のリモートシャッターを使えば、配信中でも高解像度のスナップショットを保存できます。"
        },
      ],
      checklist: [
        "求められたらカメラとマイクの許可を与える。",
        "映す物や書類には十分な明るさを確保する。",
      ],
      faqs: [
        {
          q: "背面カメラを使えば書類の文字もくっきり映りますか？",
          a: "はい。iPhoneの高解像度な背面カメラ映像を配信できるので、書類や商品の実演でもシャープに映ります。"
        },
      ],
    },
    'remote-camera-shutter-group-photos': {
      badge: 'ライブカメラ • 遠隔シャッター',
      shortTitle: '遠隔カメラ＆集合写真',
      title: '別端末のブラウザで構図を確認しながら遠隔シャッターで撮影する方法',
      excerpt: 'iPadやPC、もう1台のスマホのブラウザでカメラ映像をプレビューし、遠隔でシャッターを切れます。',
      steps: [
        {
          title: "iPhoneをスタンドや三脚に固定する",
          body: "撮りたい構図の位置にiPhoneを置き、アプリでライブカメラを選びます。"
        },
        {
          title: "別の端末でブラウザプレビューを開く",
          body: "iPadや別のスマホ、ノートPCのブラウザでQRコードを読み取ると、iPhoneのカメラに映っている映像がそのまま見えます。"
        },
        {
          title: "撮影前に構図とポーズを確認する",
          body: "ブラウザのライブプレビューを見ながら、パートナーのポートレートや集合写真の並びを整えたり、自分も画角に入ったりできます。"
        },
        {
          title: "ブラウザからリモートシャッターを押す",
          body: "ブラウザ上のリモートシャッターボタンをタップすれば、フル解像度の写真をそのまま撮影できます。"
        },
      ],
      checklist: [
        "撮影した写真がiPhoneに保存されるよう「写真（追加のみ）」の許可を与える。",
        "両方の端末を同じローカルWi-Fiにつないでおく。",
      ],
      faqs: [
        {
          q: "2台目のスマホやiPadにもアプリが必要ですか？",
          a: "不要です。2台目のスマホやiPadではSafariやChromeでQRコードのリンクを開くだけで、プレビューとシャッター操作ができます。"
        },
      ],
    },
    'cast-local-videos-photos-iphone-tv': {
      badge: 'メディア • 写真・Live Photo・動画',
      shortTitle: '写真・Live Photo・動画配信',
      title: '写真・Live Photo・ローカル動画を対応ブラウザへキャスト',
      excerpt: 'クラウドにアップロードせず、家族の写真や動画をテレビやPCのブラウザで楽しめます。',
      steps: [
        {
          title: "アプリを開いてブラウザを接続する",
          body: "テレビ、ノートPC、タブレットのブラウザでQRコードを読み取るか、ローカルアドレスを入力してください。"
        },
        {
          title: "アプリで写真または動画を選ぶ",
          body: "iPhoneのライブラリから写真、Live Photos、ローカル動画を選びます。"
        },
        {
          title: "大きなブラウザ画面で一緒に見る",
          body: "メディアはクラウドにアップロードされることなく、ローカルWi-Fi経由でブラウザへ直接配信されます。"
        },
      ],
      checklist: [
        "求められたら写真ライブラリへのアクセスを許可する。",
        "大きなローカル動画をキャストしている間は、アプリを前面で開いたままにする。",
      ],
      faqs: [
        {
          q: "Live Photosには対応していますか？",
          a: "はい。通常の写真、Live Photos、ローカル動画を接続中のブラウザへそのまま共有できます。"
        },
      ],
    },
    'cast-pdf-files-presentations-to-browser': {
      badge: 'ファイル • 会議・授業',
      shortTitle: 'PDF・資料をブラウザへ',
      title: 'PDF・ドキュメント・プレゼン資料をブラウザへワイヤレス共有',
      excerpt: 'USBメモリやケーブルなしで、会議室や教室のブラウザへPDF資料をすぐ表示できます。',
      steps: [
        {
          title: "発表用PCのブラウザを接続する",
          body: "会議室や教室のPCでChrome、Safari、Edgeを開き、アプリのローカルアドレスにアクセスします。"
        },
        {
          title: "アプリでファイルを選ぶ",
          body: "iOSの「ファイル」アプリからPDF、ドキュメント、プレゼン資料を選びます。"
        },
        {
          title: "大画面でワイヤレスに発表する",
          body: "ドキュメントがブラウザにきれいに表示され、会議や授業ですぐに使えます。"
        },
      ],
      checklist: [
        "発表用PCとiPhoneが同じローカルWi-Fiにつながっていることを確認する。",
        "どのブラウザでもレイアウトが崩れにくいPDF形式がおすすめ。",
      ],
      faqs: [
        {
          q: "参加者が自分のブラウザで同じ画面を見ることもできますか？",
          a: "はい。同じWi-Fi上の複数のブラウザで同時にアドレスを開けます（同時接続は3つまでがおすすめです）。"
        },
      ],
    },
    'multi-browser-casting-up-to-3-screens': {
      badge: 'マルチ画面 • 最大3ブラウザ',
      shortTitle: '複数ブラウザ同時視聴 (≤3)',
      title: '複数のブラウザで同時に視聴する方法（最大3台まで推奨）',
      excerpt: '同じURLを開くだけで、テレビ・PC・iPadなど複数のブラウザで同時に画面を共有できます。',
      steps: [
        {
          title: "iPhoneでセッションを開始する",
          body: "アプリでスクリーンミラーリング、ライブカメラ、写真、ファイルのいずれかを起動します。"
        },
        {
          title: "他のブラウザでも同じアドレスを開く",
          body: "同じWi-Fi上の2台目、3台目の端末で同じローカルURLを開くか、QRコードを読み取ります。"
        },
        {
          title: "同時接続は3つまでに抑える",
          body: "複数のブラウザが同時接続できますが、3つまでに抑えるとフレームレートが滑らかで遅延も小さく保てます。"
        },
      ],
      checklist: [
        "2〜3つのブラウザへ同時配信するときは5GHz Wi-Fiを使う。",
        "スムーズな再生のために同時接続ブラウザは3つまでにする。",
      ],
      faqs: [
        {
          q: "なぜ同時接続は3つまでが推奨なのですか？",
          a: "接続したブラウザはそれぞれiPhoneからWi-Fi経由でストリームを受け取ります。3つまでに抑えることで、スマホやルーターに負荷をかけずスムーズに動作します。"
        },
      ],
    },
    '30-languages-auto-system-localization': {
      badge: '多言語 • 30言語対応',
      shortTitle: '30言語＆システム言語連動',
      title: '30言語対応とシステム言語の自動検出',
      excerpt: 'システム言語への自動追従と30言語のアプリ内切り替えに対応し、初回ガイドも収録。',
      steps: [
        {
          title: "システム言語を自動で検出",
          body: "アプリをインストールすると、対応する30のロケールの中からiPhoneやiPadのシステム言語に自動で一致します。"
        },
        {
          title: "アプリ内でいつでも言語を切り替え可能",
          body: "端末のデフォルトと違う言語を使いたい場合は、アプリ内の言語設定を開いてください。"
        },
        {
          title: "内蔵の機能ガイドを活用",
          body: "初回起動時のオンボーディングとアプリ内ガイドが、スクリーンミラーリング、ライブカメラ、写真、ファイルの使い方をあなたの言語で案内します。"
        },
      ],
      checklist: [
        "30言語フル対応とシステム連動を使うにはv1.5以降にアップデートする。",
        "初めてキャストする場合は、アプリ内の機能ガイドを確認する。",
      ],
      faqs: [
        {
          q: "iPhoneのシステム言語を変えずにアプリの言語だけ変えられますか？",
          a: "はい。アプリの設定から対応する30言語のいずれかを直接選べます。システム言語に連動させる設定のままでも構いません。"
        },
      ],
    },
    'fix-iphone-screen-mirroring-lag': {
      badge: 'トラブル対処 • 低遅延',
      shortTitle: '遅延・カクつきを改善',
      title: 'ワイヤレスブラウザミラーリングの遅延やカクつきを抑える設定ガイド',
      excerpt: '5GHz Wi-Fiの活用や低電力モードの解除など、滑らかな配信のためのポイント。',
      steps: [
        {
          title: "両端末を5GHz Wi-Fiに切り替える",
          body: "2.4GHz帯は帯域が狭く干渉も多い帯域です。iPhoneと受信側の両方を5GHzに接続すると、遅延が大幅に減ります。"
        },
        {
          title: "iPhoneの低電力モードをオフにする",
          body: "iOSの低電力モードはハードウェア動画エンコードやバックグラウンド通信を抑制します。ミラーリング中はオフにしてください。"
        },
        {
          title: "同時接続は3つまでに抑える",
          body: "ルーターから離れている場合は、余分なブラウザタブを閉じ、受信側を3つまでにするとフレームレートが安定します。"
        },
      ],
      checklist: [
        "安定したセッションのためにアプリを前面で開いたままにし、前面維持のヒントに従う。",
        "Chrome、Safari、Edgeは最新版を使う。",
      ],
      faqs: [
        {
          q: "iPhoneをロックするとミラーリングが止まるのはなぜですか？",
          a: "iOSは端末がロックされるとReplayKitの画面キャプチャを一時停止します。ミラーリング中は画面を点けたままにしてください。"
        },
      ],
    },
    'same-wifi-bonjour-airplayx-local': {
      badge: 'ネットワーク • ローカルWi-Fi',
      shortTitle: 'airplayx.localの仕組み',
      title: 'airplayx.localとローカルWi-Fi接続の仕組み（クラウド不要）',
      excerpt: 'Bonjour mDNSとポート80/8080自動フォールバックによるローカル接続の仕組みを解説。',
      steps: [
        {
          title: "iPhone上で内蔵HTTP＋WebSocketサーバーが起動",
          body: "アプリはiPhoneのWi-Fiインターフェース上のポート80（使用中なら8080）にバインドします。"
        },
        {
          title: "Bonjourがairplayx.localを通知",
          body: "mDNSが、QRコードや数字IPとあわせて覚えやすいホスト名 http://airplayx.local をブロードキャストします。"
        },
        {
          title: "ブラウザがLAN経由で直接接続",
          body: "HTML5、WebSocketシグナリング、WebRTCメディアのパケットはすべてルーターのローカルサブネット内にとどまります。"
        },
      ],
      checklist: [
        "iOSの設定で「ローカルネットワーク」許可が有効になっていることを確認する。",
        "会社のWi-FiやホテルのWi-FiでmDNSがブロックされている場合は、アプリ表示の数字IPアドレスを使う。",
      ],
      faqs: [
        {
          q: "airplayx.localはインターネットなしでも使えますか？",
          a: "はい。Wi-Fiルーターの電源が入っていて両端末が接続されていれば、インターネットがなくてもブラウザキャストは動作します。"
        },
      ],
    },
    'private-local-wifi-screen-mirroring': {
      badge: 'プライバシー • ブラウザキャスト',
      shortTitle: '受信アプリ不要＆ローカル保護',
      title: 'ブラウザキャスト＆100%ローカルWi-Fi：受信アプリ不要で安全な理由',
      excerpt: 'アカウント不要・クラウド中継なしで、社内資料やプライベート映像を安全に共有。',
      steps: [
        {
          title: "Windows、Mac、iPad、スマホ、スマートTVのブラウザで動作",
          body: "プラットフォームごとの受信アプリを探し回る必要はありません。Chrome、Safari、Edge、または対応するTVブラウザを開くだけです。"
        },
        {
          title: "アカウント登録の壁なし",
          body: "アカウントを作ったりSNSと連携したりせず、アプリを開いてすぐにキャストを始められます。"
        },
        {
          title: "機密スライドやプライベートな写真でも安心",
          body: "プレゼン資料、家族写真、Live Photos、プライベートな動画が第三者のメディアサーバーに触れることはありません。"
        },
      ],
      checklist: [
        "インターネットのない独立したスタジオやオフィスのWi-Fiでも動作する。",
        "30言語に対応し、システム言語の自動検出も可能。",
      ],
      faqs: [
        {
          q: "なぜアプリは「ローカルネットワーク」の許可を求めるのですか？",
          a: "iOSでは、アプリがローカルWebページをホストしてWi-Fi上のブラウザへ直接配信するために「ローカルネットワーク」許可が必要なためです。"
        },
      ],
    },
    'mirror-iphone-to-hotel-tv-browser': {
      badge: "ミラーリング • ホテルTV",
      shortTitle: "iPhoneからホテルTVへ",
      title: "ホテルのテレビのブラウザにiPhone画面をミラーリングする方法：Apple TV不要",
      excerpt: "ホテルTV内蔵のブラウザを開き、客室Wi-FiかiPhoneのテザリングで「Screen Mirroring: Browser Cast」に接続するだけ。Apple TVもケーブルも、テレビ側のアプリも不要です。",
      steps: [
        {
          title: "ホテルのテレビに使えるブラウザがあるか確認する",
          body: "最近のホテルTV（Samsung、LG、Sony、Android TV）の多くはWebブラウザを内蔵しています。ブラウザを開き、URLを入力できるか確認してください。ホテルのポータル画面に固定されてブラウザが使えない場合は、ノートPCのブラウザを使いましょう。"
        },
        {
          title: "iPhoneとテレビを同じネットワークに接続する",
          body: "まず両方をホテルのWi-Fiにつなぎます。ホテルのWi-Fiは端末同士の通信を分離していることが多く、その場合は http://airplayx.local が解決できないことがあります。そのときはアプリに表示された数字のIPアドレスを使ってください。"
        },
        {
          title: "ホテルWi-Fiで端末同士がつながらない場合はiPhoneのテザリングを使う",
          body: "iPhoneで「インターネット共有」をオンにして、テレビをそのテザリングに接続します。iPhoneとテレビが同じローカルネットワークになるので、テレビのブラウザでアプリに表示されたアドレスを開いてください。ミラーリングの映像は2台の間を直接行き来します。"
        },
        {
          title: "テレビのブラウザでアドレスを開き、スクリーンミラーリングを開始する",
          body: "QRコードを読み取るか、テレビのブラウザにローカルアドレスを入力し、アプリで「スクリーンミラーリング」を選んでiOSの画面ブロードキャストを開始します。数秒でiPhoneの画面がホテルのテレビに映ります。"
        },
        {
          title: "写真や動画、アプリを大画面で見る",
          body: "旅行の写真、ダウンロード済みの動画、地図、プレゼン資料などを大画面で表示できます。一部の動画配信アプリは画面キャプチャをブロックするため、保護された再生画面が真っ黒になる場合があります。自分の写真や動画はそのまま映せます。"
        },
      ],
      checklist: [
        "iOSの設定でアプリの「ローカルネットワーク」許可をオンにする。",
        "テレビのブラウザで airplayx.local が開けない場合は、アプリに表示された数字のIPアドレスを使う。",
        "iPhoneの画面を点けたままにする。ロックするとiOSが画面キャプチャを一時停止します。",
      ],
      faqs: [
        {
          q: "ホテルの部屋にApple TVやChromecastは必要ですか？",
          a: "不要です。ホテルTV内蔵のブラウザが受信側になります。アプリに表示されたローカルアドレスを開くだけで、追加の機器やテレビ用アプリは必要ありません。"
        },
        {
          q: "ホテルのWi-Fiで使えますか？テザリングが必要ですか？",
          a: "まずはホテルのWi-Fiをお試しください。ネットワークが端末同士を分離していてテレビからiPhoneが見えない場合は、テレビをiPhoneのテザリングに切り替え、アプリに表示された数字のIPアドレスを使ってください。"
        },
        {
          q: "テザリングでミラーリングするとモバイルデータを使いますか？",
          a: "ミラーリングの映像はiPhoneとテレビの間のローカルネットワークを直接行き来するため、映像そのものはモバイルデータを使いません。ただしテザリング中にテレビ自体がインターネットから読み込むものはデータ通信を使うので、ミラーリング中はテレビ側の動画アプリなどは閉じておきましょう。"
        },
      ],
    },
    'mirror-iphone-to-chromebook-browser': {
      badge: 'ミラーリング • Chromebook',
      shortTitle: 'iPhoneからChromebookへ',
      title: 'AirPlayレシーバー不要でiPhone画面をChromebookにミラーリングする方法',
      excerpt: 'はい、Apple TVも受信アプリもなしでiPhoneをChromebookにミラーリングできます。ChromebookのChromeで「Screen Mirroring: Browser Cast」に表示されたローカルアドレスを開くだけで、同じWi-Fi経由でiPhoneの画面がブラウザに映ります。',
      steps: [
        {
          title: 'iPhoneとChromebookを同じWi-Fiに接続する',
          body: '両方の端末を同じローカルネットワークにつないでください。学校や職場のWi-Fiでは端末同士が分離されていることがあります。その場合は、iPhoneのインターネット共有にChromebookをつなぐなど、自分で管理できるネットワークを試してください。',
        },
        {
          title: 'アプリでスクリーンミラーリングを開始する',
          body: 'iPhoneまたはiPadで「Screen Mirroring: Browser Cast」を開き、「スクリーンミラーリング」を選ぶと、受信用のローカルアドレスとQRコードが表示されます。',
        },
        {
          title: 'ChromebookのChromeでローカルアドレスを開く',
          body: '表示されたアドレスをChromebookのChromeに入力してください。http://airplayx.local が解決できない場合は、アプリに表示された数字のIPアドレスを使ってください。Chromebook側にインストールするものはありません。',
        },
        {
          title: '画面ブロードキャストを開始して発表する',
          body: 'アプリ内の案内に従って画面ブロードキャストを開始すると、数秒でiPhoneの画面がChromeのタブに映ります。スマホ専用アプリや写真、実演を教室のChromebookや接続したプロジェクターで見せるのに便利です。',
        },
      ],
      checklist: [
        'iOSの設定でアプリの「ローカルネットワーク」許可をオンにする。',
        '長い発表の間はChromebookを電源につなぎ、画面が消えないようにする。',
        '学校のネットワークで「.local」が使えない場合は数字のIPアドレスを使う。',
      ],
      faqs: [
        {
          q: 'ChromebookはiPhoneのAirPlayを受信できますか？',
          a: 'ChromebookにはAirPlayレシーバーが内蔵されていないため、iPhoneの画面ミラーリング一覧には表示されません。ブラウザ経由ならその問題を避けられます。ChromebookのChromeでアプリのローカルアドレスを開くだけで受信でき、拡張機能や受信アプリのインストールは不要です。',
        },
        {
          q: '学校管理のChromebookでも使えますか？',
          a: '必要なのはChromeと共通のローカルネットワークだけなので、インストールするものがありません。アプリを追加できない環境でも使えます。学校のWi-Fiが端末同士を分離している場合はページが開けないので、ChromebookをiPhoneのインターネット共有につないで同じローカルネットワークにしてください。',
        },
        {
          q: '生徒がそれぞれのChromebookで同時に見ることはできますか？',
          a: '同じセッションを最大3つのブラウザで同時に視聴できます。数台のChromebookを囲む少人数のグループ向きです。クラス全体に見せる場合は、教室のプロジェクターやディスプレイにつないだ1台のChromebookにミラーリングしてください。',
        },
      ],
    },
  },
  ko: {
    'mirror-iphone-to-projector': {
      badge: "미러링 • 프로젝터",
      shortTitle: "iPhone에서 프로젝터로",
      title: "Apple TV 없이 iPhone 화면을 프로젝터에 띄우는 법",
      excerpt: "Apple TV 없이 교실이나 회의실 프로젝터에 iPhone을 띄울 수 있습니다. Screen Mirroring: Browser Cast의 로컬 주소를 브라우저에서 여세요.",
      steps: [
        {
          title: "프로젝터에 브라우저 준비하기",
          body: "대부분의 프로젝터에는 브라우저가 없으므로 노트북을 HDMI로 연결하고 Chrome, Edge, Safari를 수신기로 쓰세요. 브라우저가 내장된 스마트 프로젝터는 주소를 바로 열 수 있습니다."
        },
        {
          title: "iPhone과 수신기를 같은 Wi-Fi에 연결하기",
          body: "iPhone과 노트북(또는 스마트 프로젝터)을 같은 로컬 네트워크에 연결하세요. 교실이나 사무실 Wi-Fi가 기기끼리 격리한다면 노트북을 iPhone 개인용 핫스팟에 연결하세요."
        },
        {
          title: "앱에서 화면 미러링 시작하기",
          body: "iPhone 또는 iPad에서 Screen Mirroring: Browser Cast를 열고 화면 미러링을 선택하면 로컬 주소와 QR 코드가 표시됩니다."
        },
        {
          title: "주소를 열고 전체 화면으로 방송하기",
          body: "표시된 주소를 노트북 브라우저에 입력하세요. http://airplayx.local 이 열리지 않으면 앱에 표시된 숫자 IP 주소를 쓰세요. 앱 안내에 따라 iOS 화면 방송을 시작하고 브라우저를 전체 화면으로 하면 iPhone 화면만 프로젝터에 나옵니다."
        },
      ],
      checklist: [
        "iOS 설정에서 앱의 로컬 네트워크 권한을 허용하세요.",
        "수업이나 회의 전에 HDMI 입력과 브라우저 전체 화면을 테스트하세요.",
        "알림이 큰 화면에 뜨지 않도록 방해금지 모드를 켜세요.",
      ],
      faqs: [
        {
          q: "브라우저도 Wi-Fi도 없는 프로젝터도 되나요?",
          a: "네. HDMI로 연결한 노트북에서 브라우저를 열 수 있으면 됩니다. 노트북이 로컬 Wi-Fi로 iPhone 화면을 받고 프로젝터는 그 화면을 표시만 하므로 프로젝터 자체의 무선 기능은 필요 없습니다."
        },
        {
          q: "방에 쓸 만한 Wi-Fi가 없으면요?",
          a: "iPhone 개인용 핫스팟을 켜고 노트북을 연결하세요. 직접 관리하는 하나의 로컬 네트워크가 되며, 학교나 사무실 Wi-Fi가 기기를 격리할 때의 해결책도 됩니다."
        },
        {
          q: "화면이 목소리보다 늦게 나오나요?",
          a: "Wi-Fi 미러링은 어느 정도 지연이 있어 빠른 게임보다 슬라이드, 사진, 데모, 사용법 설명에 잘 맞습니다. 안정적인 5GHz 네트워크와 공유기에 가까운 수신기가 부드러움에 도움이 됩니다."
        },
      ],
    },
    'mirror-iphone-to-pc-browser': {
      badge: '미러링 • Windows PC',
      shortTitle: 'iPhone → PC 브라우저',
      title: '프로그램 설치 없이 Windows PC 브라우저로 iPhone 화면 미러링하기',
      excerpt: '수신 앱 없이 Chrome이나 Edge에서 iPhone/iPad 화면을 실시간으로 미러링하세요.',
      steps: [
        {
          title: "iPhone과 Windows PC를 같은 Wi-Fi에 연결하기",
          body: "두 기기가 같은 공유기 네트워크에 연결되어 있는지 확인하세요. 클라이언트 격리가 켜진 게스트 Wi-Fi는 피하는 것이 좋습니다."
        },
        {
          title: "앱에서 화면 미러링 시작하기",
          body: "iPhone이나 iPad에서 Screen Mirroring: Browser Cast를 열고 '화면 미러링'을 선택하면 로컬 브라우저 서버가 시작됩니다."
        },
        {
          title: "PC의 Chrome이나 Edge에서 로컬 주소 열기",
          body: "화면에 표시된 로컬 주소를 Chrome이나 Edge에 입력하세요. 노트북이나 태블릿이라면 QR 코드를 스캔해도 됩니다."
        },
        {
          title: "iOS 화면 송출 시작하기",
          body: "앱 안내에 따라 화면 송출을 시작하면 몇 초 안에 iPhone 화면이 PC 브라우저에 나타납니다."
        },
      ],
      checklist: [
        "iOS 설정에서 앱의 '로컬 네트워크' 권한을 허용하세요.",
        "지연을 줄이려면 5GHz Wi-Fi를, PC는 유선 LAN 연결을 권장합니다.",
        "WebRTC 호환성을 위해 Chrome이나 Edge는 최신 버전을 사용하세요.",
      ],
      faqs: [
        {
          q: "Windows용 드라이버나 수신 프로그램이 필요한가요?",
          a: "아니요. 앱에 표시된 로컬 주소를 Windows의 Chrome이나 Edge에서 열기만 하면 됩니다. 수신 앱은 필요 없습니다."
        },
        {
          q: "USB로도 되나요, 아니면 Wi-Fi만 되나요?",
          a: "Wi-Fi 전용입니다. 로컬 Wi-Fi를 통해 브라우저로 바로 무선 전송합니다."
        },
      ],
    },
    'mirror-iphone-to-mac-browser': {
      badge: '미러링 • macOS',
      shortTitle: 'iPhone → Mac 브라우저',
      title: 'Wi-Fi로 Mac Safari·Chrome에서 iPhone 화면 미러링하기',
      excerpt: '케이블 없이 Mac 브라우저로 화면을 공유해 데모나 앱 테스트에 활용하세요.',
      steps: [
        {
          title: "iPhone과 Mac을 같은 Wi-Fi에 연결하기",
          body: "iPhone과 Mac이 같은 로컬 Wi-Fi 네트워크에 연결되어 있는지 확인하세요."
        },
        {
          title: "Mac에서 http://airplayx.local 열기",
          body: "macOS의 Safari나 Chrome에서 http://airplayx.local에 접속하거나, 앱에 표시된 IP 주소를 입력하세요."
        },
        {
          title: "미러링, 카메라, 사진, 파일 중 선택하기",
          body: "iOS 앱에서 원하는 모드를 선택하고 Mac 브라우저로 송출을 시작하세요."
        },
        {
          title: "Mac 브라우저에서 전체 화면으로 보기",
          body: "Safari나 Chrome을 전체 화면 모드로 전환하면 프레젠테이션과 앱 데모를 깔끔하게 보여줄 수 있습니다."
        },
      ],
      checklist: [
        "iPhone과 Mac이 같은 로컬 Wi-Fi에 연결되어 있어야 합니다.",
        "macOS에서는 최신 버전의 Safari, Chrome 또는 Edge를 사용하세요.",
      ],
      faqs: [
        {
          q: "구형 Mac에서도 되나요?",
          a: "네! 표준 웹 브라우저(Safari, Chrome, Edge)를 사용하는 방식이라, Mac이 기본 AirPlay 수신을 지원하는지와 관계없이 모든 Mac에서 작동합니다."
        },
      ],
    },
    'cast-iphone-to-smart-tv-browser': {
      badge: '스마트 TV • 브라우저',
      shortTitle: '스마트 TV 브라우저 캐스트',
      title: 'airplayx.local로 호환되는 스마트 TV 브라우저에 iPhone 화면 띄우기',
      excerpt: 'TV 앱 설치 없이 내장 브라우저에서 http://airplayx.local에 접속하면 바로 미러링됩니다.',
      steps: [
        {
          title: "iPhone에서 앱 실행하기",
          body: "iPhone과 스마트 TV를 같은 Wi-Fi에 연결하고 Screen Mirroring: Browser Cast를 여세요."
        },
        {
          title: "스마트 TV 내장 웹 브라우저 열기",
          body: "스마트 TV의 웹 브라우저를 실행하세요(Samsung, LG, Sony, Android TV 등 호환 브라우저가 있는 모델)."
        },
        {
          title: "http://airplayx.local 또는 표시된 IP 입력하기",
          body: "http://airplayx.local을 입력하세요. TV 브라우저에서 .local이 해석되지 않으면 앱에 표시된 숫자 IP 주소를 사용하세요."
        },
        {
          title: "미러링, 사진, 동영상 중 선택하기",
          body: "앱에서 공유할 항목을 선택하면 TV 브라우저에서 바로 실시간으로 볼 수 있습니다."
        },
      ],
      checklist: [
        "스마트 TV에 WebRTC/HTML5 동영상을 지원하는 최신 브라우저가 있는지 확인하세요.",
        "TV에서 .local이 해석되지 않으면 앱에 표시된 숫자 IP 주소를 사용하세요.",
      ],
      faqs: [
        {
          q: "TV에 DLNA나 AirPlay 기능이 있어야 하나요?",
          a: "아니요! TV의 웹 브라우저만으로 동작하므로 DLNA나 AirPlay 지원이 없어도 됩니다."
        },
      ],
    },
    'live-camera-stream-iphone-to-screen': {
      badge: '라이브 카메라 • 수업·발표',
      shortTitle: '라이브 카메라 브라우저 송출',
      title: '수업·발표용으로 iPhone 라이브 카메라를 브라우저에 스트리밍하기',
      excerpt: '실물 화상기처럼 iPhone 카메라를 브라우저에 실시간 송출할 수 있습니다.',
      steps: [
        {
          title: "앱에서 라이브 카메라 열기",
          body: "라이브 카메라 모드를 선택하면 iPhone 카메라 영상이 로컬 Wi-Fi로 전송됩니다."
        },
        {
          title: "브라우저에서 수신 페이지 열기",
          body: "QR 코드를 스캔하거나, 교실 프로젝터 PC나 큰 화면의 Chrome, Safari, Edge에서 로컬 주소를 여세요."
        },
        {
          title: "보여줄 대상 위에 iPhone 배치하기",
          body: "iPhone을 거치대에 고정하면 실물 제품, 손글씨 메모, 실험 과정을 실시간으로 보여줄 수 있습니다."
        },
        {
          title: "필요할 때 원격으로 촬영하기",
          body: "브라우저의 원격 셔터를 사용하면 송출 중에도 고해상도 스냅샷을 저장할 수 있습니다."
        },
      ],
      checklist: [
        "요청이 표시되면 카메라와 마이크 권한을 허용하세요.",
        "보여줄 물건이나 문서에 충분한 조명을 확보하세요.",
      ],
      faqs: [
        {
          q: "후면 카메라를 쓰면 문서 글자가 더 선명하게 보이나요?",
          a: "네, iPhone의 고해상도 후면 카메라 영상을 전송할 수 있어 문서와 제품 시연도 선명하게 보여줄 수 있습니다."
        },
      ],
    },
    'remote-camera-shutter-group-photos': {
      badge: '라이브 카메라 • 원격 셔터',
      shortTitle: '원격 카메라 & 단체 사진',
      title: '다른 기기 브라우저로 구도를 보며 원격 셔터로 사진 찍기',
      excerpt: 'iPad, 노트북, 다른 폰 브라우저에서 라이브 카메라를 미리 보고 원격으로 촬영하세요.',
      steps: [
        {
          title: "iPhone을 거치대나 삼각대에 고정하기",
          body: "원하는 구도가 잡히는 위치에 iPhone을 놓고 앱에서 라이브 카메라를 선택하세요."
        },
        {
          title: "다른 기기에서 브라우저 미리보기 열기",
          body: "iPad, 다른 폰, 노트북 브라우저로 QR 코드를 스캔하면 iPhone 카메라가 보는 화면을 그대로 볼 수 있습니다."
        },
        {
          title: "촬영 전에 구도와 포즈 확인하기",
          body: "브라우저 실시간 미리보기를 보면서 파트너의 인물 사진을 구도 잡거나, 단체 사진을 정렬하거나, 직접 화면 안으로 들어가 보세요."
        },
        {
          title: "브라우저에서 원격 셔터 누르기",
          body: "브라우저의 원격 셔터 버튼을 누르면 원본 해상도의 선명한 사진을 바로 촬영할 수 있습니다."
        },
      ],
      checklist: [
        "촬영한 사진이 iPhone에 저장되도록 사진 보관함 추가 권한을 허용하세요.",
        "두 기기를 같은 로컬 Wi-Fi에 연결해 두세요.",
      ],
      faqs: [
        {
          q: "두 번째 폰이나 iPad에도 앱을 설치해야 하나요?",
          a: "아니요! 두 번째 폰이나 iPad에서는 Safari나 Chrome으로 QR 링크만 열면 미리보기와 셔터 조작이 가능합니다."
        },
      ],
    },
    'cast-local-videos-photos-iphone-tv': {
      badge: '미디어 • 사진·Live Photo·동영상',
      shortTitle: '사진·Live Photo·동영상 전송',
      title: '사진, Live Photo 및 로컬 동영상을 브라우저로 바로 캐스트하기',
      excerpt: '클라우드 업로드 없이 가족 사진과 동영상을 TV나 PC 브라우저에서 크게 감상하세요.',
      steps: [
        {
          title: "앱을 열고 브라우저 연결하기",
          body: "TV, 노트북, 태블릿 브라우저에서 QR 코드를 스캔하거나 로컬 주소를 입력하세요."
        },
        {
          title: "앱에서 사진 또는 동영상 선택하기",
          body: "iPhone 보관함에서 사진, Live Photo 또는 로컬 동영상을 선택하세요."
        },
        {
          title: "더 큰 브라우저 화면에서 함께 보기",
          body: "미디어는 클라우드에 업로드되지 않고 로컬 Wi-Fi를 통해 브라우저로 직접 전송됩니다."
        },
      ],
      checklist: [
        "요청이 표시되면 사진 보관함 접근 권한을 허용하세요.",
        "용량이 큰 로컬 동영상을 전송하는 동안에는 앱을 포그라운드에 유지하세요.",
      ],
      faqs: [
        {
          q: "Live Photo도 지원하나요?",
          a: "네! 일반 사진, Live Photo, 로컬 동영상을 연결된 브라우저로 바로 공유할 수 있습니다."
        },
      ],
    },
    'cast-pdf-files-presentations-to-browser': {
      badge: '파일 • 회의·수업',
      shortTitle: 'PDF & 문서 브라우저 공유',
      title: '회의·수업용 PDF, 문서 및 프레젠테이션을 브라우저로 무선 공유하기',
      excerpt: 'USB나 케이블 없이 회의실·강의실 브라우저로 PDF 파일을 바로 띄우세요.',
      steps: [
        {
          title: "발표용 컴퓨터의 브라우저 연결하기",
          body: "회의실이나 강의실 컴퓨터에서 Chrome, Safari 또는 Edge를 열고 앱의 로컬 주소에 접속하세요."
        },
        {
          title: "앱에서 파일 선택하기",
          body: "iOS 파일 앱에서 PDF, 문서 또는 프레젠테이션을 선택하세요."
        },
        {
          title: "큰 화면에서 무선으로 발표하기",
          body: "문서가 브라우저에 깔끔하게 표시되어 회의나 수업에 바로 사용할 수 있습니다."
        },
      ],
      checklist: [
        "발표용 컴퓨터와 iPhone이 같은 로컬 Wi-Fi에 있는지 확인하세요.",
        "모든 브라우저에서 레이아웃이 가장 일정하게 유지되는 PDF 형식을 권장합니다.",
      ],
      faqs: [
        {
          q: "참석자들도 각자 브라우저에서 같은 화면을 볼 수 있나요?",
          a: "네, 같은 Wi-Fi에 있는 여러 브라우저가 동시에 주소를 열 수 있습니다(동시 접속은 3개까지 권장)."
        },
      ],
    },
    'multi-browser-casting-up-to-3-screens': {
      badge: '멀티 화면 • 최대 3개 브라우저',
      shortTitle: '여러 브라우저 동시 시청 (≤3)',
      title: '여러 브라우저에서 동시에 화면 시청하기 (최대 3개 권장)',
      excerpt: '같은 주소를 열면 TV, PC, iPad 등 최대 3개 브라우저에서 동시에 시청할 수 있습니다.',
      steps: [
        {
          title: "iPhone에서 세션 시작하기",
          body: "앱에서 화면 미러링, 라이브 카메라, 사진 또는 파일을 실행하세요."
        },
        {
          title: "다른 브라우저에서도 같은 주소 열기",
          body: "같은 Wi-Fi에 있는 두 번째, 세 번째 기기에서 같은 로컬 URL을 열거나 QR 코드를 스캔하세요."
        },
        {
          title: "동시 접속 브라우저는 3개 이하로 유지하기",
          body: "여러 브라우저가 동시에 접속할 수 있지만, 3개 이하로 유지하면 프레임 속도가 부드럽고 지연이 낮게 유지됩니다."
        },
      ],
      checklist: [
        "브라우저 2~3개에 동시 전송할 때는 5GHz Wi-Fi를 사용하세요.",
        "부드러운 재생을 위해 동시 접속 브라우저는 3개 이하로 제한하세요.",
      ],
      faqs: [
        {
          q: "동시 접속 브라우저가 최대 3개로 권장되는 이유는 뭔가요?",
          a: "연결된 각 브라우저는 Wi-Fi를 통해 iPhone에서 스트림을 받습니다. 3개 이하로 유지하면 폰이나 공유기에 무리를 주지 않고 부드럽게 동작합니다."
        },
      ],
    },
    '30-languages-auto-system-localization': {
      badge: '현지화 • 30개 언어',
      shortTitle: '30개 언어 & 시스템 자동 감지',
      title: '30개 언어 지원 및 시스템 언어 자동 감지',
      excerpt: 'iOS 시스템 언어를 자동으로 감지하며 앱 내에서 30개 언어를 자유롭게 전환할 수 있습니다.',
      steps: [
        {
          title: "시스템 언어 자동 감지",
          body: "앱을 설치하면 지원되는 30개 로케일 중에서 iPhone 또는 iPad의 시스템 언어와 자동으로 일치합니다."
        },
        {
          title: "앱 안에서 언제든 언어 전환하기",
          body: "기기 기본값과 다른 언어를 쓰고 싶다면 앱 내 언어 설정을 여세요."
        },
        {
          title: "내장 기능 가이드 활용하기",
          body: "첫 실행 온보딩과 앱 내 기능 가이드가 화면 미러링, 라이브 카메라, 사진, 파일을 내 언어로 안내합니다."
        },
      ],
      checklist: [
        "30개 언어 전체 지원과 시스템 연동 감지를 쓰려면 v1.5 이상으로 업데이트하세요.",
        "처음 캐스트한다면 앱 내 기능 가이드를 확인하세요.",
      ],
      faqs: [
        {
          q: "iPhone 시스템 언어를 바꾸지 않고 앱 언어만 바꿀 수 있나요?",
          a: "네, 앱 설정에서 지원되는 30개 언어 중 원하는 언어를 직접 선택할 수 있고, 시스템 언어를 따라가도록 둘 수도 있습니다."
        },
      ],
    },
    'fix-iphone-screen-mirroring-lag': {
      badge: '문제 해결 • 성능',
      shortTitle: '미러링 끊김 해결',
      title: '무선 브라우저 미러링 지연 및 끊김을 줄이는 방법',
      excerpt: '5GHz Wi-Fi 사용, 저전력 모드 해제 등 부드러운 미러링을 위한 실용 팁.',
      steps: [
        {
          title: "두 기기를 모두 5GHz Wi-Fi로 전환하기",
          body: "2.4GHz Wi-Fi는 대역폭이 좁고 간섭이 심합니다. iPhone과 수신 기기를 모두 5GHz에 연결하면 지연이 크게 줄어듭니다."
        },
        {
          title: "iPhone 저전력 모드 끄기",
          body: "iOS 저전력 모드는 하드웨어 동영상 인코딩과 백그라운드 네트워킹을 제한합니다. 미러링 중에는 꺼 두세요."
        },
        {
          title: "동시 접속 브라우저는 3개 이하로 유지하기",
          body: "공유기와 거리가 멀다면 불필요한 브라우저 탭을 닫고 수신 기기를 3개 이하로 유지하면 프레임 속도가 안정됩니다."
        },
      ],
      checklist: [
        "안정적인 세션을 위해 앱을 활성 상태로 유지하고 포그라운드 유지 팁을 따르세요.",
        "Chrome, Safari, Edge는 최신 버전을 사용하세요.",
      ],
      faqs: [
        {
          q: "iPhone을 잠그면 미러링이 멈추는 이유는 뭔가요?",
          a: "iOS는 기기가 잠기면 ReplayKit 화면 캡처를 일시 중지합니다. 미러링 세션 중에는 화면을 켜 두세요."
        },
      ],
    },
    'same-wifi-bonjour-airplayx-local': {
      badge: '네트워크 • 로컬 Wi-Fi',
      shortTitle: 'airplayx.local 작동 원리',
      title: 'airplayx.local 및 로컬 Wi-Fi 검색 작동 방식 (클라우드 없음)',
      excerpt: 'Bonjour mDNS와 포트 80/8080 자동 전환으로 외부 서버 없이 연결하는 원리를 알아봅니다.',
      steps: [
        {
          title: "iPhone에서 내장 HTTP + WebSocket 서버 시작",
          body: "앱은 iPhone의 Wi-Fi 인터페이스에서 80번 포트(사용 중이면 8080)에 바인딩합니다."
        },
        {
          title: "Bonjour가 airplayx.local을 알림",
          body: "mDNS가 QR 코드, 숫자 IP와 함께 기억하기 쉬운 호스트 이름 http://airplayx.local을 브로드캐스트합니다."
        },
        {
          title: "브라우저가 LAN으로 직접 연결",
          body: "모든 HTML5, WebSocket 시그널링, WebRTC 미디어 패킷은 공유기의 로컬 서브넷 안에만 머무릅니다."
        },
      ],
      checklist: [
        "iOS 설정에서 로컬 네트워크 권한이 켜져 있는지 확인하세요.",
        "회사나 호텔 Wi-Fi에서 mDNS가 차단되어 있으면 앱에 표시된 숫자 IP 주소를 사용하세요.",
      ],
      faqs: [
        {
          q: "airplayx.local은 인터넷 없이도 되나요?",
          a: "네! Wi-Fi 공유기 전원이 켜져 있고 두 기기가 연결되어 있으면 인터넷이 없어도 브라우저 캐스트가 작동합니다."
        },
      ],
    },
    'private-local-wifi-screen-mirroring': {
      badge: '개인정보 • 브라우저 캐스트',
      shortTitle: '수신 앱 불필요 & 로컬 보안',
      title: '브라우저 캐스트 & 100% 로컬 Wi-Fi: 수신 앱과 클라우드가 없는 이유',
      excerpt: '계정 로그인이나 외부 서버 업로드 없이 로컬 네트워크 안에서만 안전하게 전송됩니다.',
      steps: [
        {
          title: "Windows, Mac, iPad, 폰, 스마트 TV 브라우저에서 모두 작동",
          body: "플랫폼별 수신 앱을 찾아 헤맬 필요 없이 Chrome, Safari, Edge 또는 호환되는 TV 브라우저를 열기만 하면 됩니다."
        },
        {
          title: "계정 가입 장벽 없음",
          body: "계정을 만들거나 소셜 프로필을 연동할 필요 없이 앱을 열자마자 바로 캐스트를 시작할 수 있습니다."
        },
        {
          title: "기밀 슬라이드와 개인 사진도 안전하게",
          body: "프레젠테이션, 가족 사진, Live Photo, 개인 동영상은 제3자 미디어 서버를 거치지 않습니다."
        },
      ],
      checklist: [
        "인터넷이 없는 독립된 스튜디오나 사무실 Wi-Fi 네트워크에서도 작동합니다.",
        "30개 언어를 지원하고 시스템 언어를 자동으로 감지합니다.",
      ],
      faqs: [
        {
          q: "앱이 로컬 네트워크 권한을 요청하는 이유는 뭔가요?",
          a: "iOS에서는 앱이 로컬 웹 페이지를 호스팅하고 Wi-Fi의 브라우저로 직접 전송하려면 로컬 네트워크 권한이 필요하기 때문입니다."
        },
      ],
    },
    'mirror-iphone-to-hotel-tv-browser': {
      badge: "미러링 • 호텔 TV",
      shortTitle: "iPhone → 호텔 TV",
      title: "Apple TV 없이 호텔 TV 브라우저로 iPhone 화면 미러링하기",
      excerpt: "호텔 TV 내장 브라우저를 열고 객실 Wi-Fi나 iPhone 핫스팟으로 Screen Mirroring: Browser Cast에 연결하세요. Apple TV도, 케이블도, TV용 앱도 필요 없습니다.",
      steps: [
        {
          title: "호텔 TV에 사용 가능한 웹 브라우저가 있는지 확인하기",
          body: "요즘 호텔 TV(Samsung, LG, Sony, Android TV) 대부분은 웹 브라우저를 내장하고 있습니다. 브라우저를 열어 웹 주소를 입력할 수 있는지 확인하세요. 호텔 포털 화면에만 고정되어 브라우저를 쓸 수 없다면 노트북 브라우저를 대신 사용하세요."
        },
        {
          title: "iPhone과 TV를 같은 네트워크에 연결하기",
          body: "먼저 두 기기를 호텔 Wi-Fi에 연결하세요. 호텔 Wi-Fi는 기기 간 통신을 차단하는 경우가 많아, 그럴 때는 http://airplayx.local이 열리지 않을 수 있습니다. 이때는 앱에 표시된 숫자 IP 주소를 사용하세요."
        },
        {
          title: "호텔 Wi-Fi에서 기기 간 연결이 안 되면 iPhone 개인용 핫스팟 사용하기",
          body: "iPhone에서 개인용 핫스팟을 켜고 TV를 핫스팟에 연결하세요. iPhone과 TV가 같은 로컬 네트워크가 되므로, TV 브라우저에서 앱에 표시된 주소를 열면 됩니다. 미러링 영상은 두 기기 사이를 직접 오갑니다."
        },
        {
          title: "TV 브라우저에서 주소를 열고 화면 미러링 시작하기",
          body: "QR 코드를 스캔하거나 TV 브라우저에 로컬 주소를 입력한 뒤, Screen Mirroring: Browser Cast에서 화면 미러링을 선택하고 iOS 화면 송출을 시작하세요. 몇 초 안에 iPhone 화면이 호텔 TV에 나타납니다."
        },
        {
          title: "사진, 동영상, 앱을 큰 화면으로 보기",
          body: "여행 사진, 다운로드한 동영상, 지도, 발표 자료를 큰 화면으로 볼 수 있습니다. 일부 동영상 앱은 화면 캡처를 차단하므로 보호된 재생 화면이 검게 나올 수 있습니다. 본인의 사진과 동영상은 그대로 재생됩니다."
        },
      ],
      checklist: [
        "iOS 설정에서 앱의 로컬 네트워크 권한을 허용하세요.",
        "TV 브라우저에서 airplayx.local이 열리지 않으면 앱에 표시된 숫자 IP 주소를 사용하세요.",
        "iPhone 화면을 켠 상태로 두세요. 기기를 잠그면 iOS가 화면 캡처를 일시 중지합니다.",
      ],
      faqs: [
        {
          q: "호텔 객실에 Apple TV나 Chromecast가 필요한가요?",
          a: "아니요. 호텔 TV 내장 브라우저가 수신기 역할을 합니다. 앱에 표시된 로컬 주소를 열기만 하면 되며, 별도의 기기나 TV 앱은 필요 없습니다."
        },
        {
          q: "호텔 Wi-Fi로 되나요, 아니면 개인용 핫스팟이 필요한가요?",
          a: "먼저 호텔 Wi-Fi를 시도해 보세요. 네트워크가 기기를 격리해 TV에서 iPhone이 보이지 않으면, TV를 iPhone 개인용 핫스팟으로 전환하고 앱에 표시된 숫자 IP 주소를 사용하세요."
        },
        {
          q: "핫스팟으로 미러링하면 모바일 데이터가 소진되나요?",
          a: "미러링 영상은 iPhone과 TV 사이의 로컬 핫스팟 네트워크를 직접 오가므로, 영상 자체는 모바일 데이터를 사용하지 않습니다. 다만 핫스팟에 연결된 상태에서 TV 자체가 인터넷에서 불러오는 콘텐츠는 데이터를 사용하므로, 미러링 중에는 TV의 동영상 앱을 닫아 두는 것이 좋습니다."
        },
      ],
    },
    'mirror-iphone-to-chromebook-browser': {
      badge: '미러링 • Chromebook',
      shortTitle: 'iPhone에서 Chromebook으로',
      title: 'AirPlay 수신기 없이 iPhone 화면을 Chromebook에 미러링하는 방법',
      excerpt: '네, Apple TV나 수신 앱 없이도 iPhone을 Chromebook에 미러링할 수 있습니다. Chromebook의 Chrome에서 Screen Mirroring: Browser Cast에 표시된 로컬 주소를 열면 같은 Wi-Fi를 통해 iPhone 화면이 브라우저에 나타납니다.',
      steps: [
        {
          title: 'iPhone과 Chromebook을 같은 Wi-Fi에 연결하기',
          body: '두 기기를 같은 로컬 네트워크에 연결하세요. 학교나 회사 Wi-Fi에서는 기기끼리 격리되어 있는 경우가 있습니다. Chromebook이 iPhone에 닿지 않으면 iPhone 개인용 핫스팟에 Chromebook을 연결하는 등 직접 관리할 수 있는 네트워크를 시도하세요.',
        },
        {
          title: '앱에서 화면 미러링 시작하기',
          body: 'iPhone 또는 iPad에서 Screen Mirroring: Browser Cast를 열고 화면 미러링을 선택하면 수신용 로컬 주소와 QR 코드가 표시됩니다.',
        },
        {
          title: 'Chromebook의 Chrome에서 로컬 주소 열기',
          body: '표시된 주소를 Chromebook의 Chrome에 입력하세요. http://airplayx.local 이 열리지 않으면 앱에 표시된 숫자 IP 주소를 사용하세요. Chromebook에 설치할 것은 없습니다.',
        },
        {
          title: 'iOS 화면 방송을 시작하고 발표하기',
          body: '앱 안내에 따라 iOS 화면 방송을 시작하면 몇 초 안에 iPhone 화면이 Chrome 탭에 나타납니다. 휴대폰 전용 앱이나 사진, 실시간 시연을 교실 Chromebook이나 연결된 프로젝터로 보여 주기에 좋습니다.',
        },
      ],
      checklist: [
        'iOS 설정에서 앱의 로컬 네트워크 권한을 허용하세요.',
        '긴 발표 중에는 Chromebook을 전원에 연결하고 화면이 꺼지지 않게 하세요.',
        '학교 네트워크에서 .local 주소가 막히면 숫자 IP 주소를 사용하세요.',
      ],
      faqs: [
        {
          q: 'Chromebook이 iPhone의 AirPlay를 받을 수 있나요?',
          a: 'Chromebook에는 AirPlay 수신기가 내장되어 있지 않아 iPhone 화면 미러링 목록에 나타나지 않습니다. 브라우저 방식은 이 문제를 피할 수 있습니다. Chromebook의 Chrome에서 앱의 로컬 주소를 열면 수신기가 되며, 확장 프로그램이나 수신 앱을 설치할 필요가 없습니다.',
        },
        {
          q: '학교에서 관리하는 Chromebook에서도 되나요?',
          a: 'Chrome과 공유 로컬 네트워크만 필요하므로 설치할 것이 없습니다. 앱을 추가할 수 없는 환경에서도 쓸 수 있습니다. 학교 Wi-Fi가 기기를 격리하면 페이지가 열리지 않으니, 그럴 때는 Chromebook을 iPhone 개인용 핫스팟에 연결해 하나의 로컬 네트워크로 만드세요.',
        },
        {
          q: '학생들이 각자의 Chromebook으로 동시에 볼 수 있나요?',
          a: '같은 세션을 최대 3개의 브라우저에서 동시에 볼 수 있어 몇 대의 Chromebook을 둘러싼 소그룹에 맞습니다. 학급 전체에게 보여 줄 때는 교실 프로젝터나 디스플레이에 연결된 Chromebook 한 대로 미러링하세요.',
        },
      ],
    },
  },
  'zh-tw': {
    'mirror-iphone-to-projector': {
      badge: "鏡像 • 投影機",
      shortTitle: "iPhone 投到投影機",
      title: "不用 Apple TV，把 iPhone 畫面投到投影機",
      excerpt: "不用 Apple TV 也能把 iPhone 投到教室或會議室投影機：在瀏覽器開啟 Screen Mirroring: Browser Cast 顯示的本機位址即可。",
      steps: [
        {
          title: "先讓投影機有瀏覽器可用",
          body: "多數投影機沒有瀏覽器，把筆電用 HDMI 接上投影機，用筆電上的 Chrome、Edge 或 Safari 當接收端。內建瀏覽器的智慧投影機可直接開啟位址。"
        },
        {
          title: "iPhone 與接收端連同一個 Wi-Fi",
          body: "讓 iPhone 與筆電（或智慧投影機）連上同一個本機網路。若教室或辦公室 Wi-Fi 會隔離裝置，改把筆電連到 iPhone 個人熱點。"
        },
        {
          title: "在 App 開始螢幕鏡像",
          body: "在 iPhone 或 iPad 開啟 Screen Mirroring: Browser Cast，選螢幕鏡像，App 會顯示本機網址與 QR Code。"
        },
        {
          title: "開啟位址、開始廣播並全螢幕",
          body: "把顯示的位址輸入筆電瀏覽器。若 http://airplayx.local 打不開，改用 App 顯示的數字 IP。依 App 提示開始 iOS 螢幕廣播，再把瀏覽器全螢幕，投影機就只顯示 iPhone 畫面。"
        },
      ],
      checklist: [
        "在 iOS 設定允許 App 使用本機網路。",
        "上課或開會前先測試 HDMI 輸入與瀏覽器全螢幕。",
        "開啟勿擾模式，避免通知出現在大畫面上。",
      ],
      faqs: [
        {
          q: "投影機沒有瀏覽器也沒有 Wi-Fi，可以嗎？",
          a: "可以，只要用 HDMI 接上的筆電能開瀏覽器。筆電透過本機 Wi-Fi 接收 iPhone 畫面，投影機只負責顯示筆電畫面，本身不需要無線功能。"
        },
        {
          q: "教室裡沒有可用的 Wi-Fi 怎麼辦？",
          a: "開啟 iPhone 個人熱點，讓筆電連上去。兩個裝置就在同一個你能掌控的本機網路，這也是學校或公司 Wi-Fi 隔離裝置時的常見解法。"
        },
        {
          q: "畫面會比聲音慢嗎？",
          a: "Wi-Fi 鏡像多少有延遲，較適合簡報、照片、示範與操作說明，不適合快節奏遊戲。穩定的 5 GHz 網路、接收端靠近路由器，都能讓畫面更順。"
        },
      ],
    },
    'mirror-iphone-to-pc-browser': {
      badge: '螢幕鏡像 • Windows PC',
      shortTitle: 'iPhone 投屏到電腦瀏覽器',
      title: '免裝軟體將 iPhone 螢幕鏡像到 Windows PC 瀏覽器',
      excerpt: '接收端免裝 App，直接在 Chrome 或 Edge 開啟網頁即可觀看手機畫面。',
      steps: [
        {
          title: "將 iPhone 與 Windows 電腦連上同一個 Wi-Fi",
          body: "確認兩台裝置連接的是同一個路由器網路。請避免使用啟用了用戶端隔離的訪客 Wi-Fi。"
        },
        {
          title: "在 App 裡啟動螢幕鏡像",
          body: "在 iPhone 或 iPad 上開啟 Screen Mirroring: Browser Cast，選擇「螢幕鏡像」，本機瀏覽器伺服器就會啟動。"
        },
        {
          title: "在電腦的 Chrome 或 Edge 開啟本機網址",
          body: "將顯示的本機網址輸入 Chrome 或 Edge（使用筆電或平板時也可以掃描 QR 碼）。"
        },
        {
          title: "啟動 iOS 螢幕廣播",
          body: "依照 App 內的提示啟動螢幕廣播，幾秒鐘後 iPhone 畫面就會出現在電腦瀏覽器裡。"
        },
      ],
      checklist: [
        "在 iOS 設定中允許 App 使用「本地網路」權限。",
        "想要最低延遲，建議使用 5 GHz Wi-Fi，電腦可改接有線網路。",
        "使用最新版 Chrome 或 Edge，WebRTC 相容性最好。",
      ],
      faqs: [
        {
          q: "需要安裝 Windows 驅動程式或接收端軟體嗎？",
          a: "不需要。只要在 Windows 的 Chrome 或 Edge 開啟 App 顯示的本機網址即可，無需任何接收端 App。"
        },
        {
          q: "可以用 USB 連接，還是只能用 Wi-Fi？",
          a: "僅支援 Wi-Fi。畫面會透過您的本地 Wi-Fi 無線傳輸，直接送到瀏覽器。"
        },
      ],
    },
    'mirror-iphone-to-mac-browser': {
      badge: '螢幕鏡像 • macOS',
      shortTitle: 'iPhone 投屏到 Mac 瀏覽器',
      title: '透過 Wi-Fi 將 iPhone 畫面鏡像到 Mac 的 Safari 或 Chrome',
      excerpt: '無需傳輸線，在 Mac 瀏覽器開啟 http://airplayx.local 即可進行簡報或展示。',
      steps: [
        {
          title: "將 iPhone 與 Mac 連上同一個 Wi-Fi",
          body: "確認您的 iPhone 與 Mac 連接的是同一個本地 Wi-Fi 網路。"
        },
        {
          title: "在 Mac 上開啟 http://airplayx.local",
          body: "在 macOS 的 Safari 或 Chrome 前往 http://airplayx.local，或輸入 App 顯示的 IP 位址。"
        },
        {
          title: "選擇螢幕鏡像、相機、照片或檔案",
          body: "在 iOS App 裡選擇想要的模式，開始向 Mac 瀏覽器廣播。"
        },
        {
          title: "在 Mac 瀏覽器以全螢幕觀看",
          body: "將 Safari 或 Chrome 切換為全螢幕模式，簡報與 App 展示更俐落。"
        },
      ],
      checklist: [
        "iPhone 與 Mac 連接同一個本地 Wi-Fi。",
        "在 macOS 上使用最新版的 Safari、Chrome 或 Edge。",
      ],
      faqs: [
        {
          q: "較舊的 Mac 也能用嗎？",
          a: "可以！因為它是透過標準網頁瀏覽器（Safari、Chrome 或 Edge）運作，無論 Mac 是否支援原生 AirPlay 接收功能，都能使用。"
        },
      ],
    },
    'cast-iphone-to-smart-tv-browser': {
      badge: '智慧電視 • 瀏覽器',
      shortTitle: '電視瀏覽器免裝投屏',
      title: '用 airplayx.local 將 iPhone 畫面投射到任何相容的智慧電視瀏覽器',
      excerpt: '電視免裝任何接收端 App！在電視內建瀏覽器輸入網址即可無線觀看。',
      steps: [
        {
          title: "在 iPhone 上啟動 App",
          body: "將 iPhone 與智慧電視連上同一個 Wi-Fi，開啟 Screen Mirroring: Browser Cast。"
        },
        {
          title: "開啟智慧電視內建的網頁瀏覽器",
          body: "啟動智慧電視上的網頁瀏覽器（例如 Samsung、LG、Sony 或搭載相容瀏覽器的 Android TV）。"
        },
        {
          title: "輸入 http://airplayx.local 或顯示的 IP",
          body: "輸入 http://airplayx.local（若電視瀏覽器無法解析 .local，請改用 App 顯示的數字 IP 位址）。"
        },
        {
          title: "選擇螢幕鏡像、照片或影片",
          body: "在 App 裡選擇想分享的內容，即可在電視瀏覽器即時觀看。"
        },
      ],
      checklist: [
        "確認您的智慧電視具備相容的現代瀏覽器（支援 WebRTC / HTML5 影片）。",
        "若電視無法解析 .local，請使用 App 顯示的數字 IP 位址。",
      ],
      faqs: [
        {
          q: "電視需要支援 DLNA 或 AirPlay 嗎？",
          a: "不需要！它完全透過電視的網頁瀏覽器運作，因此不需要 DLNA 或 AirPlay 支援。"
        },
      ],
    },
    'live-camera-stream-iphone-to-screen': {
      badge: '即時相機 • 教學與展示',
      shortTitle: '即時相機投上瀏覽器',
      title: '將 iPhone 即時相機畫面投上瀏覽器大螢幕，輕鬆做教學與實物展示',
      excerpt: '把 iPhone 變成無線實物投影機，在教室或會議室瀏覽器即時觀看鏡頭畫面。',
      steps: [
        {
          title: "在 App 裡開啟即時相機",
          body: "選擇即時相機模式，將 iPhone 的相機畫面透過本地 Wi-Fi 串流出去。"
        },
        {
          title: "在瀏覽器開啟接收頁面",
          body: "掃描 QR 碼，或在教室投影機電腦或大螢幕的 Chrome、Safari、Edge 開啟本機網址。"
        },
        {
          title: "將 iPhone 對準要展示的主體",
          body: "把 iPhone 架在支架上，即可即時展示實體產品、手寫筆記或實驗過程。"
        },
        {
          title: "需要時遠端拍照留存",
          body: "從瀏覽器觸發遠端快門，即可在展示過程中保存高解析度快照。"
        },
      ],
      checklist: [
        "出現提示時，允許相機與麥克風權限。",
        "確保要展示的物品或文件有充足的光線。",
      ],
      faqs: [
        {
          q: "可以用後置相機讓文件文字更清楚嗎？",
          a: "可以，您可以串流 iPhone 高解析度的後置相機畫面，文件與產品展示都清晰銳利。"
        },
      ],
    },
    'remote-camera-shutter-group-photos': {
      badge: '即時相機 • 遠端遙控拍照',
      shortTitle: '遠端預覽構圖與遙控快門',
      title: '即時相機與遠端遙控拍照：在別台裝置瀏覽器預覽構圖並按下快門',
      excerpt: '把手機架在遠處，在手邊的 iPad、電腦或另一支手機瀏覽器即時預覽並遠端拍照，幫伴侶拍照或多人合照更輕鬆。',
      steps: [
        {
          title: "把 iPhone 架在支架或三腳架上",
          body: "將 iPhone 放在想要取景的位置，在 App 裡選擇即時相機。"
        },
        {
          title: "在另一台裝置開啟瀏覽器預覽",
          body: "用 iPad、另一支手機或筆電瀏覽器掃描 QR 碼，就能看到 iPhone 相機看到的畫面。"
        },
        {
          title: "拍照前先確認構圖與姿勢",
          body: "看著瀏覽器即時預覽，幫伴侶取好人像構圖、排好合照隊形，或自己走進畫面裡。"
        },
        {
          title: "在瀏覽器按下遠端快門",
          body: "直接從瀏覽器點按遠端快門按鈕，即可拍下清晰的原始解析度照片。"
        },
      ],
      checklist: [
        "允許「照片圖庫加入」權限，拍攝的照片才會存回 iPhone。",
        "讓兩台裝置保持連接同一個本地 Wi-Fi。",
      ],
      faqs: [
        {
          q: "第二支手機或 iPad 需要安裝 App 嗎？",
          a: "不需要！只要在第二支手機或 iPad 的 Safari 或 Chrome 開啟 QR 碼連結，就能預覽畫面並觸發快門。"
        },
      ],
    },
    'cast-local-videos-photos-iphone-tv': {
      badge: '相簿媒體 • 照片與影片',
      shortTitle: '相簿照片、Live Photo 與影片',
      title: '將相簿照片、Live Photo 與本機影片投上相容瀏覽器大螢幕',
      excerpt: '一鍵把手機相簿裡的照片、實況照片與影片投上電視或電腦瀏覽器，家人重溫更盡興。',
      steps: [
        {
          title: "開啟 App 並連接瀏覽器",
          body: "在電視、筆電或平板的瀏覽器掃描 QR 碼，或輸入本機網址。"
        },
        {
          title: "在 App 裡選擇照片或影片",
          body: "從 iPhone 圖庫中選擇照片、原況照片（Live Photo）或本機影片。"
        },
        {
          title: "在更大的瀏覽器螢幕上一起觀看",
          body: "您的媒體會透過本地 Wi-Fi 直接串流到瀏覽器，不需上傳到任何雲端。"
        },
      ],
      checklist: [
        "出現提示時，允許存取照片圖庫。",
        "投放大型本機影片時，讓 App 保持在前景執行。",
      ],
      faqs: [
        {
          q: "支援原況照片（Live Photo）嗎？",
          a: "支援！您可以將一般照片、原況照片與本機影片直接分享到連接中的瀏覽器。"
        },
      ],
    },
    'cast-pdf-files-presentations-to-browser': {
      badge: '檔案文件 • 會議與教學',
      shortTitle: 'PDF 與簡報無線投瀏覽器',
      title: '將 PDF、文件與簡報無線分享到瀏覽器，會議講解更直覺',
      excerpt: '免插隨身碟或傳輸線，直接把手機裡的 PDF 與簡報投上會議室或教室瀏覽器。',
      steps: [
        {
          title: "連接簡報電腦的瀏覽器",
          body: "在會議室或教室的電腦開啟 Chrome、Safari 或 Edge，前往 App 的本機網址。"
        },
        {
          title: "在 App 裡選擇檔案",
          body: "從 iOS「檔案」App 挑選 PDF、文件或簡報。"
        },
        {
          title: "在大螢幕上無線簡報",
          body: "您的文件會在瀏覽器裡乾淨俐落地顯示，會議或教學馬上就能用。"
        },
      ],
      checklist: [
        "確認簡報電腦與 iPhone 連接同一個本地 Wi-Fi。",
        "使用 PDF 格式，各瀏覽器之間的版面最一致。",
      ],
      faqs: [
        {
          q: "與會者也能在自己的瀏覽器看同一個畫面嗎？",
          a: "可以，同一個 Wi-Fi 上的多個瀏覽器能同時開啟該網址（建議同時連接不超過 3 個瀏覽器）。"
        },
      ],
    },
    'multi-browser-casting-up-to-3-screens': {
      badge: '多螢幕接收 • 最多 3 個',
      shortTitle: '多瀏覽器同時接收 (≤3)',
      title: '支援多個瀏覽器同時接收同一畫面（建議不超過 3 個）',
      excerpt: '只要在同一個 Wi-Fi 下開啟相同網址，電視、電腦與平板瀏覽器就能同時觀看。',
      steps: [
        {
          title: "在 iPhone 上開始工作階段",
          body: "在 App 裡啟動螢幕鏡像、即時相機、照片或檔案。"
        },
        {
          title: "在其他瀏覽器開啟相同網址",
          body: "在同一個 Wi-Fi 的第二台或第三台裝置上，前往相同的本機網址或掃描 QR 碼。"
        },
        {
          title: "同時連接的瀏覽器保持在 3 個以內",
          body: "雖然可以同時連接多個瀏覽器，但保持在 3 個以內，畫面幀率才流暢、延遲才低。"
        },
      ],
      checklist: [
        "同時向 2–3 個瀏覽器串流時，使用 5 GHz Wi-Fi。",
        "為確保播放流暢，同時連接的瀏覽器以 3 個為上限。",
      ],
      faqs: [
        {
          q: "為什麼建議同時連接的瀏覽器最多 3 個？",
          a: "每個連接的瀏覽器都會透過 Wi-Fi 從您的 iPhone 接收一路串流。保持在 3 個以內，才能確保流暢效能，不讓手機或路由器過載。"
        },
      ],
    },
    '30-languages-auto-system-localization': {
      badge: '多語言 • 30 種語言',
      shortTitle: '支援 30 種語言與跟隨系統',
      title: '內建 30 種語言本地化與自動跟隨系統語言',
      excerpt: '支援跟隨 iOS 系統語言並提供 30 種語言切換，搭配首次啟動引導快速上手。',
      steps: [
        {
          title: "自動偵測系統語言",
          body: "安裝 App 時，它會在支援的 30 種語言地區中，自動與您 iPhone 或 iPad 的系統語言保持一致。"
        },
        {
          title: "隨時在 App 內切換語言",
          body: "若您想用與裝置預設不同的語言，請開啟 App 內的語言設定。"
        },
        {
          title: "使用內建功能指南",
          body: "首次啟動引導與 App 內功能指南，會以您的語言一步步介紹螢幕鏡像、即時相機、照片與檔案功能。"
        },
      ],
      checklist: [
        "更新至 v1.5 或以上版本，以獲得完整的 30 種語言支援與跟隨系統偵測。",
        "第一次投放時，建議先看看 App 內的功能指南。",
      ],
      faqs: [
        {
          q: "可以不改 iPhone 系統語言，只改 App 語言嗎？",
          a: "可以，您可以直接在 App 設定中選擇 30 種支援語言中的任一種，或讓它繼續跟隨系統語言。"
        },
      ],
    },
    'fix-iphone-screen-mirroring-lag': {
      badge: '排錯指南 • 流暢度',
      shortTitle: '解決投屏卡頓與延遲',
      title: '如何減少無線瀏覽器投屏的延遲與卡頓，保持流暢體驗',
      excerpt: '善用 5 GHz Wi-Fi、關閉低耗電模式與保持前景執行的實用檢查清單。',
      steps: [
        {
          title: "將兩台裝置都切換到 5 GHz Wi-Fi",
          body: "2.4 GHz Wi-Fi 頻寬有限且干擾嚴重。將 iPhone 與接收端都連上 5 GHz，延遲會大幅降低。"
        },
        {
          title: "關閉 iPhone 的低耗電模式",
          body: "iOS 低耗電模式會限制硬體影片編碼與背景網路。鏡像期間請將它關閉。"
        },
        {
          title: "同時連接的瀏覽器保持在 3 個以內",
          body: "若路由器距離較遠，關閉多餘的瀏覽器分頁、接收端保持在 3 個以內，幀率會更穩定。"
        },
      ],
      checklist: [
        "讓 App 保持作用中，並遵循保持前景投放的提示，工作階段更穩定。",
        "使用最新版的 Chrome、Safari 或 Edge。",
      ],
      faqs: [
        {
          q: "為什麼鎖定 iPhone 時鏡像會暫停？",
          a: "iOS 會在裝置鎖定時暫停 ReplayKit 螢幕擷取。進行中的鏡像工作階段請保持螢幕喚醒。"
        },
      ],
    },
    'same-wifi-bonjour-airplayx-local': {
      badge: '網路原理 • 區域網路',
      shortTitle: 'airplayx.local 連線原理',
      title: 'airplayx.local 與區域網路自動探索是如何運作的（零雲端）',
      excerpt: '深入了解 Bonjour mDNS、80/8080 連接埠自動切換與 iOS 本地網路權限。',
      steps: [
        {
          title: "iPhone 上的內嵌 HTTP + WebSocket 伺服器啟動",
          body: "App 會綁定 iPhone Wi-Fi 介面上的 80 連接埠（若已被占用則改用 8080）。"
        },
        {
          title: "Bonjour 廣播 airplayx.local",
          body: "mDNS 會連同 QR 碼與數字 IP，一併廣播好記的主機名稱 http://airplayx.local。"
        },
        {
          title: "您的瀏覽器透過區網直接連接",
          body: "所有 HTML5、WebSocket 信令與 WebRTC 媒體封包，都只留在路由器本地子網路之內。"
        },
      ],
      checklist: [
        "確認 iOS 設定中的「本地網路」權限已啟用。",
        "若公司或飯店 Wi-Fi 封鎖了 mDNS，請使用 App 顯示的數字 IP 位址。",
      ],
      faqs: [
        {
          q: "沒有網際網路時 airplayx.local 還能用嗎？",
          a: "可以！只要 Wi-Fi 路由器有開機、兩台裝置都連著，即使沒有網際網路，瀏覽器投放也能運作。"
        },
      ],
    },
    'private-local-wifi-screen-mirroring': {
      badge: '隱私安全 • 純瀏覽器投屏',
      shortTitle: '免裝接收端 & 區域網路隱私',
      title: '純瀏覽器投屏與 100% 區域網路隱私：為什麼免裝接收端與零雲端很重要',
      excerpt: '免註冊帳號、不經過第三方伺服器，機密簡報與家庭照片只留在您的 Wi-Fi 內。',
      steps: [
        {
          title: "Windows、Mac、iPad、手機與智慧電視瀏覽器都能用",
          body: "不必再到處找各平台專用的接收端 App，只要開啟 Chrome、Safari、Edge 或相容的電視瀏覽器即可。"
        },
        {
          title: "沒有帳號或註冊門檻",
          body: "開啟 App 就能立即開始投放，不必建立帳號，也不必綁定社群帳號。"
        },
        {
          title: "機密簡報與私人照片都安心",
          body: "您的簡報、家庭照片、原況照片與私人影片，絕不會經過任何第三方媒體伺服器。"
        },
      ],
      checklist: [
        "可在沒有網際網路的獨立工作室或辦公室 Wi-Fi 網路中運作。",
        "支援 30 種語言，並可自動偵測系統語言。",
      ],
      faqs: [
        {
          q: "為什麼 App 會要求「本地網路」權限？",
          a: "iOS 規定 App 必須取得本地網路權限，才能託管本地網頁並直接串流到您 Wi-Fi 上的瀏覽器。"
        },
      ],
    },
    'mirror-iphone-to-hotel-tv-browser': {
      badge: '鏡像 • 飯店電視',
      shortTitle: 'iPhone 到飯店電視',
      title: '不用 Apple TV，把 iPhone 畫面鏡像到飯店電視瀏覽器的方法',
      excerpt: '打開飯店電視內建的瀏覽器，透過客房 Wi-Fi 或 iPhone 個人熱點連上 Screen Mirroring: Browser Cast 即可。不需要 Apple TV、不用接線，電視上也不必再裝 App。',
      steps: [
        {
          title: '先確認飯店電視有可用的瀏覽器',
          body: '多數新型飯店電視（Samsung、LG、Sony、Android TV）都內建瀏覽器。打開瀏覽器，確認可以輸入網址。如果電視被鎖在飯店入口頁面、沒有瀏覽器可用，改用筆電的瀏覽器。'
        },
        {
          title: '把 iPhone 和電視連上同一個網路',
          body: '先讓兩台裝置都連上飯店 Wi-Fi。飯店網路常常會隔離裝置彼此之間的連線，如果電視連不上手機，請改用 App 顯示的數字 IP 位址，不要用 http://airplayx.local。'
        },
        {
          title: '飯店 Wi-Fi 擋住裝置互連時，改用 iPhone 個人熱點',
          body: '在 iPhone 上開啟「個人熱點」，再把電視連上這個熱點。手機和電視就處在同一個區域網路了，在電視瀏覽器打開 App 顯示的位址即可。鏡像畫面直接在兩台裝置之間傳輸。'
        },
        {
          title: '在電視瀏覽器打開位址，開始螢幕鏡像',
          body: '掃描 QR Code，或在電視瀏覽器輸入區域位址，接著在 Screen Mirroring: Browser Cast 裡選擇「螢幕鏡像」，再啟動 iOS 螢幕廣播。幾秒鐘後 iPhone 畫面就會出現在飯店電視上。'
        },
        {
          title: '在大螢幕上看照片、影片和 App',
          body: '可以直接在大螢幕上秀旅行照片、下載好的影片、地圖或簡報。部分影音 App 會阻擋螢幕擷取，受保護的播放畫面可能一片黑；自己的照片和影片則可以正常播放。'
        },
      ],
      checklist: [
        '在 iOS「設定」裡允許 App 取用「區域網路」。',
        '電視瀏覽器打不開 airplayx.local 時，改用 App 顯示的數字 IP 位址。',
        '鏡像時讓 iPhone 螢幕保持開啟，鎖定後 iOS 會暫停螢幕擷取。',
      ],
      faqs: [
        {
          q: '飯店房間裡需要 Apple TV 或 Chromecast 嗎？',
          a: '不需要。飯店電視內建的瀏覽器就是接收端，只要打開 App 顯示的區域位址即可，不需要額外硬體，也不必在電視上裝 App。'
        },
        {
          q: '飯店 Wi-Fi 就能用嗎，還是需要開個人熱點？',
          a: '先試飯店 Wi-Fi。如果電視看不到 iPhone（飯店網路隔離裝置時很常見），就把電視改連 iPhone 個人熱點，並使用 App 顯示的數字 IP 位址。'
        },
        {
          q: '用熱點鏡像會耗用行動數據嗎？',
          a: '鏡像畫面直接在 iPhone 和電視之間的熱點區域網路傳輸，畫面本身不會耗用行動數據。但電視自己在熱點上從網路載入的內容會用數據，鏡像時請先關掉電視上的影音 App。'
        },
      ],
    },
    'mirror-iphone-to-chromebook-browser': {
      badge: '螢幕鏡像 • Chromebook',
      shortTitle: 'iPhone 到 Chromebook',
      title: '不用 AirPlay 接收器，把 iPhone 畫面鏡像到 Chromebook',
      excerpt: '可以，不需要 Apple TV，也不用裝接收 App。在 Chromebook 的 Chrome 打開 Screen Mirroring: Browser Cast 顯示的區域網路位址，iPhone 畫面就會透過同一個 Wi-Fi 出現在瀏覽器裡。',
      steps: [
        {
          title: '把 iPhone 和 Chromebook 連上同一個 Wi-Fi',
          body: '兩台裝置要連同一個區域網路。學校或公司 Wi-Fi 有時會把裝置互相隔離；如果 Chromebook 連不到你的手機，改用你能控制的網路，例如把 Chromebook 連到 iPhone 個人熱點。',
        },
        {
          title: '在 App 裡開始螢幕鏡像',
          body: '在 iPhone 或 iPad 打開 Screen Mirroring: Browser Cast，選擇螢幕鏡像，App 會顯示接收用的區域網路位址和 QR code。',
        },
        {
          title: '在 Chromebook 的 Chrome 打開該位址',
          body: '把顯示的位址輸入 Chromebook 的 Chrome。如果 http://airplayx.local 打不開，改用 App 顯示的數字 IP 位址。Chromebook 上不需要安裝任何東西。',
        },
        {
          title: '開始 iOS 螢幕廣播並開始簡報',
          body: '依 App 提示開始 iOS 螢幕廣播，幾秒內 iPhone 畫面就會出現在 Chrome 分頁。很適合在教室的 Chromebook，或接上投影機的 Chromebook 上展示手機專屬 App、照片或即時操作。',
        },
      ],
      checklist: [
        '在 iOS 設定允許 App 的「區域網路」權限。',
        '長時間簡報時把 Chromebook 接上電源，並避免螢幕休眠。',
        '學校網路擋住 .local 位址時，改用數字 IP 位址。',
      ],
      faqs: [
        {
          q: 'Chromebook 可以接收 iPhone 的 AirPlay 嗎？',
          a: 'Chromebook 沒有內建 AirPlay 接收器，所以 iPhone 的螢幕鏡像清單裡不會出現它。走瀏覽器路線就避開這個問題：Chromebook 的 Chrome 打開 App 的區域網路位址就成為接收端，不用裝擴充功能或接收 App。',
        },
        {
          q: '學校管理的 Chromebook 也能用嗎？',
          a: '只需要 Chrome 和共用的區域網路，不用安裝任何東西，很適合不能加裝 App 的環境。如果學校 Wi-Fi 把裝置互相隔離，頁面會打不開；這時把 Chromebook 連到 iPhone 個人熱點，讓兩台裝置在同一個區域網路即可。',
        },
        {
          q: '學生可以各自用 Chromebook 同時看嗎？',
          a: '同一個工作階段最多可由 3 個瀏覽器同時觀看，適合圍著幾台 Chromebook 的小組。全班一起看時，建議鏡像到接著教室投影機或螢幕的那台 Chromebook。',
        },
      ],
    },
  },
  'zh-cn': {
    'mirror-iphone-to-projector': {
      badge: "投屏 • 投影仪",
      shortTitle: "iPhone 投到投影仪",
      title: "不用 Apple TV，把 iPhone 画面投到投影仪",
      excerpt: "不用 Apple TV 也能把 iPhone 投到教室或会议室投影仪：在浏览器打开 Screen Mirroring: Browser Cast 显示的本地地址即可。",
      steps: [
        {
          title: "先让投影仪有浏览器可用",
          body: "多数投影仪没有浏览器，把笔记本用 HDMI 接上投影仪，用笔记本上的 Chrome、Edge 或 Safari 当接收端。内置浏览器的智能投影仪可直接打开地址。"
        },
        {
          title: "iPhone 与接收端连同一个 Wi-Fi",
          body: "让 iPhone 与笔记本（或智能投影仪）连上同一个本地网络。若教室或办公室 Wi-Fi 会隔离设备，改把笔记本连到 iPhone 个人热点。"
        },
        {
          title: "在 App 开始屏幕镜像",
          body: "在 iPhone 或 iPad 打开 Screen Mirroring: Browser Cast，选屏幕镜像，App 会显示本地网址与二维码。"
        },
        {
          title: "打开地址、开始广播并全屏",
          body: "把显示的地址输入笔记本浏览器。若 http://airplayx.local 打不开，改用 App 显示的数字 IP。按 App 提示开始 iOS 屏幕广播，再把浏览器全屏，投影仪就只显示 iPhone 画面。"
        },
      ],
      checklist: [
        "在 iOS 设置中允许 App 使用本地网络。",
        "上课或开会前先测试 HDMI 输入与浏览器全屏。",
        "开启勿扰模式，避免通知出现在大画面上。",
      ],
      faqs: [
        {
          q: "投影仪没有浏览器也没有 Wi-Fi，可以吗？",
          a: "可以，只要用 HDMI 接上的笔记本能开浏览器。笔记本通过本地 Wi-Fi 接收 iPhone 画面，投影仪只负责显示笔记本画面，本身不需要无线功能。"
        },
        {
          q: "教室里没有可用的 Wi-Fi 怎么办？",
          a: "开启 iPhone 个人热点，让笔记本连上去。两个设备就在同一个你能掌控的本地网络，这也是学校或公司 Wi-Fi 隔离设备时的常见解法。"
        },
        {
          q: "画面会比声音慢吗？",
          a: "Wi-Fi 投屏多少有延迟，更适合幻灯片、照片、演示与操作讲解，不适合快节奏游戏。稳定的 5 GHz 网络、接收端靠近路由器，都能让画面更顺。"
        },
      ],
    },
    'mirror-iphone-to-pc-browser': {
      badge: '屏幕镜像 • Windows 电脑',
      shortTitle: 'iPhone 投屏到 PC 浏览器',
      title: '免装软件将 iPhone 屏幕镜像到 Windows 电脑浏览器',
      excerpt: '接收端免装任何客户端，直接在 Chrome 或 Edge 打开网页即可观看手机画面。',
      steps: [
        {
          title: "将 iPhone 与 Windows 电脑连上同一个 Wi-Fi",
          body: "确认两台设备连接的是同一个路由器网络。请避免使用开启了客户端隔离的访客 Wi-Fi。"
        },
        {
          title: "在 App 里启动屏幕镜像",
          body: "在 iPhone 或 iPad 上打开 Screen Mirroring: Browser Cast，选择「屏幕镜像」，本地浏览器服务器随即启动。"
        },
        {
          title: "在电脑的 Chrome 或 Edge 打开本地网址",
          body: "将显示的本地网址输入 Chrome 或 Edge（使用笔记本或平板时也可以扫码）。"
        },
        {
          title: "启动 iOS 屏幕广播",
          body: "按照 App 内的提示启动屏幕广播，几秒钟后 iPhone 画面就会出现在电脑浏览器里。"
        },
      ],
      checklist: [
        "在 iOS 设置中允许 App 使用「本地网络」权限。",
        "想要最低延迟，建议使用 5 GHz Wi-Fi，电脑可改用有线连接。",
        "使用最新版 Chrome 或 Edge，WebRTC 兼容性最佳。",
      ],
      faqs: [
        {
          q: "需要安装 Windows 驱动或接收端软件吗？",
          a: "不需要。只要在 Windows 的 Chrome 或 Edge 打开 App 显示的本地网址即可，无需任何接收端 App。"
        },
        {
          q: "可以用 USB 连接，还是只能用 Wi-Fi？",
          a: "仅支持 Wi-Fi。画面会通过您的本地 Wi-Fi 无线传输，直接送到浏览器。"
        },
      ],
    },
    'mirror-iphone-to-mac-browser': {
      badge: '屏幕镜像 • macOS',
      shortTitle: 'iPhone 投屏到 Mac 浏览器',
      title: '通过 Wi-Fi 将 iPhone 画面镜像到 Mac 的 Safari 或 Chrome',
      excerpt: '无需数据线，在 Mac 浏览器访问 http://airplayx.local 即可轻松演示或分享屏幕。',
      steps: [
        {
          title: "将 iPhone 与 Mac 连上同一个 Wi-Fi",
          body: "确认您的 iPhone 与 Mac 连接的是同一个本地 Wi-Fi 网络。"
        },
        {
          title: "在 Mac 上打开 http://airplayx.local",
          body: "在 macOS 的 Safari 或 Chrome 前往 http://airplayx.local，或输入 App 显示的 IP 地址。"
        },
        {
          title: "选择屏幕镜像、相机、照片或文件",
          body: "在 iOS App 里选择想要的模式，开始向 Mac 浏览器广播。"
        },
        {
          title: "在 Mac 浏览器以全屏观看",
          body: "将 Safari 或 Chrome 切换为全屏模式，演示与 App 展示更干净利落。"
        },
      ],
      checklist: [
        "iPhone 与 Mac 连接同一个本地 Wi-Fi。",
        "在 macOS 上使用最新版的 Safari、Chrome 或 Edge。",
      ],
      faqs: [
        {
          q: "较旧的 Mac 也能用吗？",
          a: "可以！因为它通过标准网页浏览器（Safari、Chrome 或 Edge）运行，无论 Mac 是否支持原生 AirPlay 接收功能，都能使用。"
        },
      ],
    },
    'cast-iphone-to-smart-tv-browser': {
      badge: '智能电视 • 浏览器',
      shortTitle: '电视浏览器免装投屏',
      title: '用 airplayx.local 将 iPhone 画面投射到兼容的智能电视浏览器',
      excerpt: '电视无需安装任何接收端 App！在电视自带浏览器输入网址即可无线观看。',
      steps: [
        {
          title: "在 iPhone 上启动 App",
          body: "将 iPhone 与智能电视连上同一个 Wi-Fi，打开 Screen Mirroring: Browser Cast。"
        },
        {
          title: "打开智能电视自带的网页浏览器",
          body: "启动智能电视上的网页浏览器（例如 Samsung、LG、Sony 或搭载兼容浏览器的 Android TV）。"
        },
        {
          title: "输入 http://airplayx.local 或显示的 IP",
          body: "输入 http://airplayx.local（若电视浏览器无法解析 .local，请改用 App 显示的数字 IP 地址）。"
        },
        {
          title: "选择屏幕镜像、照片或视频",
          body: "在 App 里选择想分享的内容，即可在电视浏览器实时观看。"
        },
      ],
      checklist: [
        "确认您的智能电视具备兼容的现代浏览器（支持 WebRTC / HTML5 视频）。",
        "若电视无法解析 .local，请使用 App 显示的数字 IP 地址。",
      ],
      faqs: [
        {
          q: "电视需要支持 DLNA 或 AirPlay 吗？",
          a: "不需要！它完全通过电视的网页浏览器运行，因此不需要 DLNA 或 AirPlay 支持。"
        },
      ],
    },
    'live-camera-stream-iphone-to-screen': {
      badge: '实时相机 • 教学与演示',
      shortTitle: '实时相机投上浏览器',
      title: '将 iPhone 实时相机画面投上浏览器大屏，用于教学与实物展示',
      excerpt: '把 iPhone 变成无线实物展台，在教室投影仪或会议大屏浏览器上实时查看镜头画面。',
      steps: [
        {
          title: "在 App 里打开实时相机",
          body: "选择实时相机模式，将 iPhone 的相机画面通过本地 Wi-Fi 串流出去。"
        },
        {
          title: "在浏览器打开接收页面",
          body: "扫描二维码，或在教室投影仪电脑或大屏幕的 Chrome、Safari、Edge 打开本地网址。"
        },
        {
          title: "将 iPhone 对准要展示的主体",
          body: "把 iPhone 架在支架上，即可实时展示实物产品、手写笔记或实验过程。"
        },
        {
          title: "需要时远程拍照留存",
          body: "从浏览器触发远程快门，即可在展示过程中保存高分辨率快照。"
        },
      ],
      checklist: [
        "出现提示时，允许相机与麦克风权限。",
        "确保要展示的物品或文件有充足的光线。",
      ],
      faqs: [
        {
          q: "可以用后置相机让文件文字更清楚吗？",
          a: "可以，您可以串流 iPhone 高分辨率的后置相机画面，文件与产品展示都清晰锐利。"
        },
      ],
    },
    'remote-camera-shutter-group-photos': {
      badge: '实时相机 • 远程遥控拍照',
      shortTitle: '远程预览构图与遥控快门',
      title: '实时相机与远程遥控拍照：在另一台设备的浏览器预览构图并按下快门',
      excerpt: '把手机架在远处，在手边的 iPad、电脑或另一部手机浏览器中实时预览镜头并远程拍照，帮伴侣拍照、多人合影更轻松。',
      steps: [
        {
          title: "把 iPhone 架在支架或三脚架上",
          body: "将 iPhone 放在想要取景的位置，在 App 里选择实时相机。"
        },
        {
          title: "在另一台设备打开浏览器预览",
          body: "用 iPad、另一部手机或笔记本浏览器扫描二维码，就能看到 iPhone 相机看到的画面。"
        },
        {
          title: "拍照前先确认构图与姿势",
          body: "看着浏览器实时预览，帮伴侣取好人像构图、排好合影队形，或自己走进画面里。"
        },
        {
          title: "在浏览器按下远程快门",
          body: "直接从浏览器点按远程快门按钮，即可拍下清晰的原始分辨率照片。"
        },
      ],
      checklist: [
        "允许「照片图库添加」权限，拍摄的照片才会存回 iPhone。",
        "让两台设备保持连接同一个本地 Wi-Fi。",
      ],
      faqs: [
        {
          q: "第二部手机或 iPad 需要安装 App 吗？",
          a: "不需要！只要在第二部手机或 iPad 的 Safari 或 Chrome 打开二维码链接，就能预览画面并触发快门。"
        },
      ],
    },
    'cast-local-videos-photos-iphone-tv': {
      badge: '相册媒体 • 照片与视频',
      shortTitle: '相册照片、Live Photo 与视频',
      title: '将相册照片、Live Photo 与本地视频投上任意浏览器大屏',
      excerpt: '家庭娱乐时一键把相册照片、Live Photo 与本地视频投上电视或电脑浏览器，大屏观看更尽兴。',
      steps: [
        {
          title: "打开 App 并连接浏览器",
          body: "在电视、笔记本或平板的浏览器扫描二维码，或输入本地网址。"
        },
        {
          title: "在 App 里选择照片或视频",
          body: "从 iPhone 图库中选择照片、实况照片（Live Photo）或本地视频。"
        },
        {
          title: "在更大的浏览器屏幕上一起观看",
          body: "您的媒体会通过本地 Wi-Fi 直接串流到浏览器，无需上传到任何云端。"
        },
      ],
      checklist: [
        "出现提示时，允许访问照片图库。",
        "投放大型本地视频时，让 App 保持在前台运行。",
      ],
      faqs: [
        {
          q: "支持实况照片（Live Photo）吗？",
          a: "支持！您可以将普通照片、实况照片与本地视频直接分享到连接中的浏览器。"
        },
      ],
    },
    'cast-pdf-files-presentations-to-browser': {
      badge: '文件文档 • 会议与教学',
      shortTitle: 'PDF 与演示文稿投浏览器',
      title: '将 PDF、文档与演示文稿无线分享到浏览器，会议讲解更直观',
      excerpt: '无需 U 盘或数据线，直接把手机里的 PDF、文档和演示文稿投上会议室或教室浏览器。',
      steps: [
        {
          title: "连接演示电脑的浏览器",
          body: "在会议室或教室的电脑打开 Chrome、Safari 或 Edge，前往 App 的本地网址。"
        },
        {
          title: "在 App 里选择文件",
          body: "从 iOS「文件」App 挑选 PDF、文档或演示文稿。"
        },
        {
          title: "在大屏幕上无线演示",
          body: "您的文档会在浏览器里干净利落地显示，会议或教学马上就能用。"
        },
      ],
      checklist: [
        "确认演示电脑与 iPhone 连接同一个本地 Wi-Fi。",
        "使用 PDF 格式，各浏览器之间的版面最一致。",
      ],
      faqs: [
        {
          q: "与会者也能在自己的浏览器看同一个画面吗？",
          a: "可以，同一个 Wi-Fi 上的多个浏览器能同时打开该网址（建议同时连接不超过 3 个浏览器）。"
        },
      ],
    },
    'multi-browser-casting-up-to-3-screens': {
      badge: '多端同看 • 最多 3 个',
      shortTitle: '多浏览器同时接收 (≤3)',
      title: '支持多个浏览器同时接收同一画面（建议同时连接不超过 3 个）',
      excerpt: '在同一 Wi-Fi 下用电视、电脑、iPad 打开同一网址即可同时观看，接收端免装任何客户端。',
      steps: [
        {
          title: "在 iPhone 上开始会话",
          body: "在 App 里启动屏幕镜像、实时相机、照片或文件。"
        },
        {
          title: "在其他浏览器打开相同网址",
          body: "在同一个 Wi-Fi 的第二台或第三台设备上，前往相同的本地网址或扫描二维码。"
        },
        {
          title: "同时连接的浏览器保持在 3 个以内",
          body: "虽然可以同时连接多个浏览器，但保持在 3 个以内，帧率才流畅、延迟才低。"
        },
      ],
      checklist: [
        "同时向 2–3 个浏览器串流时，使用 5 GHz Wi-Fi。",
        "为确保播放流畅，同时连接的浏览器以 3 个为上限。",
      ],
      faqs: [
        {
          q: "为什么建议同时连接的浏览器最多 3 个？",
          a: "每个连接的浏览器都会通过 Wi-Fi 从您的 iPhone 接收一路串流。保持在 3 个以内，才能确保流畅性能，不让手机或路由器过载。"
        },
      ],
    },
    '30-languages-auto-system-localization': {
      badge: '多语言 • 30 种语言',
      shortTitle: '支持 30 种语言与跟随系统',
      title: '内置 30 种语言本地化与自动跟随系统语言',
      excerpt: '支持跟随 iOS 系统语言并提供 30 种语言切换，搭配首次启动引导轻松上手。',
      steps: [
        {
          title: "自动检测系统语言",
          body: "安装 App 时，它会在支持的 30 种语言地区中，自动与您 iPhone 或 iPad 的系统语言保持一致。"
        },
        {
          title: "随时在 App 内切换语言",
          body: "若您想用与设备默认不同的语言，请打开 App 内的语言设置。"
        },
        {
          title: "使用内置功能指南",
          body: "首次启动引导与 App 内功能指南，会以您的语言一步步介绍屏幕镜像、实时相机、照片与文件功能。"
        },
      ],
      checklist: [
        "更新至 v1.5 或以上版本，以获得完整的 30 种语言支持与跟随系统检测。",
        "第一次投放时，建议先看看 App 内的功能指南。",
      ],
      faqs: [
        {
          q: "可以不改 iPhone 系统语言，只改 App 语言吗？",
          a: "可以，您可以直接在 App 设置中选择 30 种支持语言中的任一种，或让它继续跟随系统语言。"
        },
      ],
    },
    'fix-iphone-screen-mirroring-lag': {
      badge: '排查优化 • 流畅度',
      shortTitle: '解决投屏卡顿与延迟',
      title: '如何减少无线浏览器投屏的延迟和卡顿，保持流畅体验',
      excerpt: '切换 5 GHz Wi-Fi、关闭低电量模式以及保持前台运行的实用排查指南。',
      steps: [
        {
          title: "将两台设备都切换到 5 GHz Wi-Fi",
          body: "2.4 GHz Wi-Fi 带宽有限且干扰严重。将 iPhone 与接收端都连上 5 GHz，延迟会大幅降低。"
        },
        {
          title: "关闭 iPhone 的低电量模式",
          body: "iOS 低电量模式会限制硬件视频编码与后台网络。镜像期间请将它关闭。"
        },
        {
          title: "同时连接的浏览器保持在 3 个以内",
          body: "若路由器距离较远，关闭多余的浏览器标签页、接收端保持在 3 个以内，帧率会更稳定。"
        },
      ],
      checklist: [
        "让 App 保持活跃，并遵循保持前台投放的提示，会话更稳定。",
        "使用最新版的 Chrome、Safari 或 Edge。",
      ],
      faqs: [
        {
          q: "为什么锁定 iPhone 时镜像会暂停？",
          a: "iOS 会在设备锁定时暂停 ReplayKit 屏幕捕捉。进行中的镜像会话请保持屏幕唤醒。"
        },
      ],
    },
    'same-wifi-bonjour-airplayx-local': {
      badge: '网络原理 • 局域网',
      shortTitle: 'airplayx.local 工作原理',
      title: 'airplayx.local 与局域网自动发现是怎么工作的（零云端）',
      excerpt: '了解 Bonjour mDNS、80/8080 端口自动回退以及 iOS 本地网络权限如何实现无外网直连。',
      steps: [
        {
          title: "iPhone 上的内嵌 HTTP + WebSocket 服务器启动",
          body: "App 会绑定 iPhone Wi-Fi 接口上的 80 端口（若已被占用则改用 8080）。"
        },
        {
          title: "Bonjour 广播 airplayx.local",
          body: "mDNS 会连同二维码与数字 IP，一并广播好记的主机名 http://airplayx.local。"
        },
        {
          title: "您的浏览器通过局域网直接连接",
          body: "所有 HTML5、WebSocket 信令与 WebRTC 媒体数据包，都只留在路由器的本地子网之内。"
        },
      ],
      checklist: [
        "确认 iOS 设置中的「本地网络」权限已启用。",
        "若公司或酒店 Wi-Fi 屏蔽了 mDNS，请使用 App 显示的数字 IP 地址。",
      ],
      faqs: [
        {
          q: "没有互联网时 airplayx.local 还能用吗？",
          a: "可以！只要 Wi-Fi 路由器开着机、两台设备都连着，即使没有互联网，浏览器投放也能运行。"
        },
      ],
    },
    'private-local-wifi-screen-mirroring': {
      badge: '隐私安全 • 纯浏览器投屏',
      shortTitle: '免装接收端 & 局域网隐私',
      title: '纯浏览器投屏与 100% 局域网隐私：为什么免装接收端与零云端很重要',
      excerpt: '无需注册登录、不经第三方服务器中转，商务演示文稿与家庭私人照片全程留在您的本地 Wi-Fi 内。',
      steps: [
        {
          title: "Windows、Mac、iPad、手机与智能电视浏览器都能用",
          body: "不必再到处找各平台专用的接收端 App，只要打开 Chrome、Safari、Edge 或兼容的电视浏览器即可。"
        },
        {
          title: "没有账号或注册门槛",
          body: "打开 App 就能立即开始投放，不必创建账号，也不必绑定社交账号。"
        },
        {
          title: "机密演示与私人照片都安心",
          body: "您的演示文稿、家庭照片、实况照片与私人视频，绝不会经过任何第三方媒体服务器。"
        },
      ],
      checklist: [
        "可在没有互联网的独立工作室或办公室 Wi-Fi 网络中运行。",
        "支持 30 种语言，并可自动检测系统语言。",
      ],
      faqs: [
        {
          q: "为什么 App 会要求「本地网络」权限？",
          a: "iOS 规定 App 必须取得本地网络权限，才能托管本地网页并直接串流到您 Wi-Fi 上的浏览器。"
        },
      ],
    },
    'mirror-iphone-to-hotel-tv-browser': {
      badge: '投屏 • 酒店电视',
      shortTitle: 'iPhone 到酒店电视',
      title: '不用 Apple TV，把 iPhone 画面投到酒店电视浏览器的方法',
      excerpt: '打开酒店电视自带的浏览器，通过客房 Wi-Fi 或 iPhone 个人热点连上 Screen Mirroring: Browser Cast 就行。不需要 Apple TV、不用接线，电视上也不必再装 App。',
      steps: [
        {
          title: '先确认酒店电视有可用的浏览器',
          body: '多数新型酒店电视（Samsung、LG、Sony、Android TV）都自带浏览器。打开浏览器，确认可以输入网址。如果电视被锁在酒店入口页面、没有浏览器可用，改用笔记本的浏览器。'
        },
        {
          title: '把 iPhone 和电视连上同一个网络',
          body: '先让两台设备都连上酒店 Wi-Fi。酒店网络常常会隔离设备之间的连接，如果电视连不上手机，请改用 App 显示的数字 IP 地址，不要用 http://airplayx.local。'
        },
        {
          title: '酒店 Wi-Fi 挡住设备互连时，改用 iPhone 个人热点',
          body: '在 iPhone 上开启“个人热点”，再把电视连上这个热点。手机和电视就处在同一个局域网了，在电视浏览器打开 App 显示的地址即可。投屏画面直接在两台设备之间传输。'
        },
        {
          title: '在电视浏览器打开地址，开始屏幕镜像',
          body: '扫描二维码，或在电视浏览器输入局域网地址，接着在 Screen Mirroring: Browser Cast 里选择“屏幕镜像”，再启动 iOS 屏幕广播。几秒钟后 iPhone 画面就会出现在酒店电视上。'
        },
        {
          title: '在大屏幕上看照片、视频和 App',
          body: '可以直接在大屏幕上展示旅行照片、下载好的视频、地图或演示文稿。部分视频 App 会阻止屏幕录制，受保护的播放画面可能一片黑；自己的照片和视频则可以正常播放。'
        },
      ],
      checklist: [
        '在 iOS「设置」里允许 App 使用“本地网络”。',
        '电视浏览器打不开 airplayx.local 时，改用 App 显示的数字 IP 地址。',
        '投屏时让 iPhone 屏幕保持开启，锁定后 iOS 会暂停屏幕捕捉。',
      ],
      faqs: [
        {
          q: '酒店房间里需要 Apple TV 或 Chromecast 吗？',
          a: '不需要。酒店电视自带的浏览器就是接收端，只要打开 App 显示的局域网地址即可，不需要额外硬件，也不必在电视上装 App。'
        },
        {
          q: '酒店 Wi-Fi 就能用吗，还是需要开个人热点？',
          a: '先试酒店 Wi-Fi。如果电视看不到 iPhone（酒店网络隔离设备时很常见），就把电视改连 iPhone 个人热点，并使用 App 显示的数字 IP 地址。'
        },
        {
          q: '用热点投屏会耗用移动数据吗？',
          a: '投屏画面直接在 iPhone 和电视之间的热点局域网传输，画面本身不会耗用移动数据。但电视自己在热点上从网络加载的内容会用数据，投屏时请先关掉电视上的视频 App。'
        },
      ],
    },
    'mirror-iphone-to-chromebook-browser': {
      badge: '屏幕镜像 • Chromebook',
      shortTitle: 'iPhone 到 Chromebook',
      title: '不用 AirPlay 接收器，把 iPhone 画面投屏到 Chromebook',
      excerpt: '可以，不需要 Apple TV，也不用装接收 App。在 Chromebook 的 Chrome 里打开 Screen Mirroring: Browser Cast 显示的局域网地址，iPhone 画面就会通过同一个 Wi-Fi 出现在浏览器里。',
      steps: [
        {
          title: '把 iPhone 和 Chromebook 连上同一个 Wi-Fi',
          body: '两台设备要连同一个局域网。学校或公司 Wi-Fi 有时会把设备互相隔离；如果 Chromebook 连不到你的手机，改用你能控制的网络，例如把 Chromebook 连到 iPhone 个人热点。',
        },
        {
          title: '在 App 里开始屏幕镜像',
          body: '在 iPhone 或 iPad 打开 Screen Mirroring: Browser Cast，选择屏幕镜像，App 会显示接收用的局域网地址和二维码。',
        },
        {
          title: '在 Chromebook 的 Chrome 里打开该地址',
          body: '把显示的地址输入 Chromebook 的 Chrome。如果 http://airplayx.local 打不开，改用 App 显示的数字 IP 地址。Chromebook 上不需要安装任何东西。',
        },
        {
          title: '开始 iOS 屏幕广播并开始演示',
          body: '按 App 提示开始 iOS 屏幕广播，几秒内 iPhone 画面就会出现在 Chrome 标签页。很适合在教室的 Chromebook，或接上投影仪的 Chromebook 上展示手机专属 App、照片或实时操作。',
        },
      ],
      checklist: [
        '在 iOS 设置里允许 App 的「本地网络」权限。',
        '长时间演示时把 Chromebook 接上电源，并避免屏幕休眠。',
        '学校网络挡住 .local 地址时，改用数字 IP 地址。',
      ],
      faqs: [
        {
          q: 'Chromebook 可以接收 iPhone 的 AirPlay 吗？',
          a: 'Chromebook 没有内置 AirPlay 接收器，所以 iPhone 的屏幕镜像列表里不会出现它。走浏览器路线就避开这个问题：Chromebook 的 Chrome 打开 App 的局域网地址就成为接收端，不用装扩展程序或接收 App。',
        },
        {
          q: '学校管理的 Chromebook 也能用吗？',
          a: '只需要 Chrome 和共用的局域网，不用安装任何东西，很适合不能加装 App 的环境。如果学校 Wi-Fi 把设备互相隔离，页面会打不开；这时把 Chromebook 连到 iPhone 个人热点，让两台设备在同一个局域网即可。',
        },
        {
          q: '学生可以各自用 Chromebook 同时看吗？',
          a: '同一个会话最多可由 3 个浏览器同时观看，适合围着几台 Chromebook 的小组。全班一起看时，建议投屏到接着教室投影仪或大屏的那台 Chromebook。',
        },
      ],
    },
  },
  es: {
    'mirror-iphone-to-projector': {
      badge: "Duplicación • Proyector",
      shortTitle: "iPhone al proyector",
      title: "Duplica tu iPhone en un proyector sin Apple TV",
      excerpt: "Duplica tu iPhone en el proyector del aula o la sala de reuniones sin Apple TV: abre en un navegador la dirección local de Screen Mirroring: Browser Cast.",
      steps: [
        {
          title: "Dale un navegador al proyector",
          body: "La mayoría de los proyectores no tienen navegador: conecta un portátil por HDMI y usa Chrome, Edge o Safari como receptor. Un proyector inteligente con navegador puede abrir la dirección directamente."
        },
        {
          title: "Pon el iPhone y el receptor en la misma Wi-Fi",
          body: "Conecta el iPhone y el portátil (o el proyector inteligente) a la misma red local. Si la Wi-Fi del aula u oficina aísla los dispositivos, conecta el portátil al punto de acceso personal del iPhone."
        },
        {
          title: "Inicia la duplicación en la app",
          body: "Abre Screen Mirroring: Browser Cast en tu iPhone o iPad y elige Duplicación de pantalla. La app muestra una dirección web local y un código QR."
        },
        {
          title: "Abre la dirección, emite y pon pantalla completa",
          body: "Escribe la dirección en el navegador del portátil. Si http://airplayx.local no se resuelve, usa la IP numérica de la app. Inicia la emisión de pantalla de iOS desde el aviso y pon el navegador a pantalla completa."
        },
      ],
      checklist: [
        "Permite el acceso a la red local para la app en Ajustes de iOS.",
        "Prueba la entrada HDMI y la pantalla completa antes de la clase o reunión.",
        "Activa No molestar para que las notificaciones no salgan en grande.",
      ],
      faqs: [
        {
          q: "Mi proyector no tiene navegador ni Wi-Fi. ¿Puedo duplicar?",
          a: "Sí, si un portátil conectado por HDMI puede abrir un navegador. El portátil recibe la pantalla del iPhone por la Wi-Fi local y el proyector solo muestra la pantalla del portátil, sin necesitar funciones inalámbricas."
        },
        {
          q: "¿Y si no hay una Wi-Fi útil en la sala?",
          a: "Activa el punto de acceso personal del iPhone y conecta el portátil. Ambos quedan en una red local que controlas, que también es la solución habitual cuando la Wi-Fi de la escuela u oficina aísla dispositivos."
        },
        {
          q: "¿La imagen irá por detrás de mi voz?",
          a: "Duplicar por Wi-Fi siempre añade algo de retraso, así que encaja mejor con diapositivas, fotos y demostraciones que con juegos rápidos. Una red 5 GHz estable y el receptor cerca del router ayudan a que vaya fluido."
        },
      ],
    },
    'mirror-iphone-to-pc-browser': {
      badge: "Duplicación • Windows PC",
      shortTitle: "iPhone al navegador del PC",
      title: "Duplicar el iPhone en el PC sin instalar nada",
      excerpt: "Duplica la pantalla de tu iPhone o iPad en Chrome o Edge en Windows por Wi-Fi local, sin instalar ningún programa en el PC.",
      steps: [
        {
          title: "Conecta el iPhone y el PC con Windows a la misma Wi-Fi",
          body: "Asegúrate de que ambos dispositivos están en la misma red local del router. Evita las redes Wi-Fi de invitados con aislamiento de clientes activado."
        },
        {
          title: "Inicia la duplicación de pantalla en la app",
          body: "Abre Screen Mirroring: Browser Cast en tu iPhone o iPad y elige Duplicar pantalla para arrancar el servidor local del navegador."
        },
        {
          title: "Abre la dirección local en Chrome o Edge en tu PC",
          body: "Escribe la dirección web local que se muestra (o escanea el código QR si usas un portátil o una tableta) en Chrome o Edge."
        },
        {
          title: "Inicia la emisión de pantalla de iOS",
          body: "Sigue las indicaciones de la app para iniciar la emisión de pantalla de iOS. La pantalla de tu iPhone aparecerá en el navegador del PC en unos segundos."
        },
      ],
      checklist: [
        "Permite el acceso a la red local de la app en los Ajustes de iOS.",
        "Usa Wi-Fi de 5 GHz o Ethernet por cable en el PC para lograr la menor latencia.",
        "Usa versiones recientes de Chrome o Edge para la mejor compatibilidad con WebRTC.",
      ],
      faqs: [
        {
          q: "¿Necesito instalar algún controlador o programa receptor en Windows?",
          a: "No. Solo tienes que abrir la dirección local que muestra la app en Chrome o Edge en Windows. No hace falta ninguna app receptora."
        },
        {
          q: "¿Funciona por USB o solo por Wi-Fi?",
          a: "Transmite de forma inalámbrica a través de tu red Wi-Fi local, directamente a tu navegador."
        },
      ],
    },
    'mirror-iphone-to-mac-browser': {
      badge: "Duplicación • macOS",
      shortTitle: "iPhone al navegador del Mac",
      title: "Duplicar el iPhone en un Mac con Safari o Chrome",
      excerpt: "Duplica la pantalla, las fotos o los PDF de tu iPhone en Safari o Chrome de cualquier Mac por Wi-Fi local: ideal para demos y pruebas sin cables.",
      steps: [
        {
          title: "Conecta el iPhone y el Mac a la misma Wi-Fi",
          body: "Asegúrate de que tu iPhone y tu Mac están conectados a la misma red Wi-Fi local."
        },
        {
          title: "Abre http://airplayx.local en tu Mac",
          body: "En Safari o Chrome en macOS, visita http://airplayx.local o introduce la dirección IP que muestra la app."
        },
        {
          title: "Elige Duplicar pantalla, Cámara, Fotos o Archivos",
          body: "Selecciona el modo que quieras en la app de iOS y empieza a transmitir al navegador de tu Mac."
        },
        {
          title: "Míralo a pantalla completa en el navegador del Mac",
          body: "Activa el modo de pantalla completa en Safari o Chrome para presentaciones y demos de apps impecables."
        },
      ],
      checklist: [
        "El iPhone y el Mac están en la misma Wi-Fi local.",
        "Usa una versión reciente de Safari, Chrome o Edge en macOS.",
      ],
      faqs: [
        {
          q: "¿También funciona en Mac antiguos?",
          a: "¡Sí! Como usa un navegador web estándar (Safari, Chrome o Edge), funciona en cualquier Mac, tenga o no receptor AirPlay integrado."
        },
      ],
    },
    'cast-iphone-to-smart-tv-browser': {
      badge: "Smart TV • Navegador",
      shortTitle: "Enviar a la Smart TV",
      title: "Ver el iPhone en el navegador de tu Smart TV",
      excerpt: "Abre http://airplayx.local o escanea el QR en el navegador de tu Smart TV para ver la pantalla, las fotos y los vídeos del iPhone. Sin apps en la TV.",
      steps: [
        {
          title: "Inicia la app en tu iPhone",
          body: "Conecta tu iPhone y tu Smart TV a la misma Wi-Fi y abre Screen Mirroring: Browser Cast."
        },
        {
          title: "Abre el navegador web integrado de tu Smart TV",
          body: "Abre el navegador web de tu Smart TV (por ejemplo, Samsung, LG, Sony o una Android TV con un navegador compatible)."
        },
        {
          title: "Escribe http://airplayx.local o la IP que se muestra",
          body: "Introduce http://airplayx.local (o la dirección numérica que muestra la app si el navegador de tu TV no resuelve .local)."
        },
        {
          title: "Elige Duplicar pantalla, Fotos o Vídeos",
          body: "Elige en la app lo que quieres compartir y míralo en directo en el navegador de tu TV."
        },
      ],
      checklist: [
        "Asegúrate de que tu Smart TV tiene un navegador moderno compatible (compatible con WebRTC y vídeo HTML5).",
        "Si .local no se resuelve en tu TV, usa la dirección IP numérica que muestra la app.",
      ],
      faqs: [
        {
          q: "¿Necesito DLNA o AirPlay en mi TV?",
          a: "¡No! Todo funciona a través del navegador web de tu TV, así que no necesitas compatibilidad con DLNA ni AirPlay."
        },
      ],
    },
    'live-camera-stream-iphone-to-screen': {
      badge: "Cámara en directo • Clases y demos",
      shortTitle: "Cámara en directo al navegador",
      title: "iPhone como cámara en directo en el navegador",
      excerpt: "Convierte tu iPhone en una cámara de documentos inalámbrica y muestra la imagen en directo en un navegador compatible en un proyector, portátil o TV.",
      steps: [
        {
          title: "Abre Cámara en directo en la app",
          body: "Elige el modo Cámara en directo para transmitir la imagen de la cámara de tu iPhone por la Wi-Fi local."
        },
        {
          title: "Abre la página receptora en un navegador",
          body: "Escanea el código QR o abre la dirección local en Chrome, Safari o Edge en el ordenador del proyector del aula o en la pantalla grande."
        },
        {
          title: "Coloca el iPhone sobre lo que vas a mostrar",
          body: "Monta tu iPhone en un soporte para mostrar productos físicos, notas manuscritas o experimentos en tiempo real."
        },
        {
          title: "Captura a distancia cuando lo necesites",
          body: "Dispara el obturador remoto desde el navegador para guardar instantáneas en alta resolución durante la sesión."
        },
      ],
      checklist: [
        "Concede los permisos de Cámara y Micrófono cuando se te pidan.",
        "Asegúrate de que el objeto o documento que muestras tiene buena iluminación.",
      ],
      faqs: [
        {
          q: "¿Puedo usar la cámara trasera para que el texto se vea más nítido?",
          a: "Sí, puedes transmitir la imagen de la cámara trasera de alta resolución de tu iPhone para documentos y productos con total nitidez."
        },
      ],
    },
    'remote-camera-shutter-group-photos': {
      badge: "Cámara en directo • Disparador remoto",
      shortTitle: "Disparador remoto y fotos de grupo",
      title: "Cámara en directo y disparador remoto en grupo",
      excerpt: "Coloca el iPhone en un trípode, mira la vista en directo en el navegador de un iPad, portátil u otro móvil y dispara la foto a distancia.",
      steps: [
        {
          title: "Monta el iPhone en un soporte o trípode",
          body: "Coloca tu iPhone donde quieras encuadrar la foto y selecciona Cámara en directo en la app."
        },
        {
          title: "Abre la vista previa en el navegador de otro dispositivo",
          body: "Escanea el código QR con tu iPad, otro móvil o el navegador de tu portátil para ver exactamente lo que ve la cámara de tu iPhone."
        },
        {
          title: "Comprueba el encuadre y la pose antes de disparar",
          body: "Encuadra un retrato para tu pareja, alinea una foto de grupo o métete tú en el plano mientras miras la vista previa en directo del navegador."
        },
        {
          title: "Pulsa el disparador remoto en el navegador",
          body: "Toca el botón del disparador remoto directamente en el navegador para capturar una foto nítida a resolución completa."
        },
      ],
      checklist: [
        "Permite añadir fotos a la fototeca para que las fotos capturadas se guarden en tu iPhone.",
        "Mantén ambos dispositivos en la misma Wi-Fi local.",
      ],
      faqs: [
        {
          q: "¿El segundo móvil o iPad necesita tener la app instalada?",
          a: "¡No! Solo tienes que abrir el enlace del QR en Safari o Chrome en el segundo móvil o iPad para previsualizar y disparar."
        },
      ],
    },
    'cast-local-videos-photos-iphone-tv': {
      badge: "Multimedia • Fotos y vídeos",
      shortTitle: "Fotos, Live Photos y vídeos",
      title: "Fotos y vídeos del iPhone en el navegador",
      excerpt: "Comparte las fotos, Live Photos y vídeos locales de tu iPhone directamente en el navegador de una TV, un Mac o un PC para verlos en pantalla grande.",
      steps: [
        {
          title: "Abre la app y conecta tu navegador",
          body: "Escanea el código QR o introduce la dirección local en el navegador de tu TV, portátil o tableta."
        },
        {
          title: "Elige Fotos o Vídeos en la app",
          body: "Selecciona fotos, Live Photos o vídeos locales de la fototeca de tu iPhone."
        },
        {
          title: "Disfrutadlo juntos en la pantalla grande",
          body: "Tus contenidos se transmiten directamente por la Wi-Fi local al navegador, sin subir nada a la nube."
        },
      ],
      checklist: [
        "Concede el acceso a la fototeca cuando se te pida.",
        "Mantén la app activa en primer plano mientras envías vídeos locales grandes.",
      ],
      faqs: [
        {
          q: "¿Se admiten las Live Photos?",
          a: "¡Sí! Puedes compartir fotos normales, Live Photos y vídeos locales directamente en el navegador conectado."
        },
      ],
    },
    'cast-pdf-files-presentations-to-browser': {
      badge: "Archivos • Reuniones y clases",
      shortTitle: "PDF y archivos al navegador",
      title: "PDF y presentaciones en el navegador, sin cables",
      excerpt: "Comparte PDF, documentos y presentaciones desde tu iPhone o iPad en el navegador de una sala de reuniones o un aula, sin pendrives ni cables.",
      steps: [
        {
          title: "Conecta el navegador del ordenador de la presentación",
          body: "Abre Chrome, Safari o Edge en el ordenador de la sala de reuniones o del aula y visita la dirección local de la app."
        },
        {
          title: "Elige Archivos en la app",
          body: "Elige un PDF, un documento o una presentación desde la app Archivos de iOS."
        },
        {
          title: "Presenta sin cables en la pantalla grande",
          body: "Tu documento se muestra en el navegador con un aspecto impecable, listo para reuniones o clases."
        },
      ],
      checklist: [
        "Asegúrate de que el ordenador de la presentación y el iPhone están en la misma Wi-Fi local.",
        "Usa el formato PDF para que el diseño se mantenga igual en todos los navegadores.",
      ],
      faqs: [
        {
          q: "¿Los asistentes también pueden ver la misma pantalla en sus navegadores?",
          a: "Sí, varios navegadores en la misma Wi-Fi pueden abrir la dirección a la vez (se recomiendan hasta 3 navegadores simultáneos)."
        },
      ],
    },
    'multi-browser-casting-up-to-3-screens': {
      badge: "Multipantalla • Hasta 3 navegadores",
      shortTitle: "Varios navegadores a la vez (≤3)",
      title: "Enviar a varios navegadores (hasta 3 pantallas)",
      excerpt: "¿Quieres compartir la pantalla o la cámara del iPhone en una TV, un portátil y un iPad a la vez? Abre la misma dirección local en varios navegadores.",
      steps: [
        {
          title: "Inicia tu sesión en el iPhone",
          body: "Inicia Duplicar pantalla, Cámara en directo, Fotos o Archivos en la app."
        },
        {
          title: "Abre la misma dirección en más navegadores",
          body: "Visita la misma URL local o escanea el código QR en un segundo o tercer dispositivo conectado a la misma Wi-Fi."
        },
        {
          title: "Mantén los navegadores simultáneos en 3 o menos",
          body: "Aunque pueden conectarse varios navegadores a la vez, mantenerlos en 3 o menos conserva una frecuencia de imagen fluida y una latencia baja."
        },
      ],
      checklist: [
        "Usa Wi-Fi de 5 GHz cuando transmitas a 2 o 3 navegadores a la vez.",
        "Limita los navegadores simultáneos a 3 o menos para una reproducción fluida.",
      ],
      faqs: [
        {
          q: "¿Por qué se recomiendan como máximo 3 navegadores simultáneos?",
          a: "Cada navegador conectado recibe una transmisión de tu iPhone por Wi-Fi. Mantenerlo en 3 o menos garantiza un rendimiento fluido sin sobrecargar el teléfono ni el router."
        },
      ],
    },
    '30-languages-auto-system-localization': {
      badge: "Idiomas • 30 idiomas",
      shortTitle: "30 idiomas y detección automática",
      title: "30 idiomas y detección automática del sistema",
      excerpt: "Screen Mirroring: Browser Cast incluye 30 idiomas de serie y se adapta automáticamente al idioma del sistema de tu iOS.",
      steps: [
        {
          title: "Detección automática del idioma del sistema",
          body: "Al instalar la app, esta se adapta automáticamente al idioma del sistema de tu iPhone o iPad entre los 30 idiomas admitidos."
        },
        {
          title: "Cambia de idioma cuando quieras dentro de la app",
          body: "Abre los ajustes de idioma de la app si prefieres un idioma distinto al predeterminado de tu dispositivo."
        },
        {
          title: "Usa las guías de funciones integradas",
          body: "La guía de bienvenida y las guías de funciones de la app te explican Duplicar pantalla, Cámara en directo, Fotos y Archivos en tu idioma."
        },
      ],
      checklist: [
        "Actualiza a la v1.5 o posterior para disfrutar de los 30 idiomas y la detección según el sistema.",
        "Consulta las guías de funciones de la app si es tu primera vez transmitiendo.",
      ],
      faqs: [
        {
          q: "¿Puedo cambiar el idioma de la app sin cambiar el idioma del sistema del iPhone?",
          a: "Sí, puedes elegir cualquiera de los 30 idiomas admitidos directamente en los ajustes de la app, o dejar que siga el idioma de tu sistema."
        },
      ],
    },
    'fix-iphone-screen-mirroring-lag': {
      badge: "Solución de problemas • Rendimiento",
      shortTitle: "Corregir el retardo",
      title: "Cómo reducir el retardo al duplicar pantalla",
      excerpt: "Ajustes prácticos de Wi-Fi y de iOS para duplicar la pantalla en el navegador de forma fluida y con la mínima latencia.",
      steps: [
        {
          title: "Cambia ambos dispositivos a la Wi-Fi de 5 GHz",
          body: "La Wi-Fi de 2,4 GHz tiene un ancho de banda limitado y muchas interferencias. Conectar el iPhone y el receptor a 5 GHz reduce muchísimo la latencia."
        },
        {
          title: "Desactiva el modo de bajo consumo en el iPhone",
          body: "El modo de bajo consumo de iOS limita la codificación de vídeo por hardware y la red en segundo plano. Desactívalo mientras duplicas la pantalla."
        },
        {
          title: "Mantén los navegadores simultáneos en 3 o menos",
          body: "Si el router está lejos, cerrar las pestañas sobrantes y mantener los receptores en 3 o menos conserva una frecuencia de imagen fluida."
        },
      ],
      checklist: [
        "Mantén la app activa y sigue los consejos para transmitir en primer plano para sesiones estables.",
        "Usa versiones recientes de Chrome, Safari o Edge.",
      ],
      faqs: [
        {
          q: "¿Por qué se pausa la duplicación cuando bloqueo el iPhone?",
          a: "iOS pausa la captura de pantalla de ReplayKit cuando el dispositivo se bloquea. Mantén la pantalla encendida durante las sesiones de duplicación."
        },
      ],
    },
    'same-wifi-bonjour-airplayx-local': {
      badge: "Red • Wi-Fi local",
      shortTitle: "Cómo funciona airplayx.local",
      title: "Cómo funcionan airplayx.local y la red local",
      excerpt: "Entiende cómo Bonjour mDNS, las IP locales y el permiso de red local conectan tu navegador sin servidores externos.",
      steps: [
        {
          title: "El servidor HTTP + WebSocket integrado se inicia en el iPhone",
          body: "La app se enlaza al puerto 80 (u 8080 si está ocupado) en la interfaz Wi-Fi de tu iPhone."
        },
        {
          title: "Bonjour anuncia airplayx.local",
          body: "mDNS difunde el nombre de host fácil de recordar http://airplayx.local junto con el código QR y la IP numérica."
        },
        {
          title: "Tu navegador se conecta directamente por la red local",
          body: "Todo el HTML5, la señalización WebSocket y los paquetes multimedia WebRTC permanecen dentro de la subred local de tu router."
        },
      ],
      checklist: [
        "Asegúrate de que el permiso de red local está activado en los Ajustes de iOS.",
        "Si la Wi-Fi de tu empresa o de un hotel bloquea mDNS, usa la dirección IP numérica que muestra la app.",
      ],
      faqs: [
        {
          q: "¿airplayx.local funciona sin conexión a internet?",
          a: "¡Sí! Mientras el router Wi-Fi esté encendido y ambos dispositivos conectados, la transmisión al navegador funciona incluso sin internet."
        },
      ],
    },
    'private-local-wifi-screen-mirroring': {
      badge: "Privacidad • Browser Cast",
      shortTitle: "Privacidad local con Browser Cast",
      title: "Todo por Wi-Fi local: cero nube, cero registros",
      excerpt: "Olvídate de instalar apps receptoras en cada ordenador o TV y mantén cada fotograma dentro de tu Wi-Fi local.",
      steps: [
        {
          title: "Funciona en navegadores de Windows, Mac, iPad, móvil y Smart TV",
          body: "En lugar de buscar apps receptoras para cada plataforma, solo tienes que abrir Chrome, Safari, Edge o un navegador de TV compatible."
        },
        {
          title: "Sin cuentas ni registros obligatorios",
          body: "Abre la app y empieza a transmitir al instante, sin crear una cuenta ni vincular perfiles sociales."
        },
        {
          title: "Seguro para diapositivas confidenciales y fotos personales",
          body: "Tus presentaciones, fotos familiares, Live Photos y vídeos privados nunca pasan por servidores multimedia de terceros."
        },
      ],
      checklist: [
        "Funciona en redes Wi-Fi aisladas de estudios u oficinas sin internet.",
        "Admite 30 idiomas con detección automática del idioma del sistema.",
      ],
      faqs: [
        {
          q: "¿Por qué la app pide el permiso de red local?",
          a: "iOS exige el permiso de red local para que la app pueda alojar la página web local y transmitir directamente a los navegadores de tu Wi-Fi."
        },
      ],
    },
    'mirror-iphone-to-hotel-tv-browser': {
      badge: "Duplicación • TV del hotel",
      shortTitle: "iPhone a la TV del hotel",
      title: "Duplica el iPhone en la TV del hotel sin Apple TV",
      excerpt: "Abre el navegador de la TV del hotel y conéctalo a Screen Mirroring: Browser Cast por el Wi-Fi o el hotspot del iPhone. Sin Apple TV ni cables.",
      steps: [
        {
          title: "Comprueba que la TV del hotel tenga un navegador web utilizable",
          body: "La mayoría de las TV de hotel modernas (Samsung, LG, Sony, Android TV) incluyen un navegador web. Ábrelo y comprueba que puedes escribir una dirección web. Si la TV está bloqueada en el portal del hotel sin navegador, usa el navegador de tu portátil."
        },
        {
          title: "Conecta el iPhone y la TV a la misma red",
          body: "Conecta primero ambos dispositivos al Wi-Fi del hotel. Las redes de hotel suelen aislar los dispositivos entre sí, así que si la TV no puede llegar a tu teléfono, usa la dirección IP numérica que muestra la app en lugar de http://airplayx.local."
        },
        {
          title: "Si el Wi-Fi del hotel bloquea la comunicación entre dispositivos, usa el punto de acceso personal de tu iPhone",
          body: "Activa el punto de acceso personal en tu iPhone y conecta la TV a él. El teléfono y la TV compartirán una red local: abre en el navegador de la TV la dirección que muestra la app. La señal duplicada viaja directamente entre ambos dispositivos por esa red local."
        },
        {
          title: "Abre la dirección en el navegador de la TV e inicia la duplicación de pantalla",
          body: "Escanea el código QR o escribe la dirección local en el navegador de la TV, elige Duplicación de pantalla en Screen Mirroring: Browser Cast e inicia la difusión de pantalla de iOS. Tu pantalla aparecerá en la TV del hotel en segundos."
        },
        {
          title: "Mira tus fotos, vídeos y apps en pantalla grande",
          body: "Muestra las fotos del viaje, vídeos descargados, mapas o una presentación desde tu teléfono. Ten en cuenta que algunas apps de vídeo bloquean la captura de pantalla, por lo que la reproducción protegida puede verse en negro; tus propias fotos y vídeos se ven sin problema."
        },
      ],
      checklist: [
        "Permite el acceso a la red local para la app en Ajustes de iOS.",
        "Si el navegador de la TV no puede resolver airplayx.local, usa la dirección IP numérica que muestra la app.",
        "Mantén la pantalla del iPhone encendida: iOS pausa la captura de pantalla cuando el dispositivo se bloquea.",
      ],
      faqs: [
        {
          q: "¿Necesito un Apple TV o un Chromecast en la habitación del hotel?",
          a: "No. El navegador integrado de la TV del hotel hace de receptor: basta con abrir la dirección local que muestra la app. No hace falta hardware adicional ni ninguna app de TV."
        },
        {
          q: "¿Funciona con el Wi-Fi del hotel o necesito mi punto de acceso personal?",
          a: "Prueba primero el Wi-Fi del hotel. Si la TV no ve tu iPhone —algo habitual cuando la red aísla los dispositivos—, cambia la TV a tu punto de acceso personal y usa la dirección IP numérica que muestra la app."
        },
        {
          q: "¿Duplicar por punto de acceso consume mis datos móviles?",
          a: "La pantalla duplicada viaja directamente entre tu iPhone y la TV por la red local del punto de acceso, así que la señal en sí no consume datos móviles. Eso sí, lo que la propia TV cargue de internet mientras está en tu punto de acceso sí consume datos, así que mantén cerradas sus apps de vídeo mientras duplicas."
        },
      ],
    },
    'mirror-iphone-to-chromebook-browser': {
      badge: "Duplicación • Chromebook",
      shortTitle: "iPhone a Chromebook",
      title: "Duplica tu iPhone en un Chromebook sin receptor",
      excerpt: "Sí: duplica tu iPhone en un Chromebook sin Apple TV ni app receptora. Abre Chrome y entra en la dirección local de Screen Mirroring: Browser Cast.",
      steps: [
        {
          title: "Conecta el iPhone y el Chromebook a la misma Wi-Fi",
          body: "Une ambos dispositivos a la misma red local. En la Wi-Fi de un colegio u oficina, los dispositivos a veces están aislados entre sí: si el Chromebook no alcanza tu teléfono, prueba una red que controles, como el punto de acceso personal del iPhone con el Chromebook conectado a él.",
        },
        {
          title: "Inicia la duplicación de pantalla en la app",
          body: "Abre Screen Mirroring: Browser Cast en tu iPhone o iPad y elige Duplicación de pantalla. La app muestra una dirección web local y un código QR para el receptor.",
        },
        {
          title: "Abre la dirección local en Chrome en el Chromebook",
          body: "Escribe la dirección mostrada en Chrome en el Chromebook. Si http://airplayx.local no se resuelve, usa la dirección IP numérica que muestra la app. No hay que instalar nada en el Chromebook.",
        },
        {
          title: "Inicia la transmisión de pantalla de iOS y presenta",
          body: "Sigue el aviso de la app para iniciar la transmisión de pantalla de iOS. La pantalla del iPhone aparece en la pestaña de Chrome en segundos: ideal para mostrar una app solo móvil, fotos o una demo en directo en un Chromebook del aula o en el proyector conectado a él.",
        },
      ],
      checklist: [
        "Permite el acceso a la red local para la app en Ajustes de iOS.",
        "Mantén el Chromebook enchufado y con la pantalla activa durante una presentación larga.",
        "Usa la dirección IP numérica si la red del colegio bloquea los nombres .local.",
      ],
      faqs: [
        {
          q: "¿Puede un Chromebook recibir AirPlay de un iPhone?",
          a: "Los Chromebook no tienen receptor AirPlay integrado, así que no aparecen en el menú de duplicación del iPhone. La vía del navegador lo evita: Chrome en el Chromebook abre la dirección local de Screen Mirroring: Browser Cast y actúa como receptor, sin instalar extensiones ni apps receptoras.",
        },
        {
          q: "¿Funciona en un Chromebook gestionado por el colegio?",
          a: "Solo necesita Chrome y una red local compartida, así que no hay nada que instalar: útil cuando no puedes añadir apps. Si la Wi-Fi del colegio aísla los dispositivos, la página no cargará; conectar el Chromebook al punto de acceso personal del iPhone pone ambos en una misma red local.",
        },
        {
          q: "¿Pueden los alumnos verlo a la vez en sus propios Chromebook?",
          a: "Hasta 3 navegadores pueden ver la misma sesión a la vez, lo que encaja con un grupo pequeño alrededor de unos pocos Chromebook. Para toda la clase, duplica a un Chromebook conectado al proyector o la pantalla del aula.",
        },
      ],
    },
  },
  de: {
    'mirror-iphone-to-projector': {
      badge: "Spiegeln • Projektor",
      shortTitle: "iPhone auf Projektor",
      title: "iPhone auf Projektor spiegeln ohne Apple TV",
      excerpt: "iPhone ohne Apple TV auf den Projektor im Klassenzimmer oder Meetingraum spiegeln: lokale Adresse aus Screen Mirroring: Browser Cast im Browser öffnen.",
      steps: [
        {
          title: "Dem Projektor einen Browser geben",
          body: "Die meisten Projektoren haben keinen Browser: Schließe einen Laptop per HDMI an und nutze Chrome, Edge oder Safari als Empfänger. Ein smarter Projektor mit Browser kann die Adresse direkt öffnen."
        },
        {
          title: "iPhone und Empfänger ins gleiche WLAN",
          body: "Verbinde iPhone und Laptop (oder smarten Projektor) mit demselben lokalen Netzwerk. Isoliert das Schul- oder Büro-WLAN die Geräte, verbinde den Laptop stattdessen mit dem persönlichen Hotspot des iPhones."
        },
        {
          title: "Bildschirmspiegelung in der App starten",
          body: "Öffne Screen Mirroring: Browser Cast auf iPhone oder iPad und wähle Bildschirmspiegelung. Die App zeigt eine lokale Webadresse und einen QR-Code."
        },
        {
          title: "Adresse öffnen, übertragen, Vollbild",
          body: "Tippe die Adresse in den Browser auf dem Laptop. Löst http://airplayx.local nicht auf, nutze die numerische IP aus der App. Starte dann die iOS-Bildschirmübertragung und stelle den Browser auf Vollbild."
        },
      ],
      checklist: [
        "Lokales Netzwerk für die App in den iOS-Einstellungen erlauben.",
        "HDMI-Eingang und Browser-Vollbild vor Unterricht oder Meeting testen.",
        "Nicht stören einschalten, damit keine Mitteilungen groß erscheinen.",
      ],
      faqs: [
        {
          q: "Mein Projektor hat weder Browser noch WLAN. Geht das?",
          a: "Ja, solange ein per HDMI angeschlossener Laptop einen Browser öffnen kann. Der Laptop empfängt den iPhone-Bildschirm über das lokale WLAN, der Projektor zeigt nur den Laptop-Bildschirm und braucht selbst kein WLAN."
        },
        {
          q: "Was, wenn es im Raum kein nutzbares WLAN gibt?",
          a: "Schalte den persönlichen Hotspot des iPhones ein und verbinde den Laptop damit. So sind beide in einem lokalen Netzwerk, das du kontrollierst — auch die übliche Lösung, wenn Schul- oder Büro-WLAN Geräte isoliert."
        },
        {
          q: "Hinkt das Bild meiner Stimme hinterher?",
          a: "Spiegeln über WLAN hat immer etwas Verzögerung und passt daher besser zu Folien, Fotos und Demos als zu schnellen Spielen. Ein stabiles 5-GHz-Netz und ein Empfänger nahe am Router helfen für ein flüssiges Bild."
        },
      ],
    },
    'mirror-iphone-to-pc-browser': {
      badge: "Spiegeln • Windows-PC",
      shortTitle: "iPhone in den PC-Browser",
      title: "iPhone auf PC spiegeln – ganz ohne Software",
      excerpt: "Spiegle deinen iPhone- oder iPad-Bildschirm per lokalem WLAN in Chrome oder Edge unter Windows – ganz ohne Desktop-Programm.",
      steps: [
        {
          title: "iPhone und Windows-PC mit demselben WLAN verbinden",
          body: "Achte darauf, dass beide Geräte im selben lokalen Router-Netzwerk sind. Meide Gast-WLANs mit aktivierter Client-Isolation."
        },
        {
          title: "Bildschirmübertragung in der App starten",
          body: "Öffne Screen Mirroring: Browser Cast auf deinem iPhone oder iPad und wähle „Bildschirm spiegeln“, um den lokalen Browser-Server zu starten."
        },
        {
          title: "Lokale URL in Chrome oder Edge auf dem PC öffnen",
          body: "Tippe die angezeigte lokale Webadresse in Chrome oder Edge ein (oder scanne den QR-Code, falls du einen Laptop oder ein Tablet nutzt)."
        },
        {
          title: "iOS-Bildschirmübertragung starten",
          body: "Folge der Anleitung in der App, um die iOS-Bildschirmübertragung zu starten. Dein iPhone-Bildschirm erscheint innerhalb weniger Sekunden im PC-Browser."
        },
      ],
      checklist: [
        "Erlaube der App in den iOS-Einstellungen den Zugriff auf das lokale Netzwerk.",
        "Nutze 5-GHz-WLAN oder kabelgebundenes Ethernet am PC für die geringste Latenz.",
        "Verwende aktuelle Versionen von Chrome oder Edge für die beste WebRTC-Kompatibilität.",
      ],
      faqs: [
        {
          q: "Muss ich einen Windows-Treiber oder Empfänger-Software installieren?",
          a: "Nein. Öffne einfach die in der App angezeigte lokale Adresse in Chrome oder Edge unter Windows. Es ist keine Empfänger-App nötig."
        },
        {
          q: "Geht das auch per USB oder nur per WLAN?",
          a: "Die Übertragung läuft kabellos über dein lokales WLAN direkt in deinen Browser."
        },
      ],
    },
    'mirror-iphone-to-mac-browser': {
      badge: "Spiegeln • macOS",
      shortTitle: "iPhone in den Mac-Browser",
      title: "iPhone auf den Mac spiegeln – Safari oder Chrome",
      excerpt: "Spiegle Bildschirm, Fotos oder PDFs deines iPhones per lokalem WLAN in Safari oder Chrome auf dem Mac – ideal für Demos und App-Tests ohne Kabel.",
      steps: [
        {
          title: "iPhone und Mac mit demselben WLAN verbinden",
          body: "Stelle sicher, dass iPhone und Mac mit demselben lokalen WLAN verbunden sind."
        },
        {
          title: "http://airplayx.local auf dem Mac öffnen",
          body: "Rufe in Safari oder Chrome unter macOS http://airplayx.local auf oder gib die in der App angezeigte IP-Adresse ein."
        },
        {
          title: "Spiegeln, Kamera, Fotos oder Dateien wählen",
          body: "Wähle in der iOS-App den gewünschten Modus und starte die Übertragung in deinen Mac-Browser."
        },
        {
          title: "Im Mac-Browser im Vollbild ansehen",
          body: "Wechsle in Safari oder Chrome in den Vollbildmodus – für saubere Präsentationen und App-Demos."
        },
      ],
      checklist: [
        "iPhone und Mac sind im selben lokalen WLAN.",
        "Verwende eine aktuelle Version von Safari, Chrome oder Edge unter macOS.",
      ],
      faqs: [
        {
          q: "Funktioniert das auch auf älteren Macs?",
          a: "Ja! Da ein normaler Webbrowser (Safari, Chrome oder Edge) genutzt wird, klappt es auf jedem Mac – unabhängig davon, ob der Mac AirPlay-Empfang von Haus aus unterstützt."
        },
      ],
    },
    'cast-iphone-to-smart-tv-browser': {
      badge: "Smart-TV • Browser",
      shortTitle: "iPhone auf den TV-Browser",
      title: "iPhone auf den Smart-TV-Browser übertragen",
      excerpt: "Öffne http://airplayx.local oder scanne den QR-Code im Browser deines Smart TVs und zeige Bildschirm, Fotos und Videos vom iPhone – ohne TV-App.",
      steps: [
        {
          title: "App auf dem iPhone starten",
          body: "Verbinde iPhone und Smart TV mit demselben WLAN und öffne Screen Mirroring: Browser Cast."
        },
        {
          title: "Den integrierten Webbrowser des Smart TVs öffnen",
          body: "Starte den Webbrowser auf deinem Smart TV (etwa Samsung, LG, Sony oder Android TV mit kompatiblem Browser)."
        },
        {
          title: "http://airplayx.local oder die angezeigte IP eintippen",
          body: "Gib http://airplayx.local ein (oder die in der App angezeigte numerische Adresse, falls dein TV-Browser .local nicht auflöst)."
        },
        {
          title: "Spiegeln, Fotos oder Videos wählen",
          body: "Wähle in der App aus, was du teilen möchtest, und sieh es dir live im Browser deines TVs an."
        },
      ],
      checklist: [
        "Stelle sicher, dass dein Smart TV einen kompatiblen modernen Browser hat (WebRTC / HTML5-Video).",
        "Falls .local auf deinem TV nicht aufgelöst wird, nutze die numerische IP-Adresse aus der App.",
      ],
      faqs: [
        {
          q: "Brauche ich DLNA oder AirPlay auf meinem TV?",
          a: "Nein! Es funktioniert komplett über den Webbrowser deines TVs – DLNA oder AirPlay wird nicht benötigt."
        },
      ],
    },
    'live-camera-stream-iphone-to-screen': {
      badge: "Live-Kamera • Unterricht & Demos",
      shortTitle: "Live-Kamera in den Browser",
      title: "Live-Kamera des iPhones im Browser zeigen",
      excerpt: "Verwandle dein iPhone in eine kabellose Dokumentenkamera und streame das Live-Bild in einen kompatiblen Browser auf Beamer, Laptop oder TV.",
      steps: [
        {
          title: "Live-Kamera in der App öffnen",
          body: "Wähle den Modus Live-Kamera, um das Kamerabild deines iPhones über das lokale WLAN zu streamen."
        },
        {
          title: "Empfängerseite im Browser öffnen",
          body: "Scanne den QR-Code oder öffne die lokale Adresse in Chrome, Safari oder Edge auf dem Beamer-PC im Klassenraum oder auf dem großen Bildschirm."
        },
        {
          title: "iPhone über dem Motiv positionieren",
          body: "Befestige dein iPhone auf einem Ständer, um echte Produkte, handschriftliche Notizen oder Experimente in Echtzeit zu zeigen."
        },
        {
          title: "Bei Bedarf aus der Ferne aufnehmen",
          body: "Löse den Fernauslöser im Browser aus, um während deiner Session hochauflösende Schnappschüsse zu speichern."
        },
      ],
      checklist: [
        "Erteile die Berechtigungen für Kamera und Mikrofon, wenn du danach gefragt wirst.",
        "Sorge für gutes Licht auf dem Objekt oder Dokument, das du vorführst.",
      ],
      faqs: [
        {
          q: "Kann ich die Rückkamera für schärferen Dokumententext nutzen?",
          a: "Ja, du kannst das hochauflösende Bild der Rückkamera deines iPhones streamen – für gestochen scharfe Dokumenten- und Produktvorführungen."
        },
      ],
    },
    'remote-camera-shutter-group-photos': {
      badge: "Live-Kamera • Fernauslöser",
      shortTitle: "Fernauslöser & Gruppenfotos",
      title: "Live-Kamera mit Fernauslöser: Gruppenfotos",
      excerpt: "Stelle dein iPhone auf ein Stativ, prüfe das Live-Bild im Browser auf iPad, Laptop oder zweitem Handy und löse aus der Ferne aus.",
      steps: [
        {
          title: "iPhone auf Ständer oder Stativ montieren",
          body: "Stelle dein iPhone dort auf, wo das Motiv im Bild sein soll, und wähle Live-Kamera in der App."
        },
        {
          title: "Browser-Vorschau auf einem zweiten Gerät öffnen",
          body: "Scanne den QR-Code mit deinem iPad, einem zweiten Handy oder Laptop-Browser, um genau zu sehen, was die iPhone-Kamera sieht."
        },
        {
          title: "Bildausschnitt und Pose vor dem Auslösen prüfen",
          body: "Richte ein Porträt für deinen Partner ein, bringe ein Gruppenfoto in Position oder stelle dich selbst ins Bild – während du die Live-Vorschau im Browser beobachtest."
        },
        {
          title: "Fernauslöser im Browser drücken",
          body: "Tippe direkt im Browser auf den Fernauslöser-Button, um ein scharfes Foto in voller Auflösung aufzunehmen."
        },
      ],
      checklist: [
        "Erlaube „Fotos hinzufügen“, damit aufgenommene Fotos auf deinem iPhone gespeichert werden.",
        "Lasse beide Geräte im selben lokalen WLAN.",
      ],
      faqs: [
        {
          q: "Braucht das zweite Handy oder iPad die App?",
          a: "Nein! Öffne einfach den QR-Link in Safari oder Chrome auf dem zweiten Handy oder iPad, um die Vorschau zu sehen und auszulösen."
        },
      ],
    },
    'cast-local-videos-photos-iphone-tv': {
      badge: "Medien • Fotos & Videos",
      shortTitle: "Fotos, Live Photos & Videos",
      title: "Fotos und Videos im Browser groß zeigen",
      excerpt: "Zeige Fotos, Live Photos und lokale Videos vom iPhone direkt im Browser von TV, Mac oder PC – Familienmomente auf dem großen Bildschirm.",
      steps: [
        {
          title: "App öffnen und Browser verbinden",
          body: "Scanne den QR-Code oder gib die lokale Adresse im Browser deines TVs, Laptops oder Tablets ein."
        },
        {
          title: "Fotos oder Videos in der App wählen",
          body: "Wähle Fotos, Live Photos oder lokale Videos aus deiner iPhone-Mediathek."
        },
        {
          title: "Gemeinsam auf dem großen Browser-Bildschirm ansehen",
          body: "Deine Medien streamen direkt über das lokale WLAN in den Browser – ganz ohne Upload in eine Cloud."
        },
      ],
      checklist: [
        "Erlaube den Zugriff auf die Fotomediathek, wenn du danach gefragt wirst.",
        "Lasse die App im Vordergrund aktiv, während du große lokale Videos überträgst.",
      ],
      faqs: [
        {
          q: "Werden Live Photos unterstützt?",
          a: "Ja! Du kannst normale Fotos, Live Photos und lokale Videos direkt in den verbundenen Browser teilen."
        },
      ],
    },
    'cast-pdf-files-presentations-to-browser': {
      badge: "Dateien • Meetings & Unterricht",
      shortTitle: "PDFs & Dateien in den Browser",
      title: "PDFs und Präsentationen im Browser zeigen",
      excerpt: "Teile PDFs, Dokumente und Folien kabellos von iPhone oder iPad in den Browser eines Meeting- oder Klassenraums – ohne USB-Stick und Kabel.",
      steps: [
        {
          title: "Browser des Präsentationsrechners verbinden",
          body: "Öffne Chrome, Safari oder Edge auf dem Rechner im Meeting- oder Klassenraum und rufe die lokale Adresse der App auf."
        },
        {
          title: "Dateien in der App wählen",
          body: "Wähle ein PDF, Dokument oder eine Präsentation aus der iOS-Dateien-App."
        },
        {
          title: "Kabellos auf dem großen Bildschirm präsentieren",
          body: "Dein Dokument wird sauber im Browser angezeigt – bereit für Meetings oder Unterricht."
        },
      ],
      checklist: [
        "Stelle sicher, dass Präsentationsrechner und iPhone im selben lokalen WLAN sind.",
        "Nutze das PDF-Format für das gleichmäßigste Layout in allen Browsern.",
      ],
      faqs: [
        {
          q: "Können Teilnehmer denselben Bildschirm auch in ihren eigenen Browsern sehen?",
          a: "Ja, mehrere Browser im selben WLAN können die Adresse gleichzeitig öffnen (bis zu 3 gleichzeitige Browser werden empfohlen)."
        },
      ],
    },
    'multi-browser-casting-up-to-3-screens': {
      badge: "Multi-Screen • Bis zu 3 Browser",
      shortTitle: "Multi-Browser-Casting (≤3)",
      title: "Auf bis zu 3 Browser gleichzeitig übertragen",
      excerpt: "Bildschirm oder Kamera des iPhones gleichzeitig auf TV, Laptop und iPad zeigen? Öffne einfach dieselbe lokale Adresse in mehreren Browsern.",
      steps: [
        {
          title: "Session auf dem iPhone starten",
          body: "Starte Bildschirm spiegeln, Live-Kamera, Fotos oder Dateien in der App."
        },
        {
          title: "Dieselbe Adresse in weiteren Browsern öffnen",
          body: "Rufe dieselbe lokale URL auf einem zweiten oder dritten Gerät im selben WLAN auf oder scanne den QR-Code."
        },
        {
          title: "Gleichzeitige Browser auf 3 oder weniger begrenzen",
          body: "Auch wenn sich mehrere Browser gleichzeitig verbinden können: Bei 3 oder weniger bleiben Bildrate flüssig und Latenz niedrig."
        },
      ],
      checklist: [
        "Nutze 5-GHz-WLAN, wenn du gleichzeitig an 2–3 Browser streamst.",
        "Begrenze gleichzeitige Browser für flüssige Wiedergabe auf 3 oder weniger.",
      ],
      faqs: [
        {
          q: "Warum werden maximal 3 gleichzeitige Browser empfohlen?",
          a: "Jeder verbundene Browser empfängt einen Stream von deinem iPhone über WLAN. Bei 3 oder weniger bleibt die Leistung flüssig, ohne Handy oder Router zu überlasten."
        },
      ],
    },
    '30-languages-auto-system-localization': {
      badge: "Lokalisierung • 30 Sprachen",
      shortTitle: "30 Sprachen & Auto-Erkennung",
      title: "30 Sprachen, automatisch nach Systemsprache",
      excerpt: "Screen Mirroring: Browser Cast bringt 30 Sprachen mit und richtet sich automatisch nach der Systemsprache deines iOS-Geräts.",
      steps: [
        {
          title: "Automatische Erkennung der Systemsprache",
          body: "Nach der Installation passt sich die App automatisch an die Systemsprache deines iPhones oder iPads an – aus 30 unterstützten Sprachen."
        },
        {
          title: "Sprache jederzeit in der App wechseln",
          body: "Öffne die Spracheinstellungen in der App, wenn du eine andere Sprache als die Standardsprache deines Geräts bevorzugst."
        },
        {
          title: "Integrierte Funktionsanleitungen nutzen",
          body: "Das Onboarding beim ersten Start und die Anleitungen in der App führen dich in deiner Sprache durch Bildschirm spiegeln, Live-Kamera, Fotos und Dateien."
        },
      ],
      checklist: [
        "Aktualisiere auf v1.5 oder neuer für volle 30 Sprachen und die System-Erkennung.",
        "Sieh dir die Funktionsanleitungen in der App an, wenn du zum ersten Mal überträgst.",
      ],
      faqs: [
        {
          q: "Kann ich die App-Sprache ändern, ohne die Systemsprache meines iPhones zu ändern?",
          a: "Ja, du kannst jede der 30 unterstützten Sprachen direkt in den App-Einstellungen wählen oder die App einfach der Systemsprache folgen lassen."
        },
      ],
    },
    'fix-iphone-screen-mirroring-lag': {
      badge: "Fehlerbehebung • Performance",
      shortTitle: "Spiegelungs-Lag beheben",
      title: "Spiegeln ohne Ruckeln: Verzögerung verringern",
      excerpt: "Praktische WLAN- und iOS-Einstellungen für flüssiges, kabelloses Spiegeln in den Browser mit minimaler Verzögerung.",
      steps: [
        {
          title: "Beide Geräte auf 5-GHz-WLAN umstellen",
          body: "2,4-GHz-WLAN hat begrenzte Bandbreite und viele Störungen. Wenn iPhone und Empfänger mit 5 GHz verbunden sind, sinkt die Latenz deutlich."
        },
        {
          title: "Stromsparmodus auf dem iPhone ausschalten",
          body: "Der iOS-Stromsparmodus drosselt die Hardware-Videokodierung und das Netzwerk im Hintergrund. Schalte ihn während des Spiegelns aus."
        },
        {
          title: "Gleichzeitige Browser auf 3 oder weniger begrenzen",
          body: "Wenn dein Router weit entfernt ist, helfen geschlossene überflüssige Browser-Tabs und höchstens 3 Empfänger für eine stabile Bildrate."
        },
      ],
      checklist: [
        "Halte die App aktiv und beachte die Tipps zum Übertragen im Vordergrund für stabile Sessions.",
        "Verwende aktuelle Versionen von Chrome, Safari oder Edge.",
      ],
      faqs: [
        {
          q: "Warum pausiert das Spiegeln, wenn ich mein iPhone sperre?",
          a: "iOS pausiert die ReplayKit-Bildschirmaufnahme, sobald das Gerät gesperrt wird. Halte den Bildschirm während aktiver Spiegel-Sessions wach."
        },
      ],
    },
    'same-wifi-bonjour-airplayx-local': {
      badge: "Netzwerk • Lokales WLAN",
      shortTitle: "So funktioniert airplayx.local",
      title: "So funktioniert airplayx.local im Heimnetz",
      excerpt: "Verstehe, wie Bonjour mDNS, lokale IP-Adressen und die iOS-Freigabe für das lokale Netzwerk deinen Browser ganz ohne externe Server verbinden.",
      steps: [
        {
          title: "Integrierter HTTP- und WebSocket-Server startet auf dem iPhone",
          body: "Die App bindet sich an Port 80 (oder 8080, falls belegt) auf der WLAN-Schnittstelle deines iPhones."
        },
        {
          title: "Bonjour kündigt airplayx.local an",
          body: "mDNS sendet den leicht zu merkenden Hostnamen http://airplayx.local zusammen mit QR-Code und numerischer IP."
        },
        {
          title: "Dein Browser verbindet sich direkt über das LAN",
          body: "Alle HTML5-, WebSocket-Signaling- und WebRTC-Medienpakete bleiben innerhalb des lokalen Subnetzes deines Routers."
        },
      ],
      checklist: [
        "Stelle sicher, dass die Freigabe für das lokale Netzwerk in den iOS-Einstellungen aktiviert ist.",
        "Falls das Firmen- oder Hotel-WLAN mDNS blockiert, nutze die numerische IP-Adresse aus der App.",
      ],
      faqs: [
        {
          q: "Funktioniert airplayx.local auch ohne Internet?",
          a: "Ja! Solange dein WLAN-Router eingeschaltet ist und beide Geräte verbunden sind, funktioniert das Browser-Casting auch ohne Internetzugang."
        },
      ],
    },
    'private-local-wifi-screen-mirroring': {
      badge: "Datenschutz • Browser Cast",
      shortTitle: "Browser Cast & lokale Privatsphäre",
      title: "Browser-Cast: 100 % lokal, ganz ohne Cloud",
      excerpt: "Keine Empfänger-Apps mehr auf jedem Rechner oder TV installieren – und jedes Bild bleibt strikt in deinem lokalen WLAN.",
      steps: [
        {
          title: "Läuft in Browsern auf Windows, Mac, iPad, Handy & Smart TV",
          body: "Statt für jede Plattform eigene Empfänger-Apps zu suchen, öffnest du einfach Chrome, Safari, Edge oder einen kompatiblen TV-Browser."
        },
        {
          title: "Kein Konto, keine Registrierungshürde",
          body: "Öffne die App und starte sofort mit dem Übertragen – ohne Konto und ohne Verknüpfung sozialer Profile."
        },
        {
          title: "Sicher für vertrauliche Folien und persönliche Fotos",
          body: "Deine Präsentationen, Familienfotos, Live Photos und privaten Videos berühren niemals Medienserver von Dritten."
        },
      ],
      checklist: [
        "Funktioniert auch in isolierten Studio- oder Büro-WLANs ohne Internet.",
        "Unterstützt 30 Sprachen mit automatischer Erkennung der Systemsprache.",
      ],
      faqs: [
        {
          q: "Warum fragt die App nach der Freigabe für das lokale Netzwerk?",
          a: "iOS verlangt die Freigabe für das lokale Netzwerk, damit die App die lokale Webseite bereitstellen und direkt an Browser in deinem WLAN streamen kann."
        },
      ],
    },
    'mirror-iphone-to-hotel-tv-browser': {
      badge: "Spiegeln • Hotel-TV",
      shortTitle: "iPhone auf Hotel-TV",
      title: "iPhone auf Hotel-TV spiegeln, ohne Apple TV",
      excerpt: "Öffne den Browser des Hotelfernsehers und verbinde ihn per Zimmer-WLAN oder iPhone-Hotspot mit Screen Mirroring: Browser Cast. Kein Apple TV, keine Kabel.",
      steps: [
        {
          title: "Prüfen, ob der Hotelfernseher einen nutzbaren Webbrowser hat",
          body: "Die meisten modernen Hotelfernseher (Samsung, LG, Sony, Android TV) haben einen integrierten Webbrowser. Öffne ihn und prüfe, ob du eine Webadresse eingeben kannst. Ist der Fernseher auf ein Hotelportal ohne Browser beschränkt, nutze stattdessen den Browser deines Laptops."
        },
        {
          title: "iPhone und Fernseher mit demselben Netzwerk verbinden",
          body: "Verbinde zuerst beide Geräte mit dem Hotel-WLAN. Hotelnetzwerke isolieren Geräte oft voneinander – falls der Fernseher dein Telefon nicht erreichen kann, nutze die numerische IP-Adresse aus der App statt http://airplayx.local."
        },
        {
          title: "Wenn das Hotel-WLAN die Kommunikation zwischen Geräten blockiert, den persönlichen Hotspot des iPhones nutzen",
          body: "Schalte den persönlichen Hotspot auf deinem iPhone ein und verbinde den Fernseher damit. Telefon und Fernseher teilen sich nun ein lokales Netzwerk: Öffne im Browser des Fernsehers die in der App angezeigte Adresse. Der gespiegelte Bildschirminhalt läuft direkt zwischen beiden Geräten über dieses lokale Netzwerk."
        },
        {
          title: "Adresse im TV-Browser öffnen und Bildschirmspiegelung starten",
          body: "Scanne den QR-Code oder tippe die lokale Adresse in den Browser des Fernsehers ein, wähle in Screen Mirroring: Browser Cast die Bildschirmspiegelung und starte die iOS-Bildschirmübertragung. Dein iPhone-Bildschirm erscheint innerhalb von Sekunden auf dem Hotelfernseher."
        },
        {
          title: "Fotos, Videos und Apps auf dem großen Bildschirm ansehen",
          body: "Zeige Reisefotos, heruntergeladene Videos, Karten oder eine Präsentation vom Telefon aus. Beachte, dass manche Video-Apps die Bildschirmaufnahme blockieren – geschützte Wiedergabe kann dann schwarz bleiben. Eigene Fotos und Videos laufen problemlos."
        },
      ],
      checklist: [
        "In den iOS-Einstellungen den Zugriff auf das lokale Netzwerk für die App erlauben.",
        "Wenn der TV-Browser airplayx.local nicht auflösen kann, die numerische IP-Adresse aus der App verwenden.",
        "Den iPhone-Bildschirm wach halten – iOS pausiert die Bildschirmaufnahme, wenn das Gerät gesperrt wird.",
      ],
      faqs: [
        {
          q: "Brauche ich einen Apple TV oder Chromecast im Hotelzimmer?",
          a: "Nein. Der integrierte Browser des Hotelfernsehers ist der Empfänger – einfach die in der App angezeigte lokale Adresse öffnen. Keine zusätzliche Hardware und keine TV-App nötig."
        },
        {
          q: "Funktioniert das Hotel-WLAN, oder brauche ich meinen persönlichen Hotspot?",
          a: "Probiere zuerst das Hotel-WLAN. Wenn der Fernseher dein iPhone nicht sieht – üblich, wenn das Netzwerk Geräte isoliert –, wechsle den Fernseher auf den persönlichen Hotspot deines iPhones und nutze die numerische IP-Adresse aus der App."
        },
        {
          q: "Verbraucht Spiegeln über den Hotspot meine mobilen Daten?",
          a: "Der gespiegelte Bildschirm läuft direkt zwischen deinem iPhone und dem Fernseher über das lokale Hotspot-Netzwerk, die Übertragung selbst verbraucht also keine mobilen Daten. Was der Fernseher selbst aus dem Internet lädt, während er in deinem Hotspot hängt, verbraucht dagegen Daten – schließe also währenddessen die Video-Apps des Fernsehers."
        },
      ],
    },
    'mirror-iphone-to-chromebook-browser': {
      badge: "Spiegeln • Chromebook",
      shortTitle: "iPhone auf Chromebook",
      title: "iPhone aufs Chromebook spiegeln ohne Empfänger",
      excerpt: "Ja – iPhone ohne Apple TV und ohne Empfänger-App aufs Chromebook spiegeln: Chrome öffnen, lokale Adresse aus Screen Mirroring: Browser Cast aufrufen, fertig.",
      steps: [
        {
          title: "iPhone und Chromebook mit demselben WLAN verbinden",
          body: "Verbinde beide Geräte mit demselben lokalen Netzwerk. Im Schul- oder Firmen-WLAN sind Geräte manchmal voneinander isoliert – erreicht das Chromebook dein Handy nicht, nimm ein Netzwerk, das du kontrollierst, etwa den persönlichen Hotspot des iPhones mit dem Chromebook darin.",
        },
        {
          title: "Bildschirmspiegelung in der App starten",
          body: "Öffne Screen Mirroring: Browser Cast auf deinem iPhone oder iPad und wähle Bildschirmspiegelung. Die App zeigt eine lokale Webadresse und einen QR-Code für den Empfänger.",
        },
        {
          title: "Die lokale Adresse in Chrome auf dem Chromebook öffnen",
          body: "Gib die angezeigte Adresse in Chrome auf dem Chromebook ein. Lässt sich http://airplayx.local nicht auflösen, nimm die in der App angezeigte numerische IP-Adresse. Auf dem Chromebook muss nichts installiert werden.",
        },
        {
          title: "iOS-Bildschirmübertragung starten und präsentieren",
          body: "Starte die iOS-Bildschirmübertragung über den Hinweis in der App. Der iPhone-Bildschirm erscheint innerhalb von Sekunden im Chrome-Tab – praktisch, um eine reine Handy-App, Fotos oder eine Live-Demo auf einem Chromebook im Klassenzimmer oder dem daran angeschlossenen Projektor zu zeigen.",
        },
      ],
      checklist: [
        "Erlaube der App in den iOS-Einstellungen den Zugriff auf das lokale Netzwerk.",
        "Halte das Chromebook bei langen Präsentationen am Strom und den Bildschirm wach.",
        "Nutze die numerische IP-Adresse, wenn das Schulnetz .local-Namen blockiert.",
      ],
      faqs: [
        {
          q: "Kann ein Chromebook AirPlay von einem iPhone empfangen?",
          a: "Chromebooks haben keinen eingebauten AirPlay-Empfänger und tauchen deshalb im Spiegelungsmenü des iPhones nicht auf. Der Browser-Weg umgeht das: Chrome auf dem Chromebook öffnet die lokale Adresse von Screen Mirroring: Browser Cast und dient als Empfänger – ohne Erweiterung oder Empfänger-App.",
        },
        {
          q: "Geht das auch auf einem von der Schule verwalteten Chromebook?",
          a: "Es braucht nur Chrome und ein gemeinsames lokales Netzwerk, es ist also nichts zu installieren – hilfreich, wenn du keine Apps hinzufügen darfst. Isoliert das Schul-WLAN die Geräte voneinander, lädt die Seite nicht; dann bringt der persönliche Hotspot des iPhones beide in ein gemeinsames lokales Netzwerk.",
        },
        {
          q: "Können Schülerinnen und Schüler gleichzeitig auf eigenen Chromebooks zusehen?",
          a: "Bis zu 3 Browser können dieselbe Sitzung gleichzeitig sehen – das passt für eine kleine Gruppe um wenige Chromebooks. Für die ganze Klasse spiegelst du auf ein Chromebook, das am Projektor oder Display des Klassenzimmers hängt.",
        },
      ],
    },
  },
  fr: {
    'mirror-iphone-to-projector': {
      badge: "Recopie • Projecteur",
      shortTitle: "iPhone sur projecteur",
      title: "Recopier un iPhone sur un projecteur sans Apple TV",
      excerpt: "Recopiez votre iPhone sur le projecteur de la classe ou de la réunion sans Apple TV : ouvrez l'adresse locale de Screen Mirroring: Browser Cast.",
      steps: [
        {
          title: "Donner un navigateur au projecteur",
          body: "La plupart des projecteurs n'ont pas de navigateur : branchez un ordinateur portable en HDMI et utilisez Chrome, Edge ou Safari comme récepteur. Un projecteur intelligent avec navigateur peut ouvrir l'adresse directement."
        },
        {
          title: "Mettre l'iPhone et le récepteur sur le même Wi-Fi",
          body: "Connectez l'iPhone et l'ordinateur (ou le projecteur intelligent) au même réseau local. Si le Wi-Fi de la classe ou du bureau isole les appareils, connectez l'ordinateur au partage de connexion de l'iPhone."
        },
        {
          title: "Lancer la recopie dans l'app",
          body: "Ouvrez Screen Mirroring: Browser Cast sur votre iPhone ou iPad et choisissez Recopie d'écran. L'app affiche une adresse web locale et un code QR."
        },
        {
          title: "Ouvrir l'adresse, diffuser, plein écran",
          body: "Saisissez l'adresse dans le navigateur de l'ordinateur. Si http://airplayx.local ne se résout pas, utilisez l'adresse IP numérique de l'app. Lancez ensuite la diffusion d'écran iOS et mettez le navigateur en plein écran."
        },
      ],
      checklist: [
        "Autoriser le réseau local pour l'app dans les Réglages iOS.",
        "Tester l'entrée HDMI et le plein écran avant le cours ou la réunion.",
        "Activer Ne pas déranger pour éviter les notifications en grand.",
      ],
      faqs: [
        {
          q: "Mon projecteur n'a ni navigateur ni Wi-Fi. Ça marche ?",
          a: "Oui, si un ordinateur branché en HDMI peut ouvrir un navigateur. L'ordinateur reçoit l'écran de l'iPhone via le Wi-Fi local et le projecteur affiche simplement l'écran de l'ordinateur, sans fonction sans fil."
        },
        {
          q: "Et s'il n'y a pas de Wi-Fi utilisable dans la salle ?",
          a: "Activez le partage de connexion de l'iPhone et connectez-y l'ordinateur. Les deux appareils sont alors sur un réseau local que vous contrôlez, ce qui règle aussi l'isolation des appareils sur le Wi-Fi d'école ou de bureau."
        },
        {
          q: "L'image sera-t-elle en retard sur ma voix ?",
          a: "La recopie en Wi-Fi ajoute toujours un peu de délai : elle convient mieux aux diapositives, photos et démonstrations qu'aux jeux rapides. Un réseau 5 GHz stable et un récepteur proche du routeur aident à garder une image fluide."
        },
      ],
    },
    'mirror-iphone-to-pc-browser': {
      badge: "Recopie d’écran • PC Windows",
      shortTitle: "iPhone vers le navigateur PC",
      title: "Dupliquer un iPhone sur PC, sans rien installer",
      excerpt: "Dupliquez l’écran de votre iPhone ou iPad dans Chrome ou Edge sous Windows via le Wi-Fi local, sans aucun logiciel à installer sur le PC.",
      steps: [
        {
          title: "Connectez l’iPhone et le PC Windows au même Wi-Fi",
          body: "Vérifiez que les deux appareils sont sur le même réseau local du routeur. Évitez les réseaux Wi-Fi invités avec isolation des clients activée."
        },
        {
          title: "Lancez la recopie d’écran dans l’app",
          body: "Ouvrez Screen Mirroring: Browser Cast sur votre iPhone ou iPad et choisissez Recopie d’écran pour démarrer le serveur local du navigateur."
        },
        {
          title: "Ouvrez l’adresse locale dans Chrome ou Edge sur le PC",
          body: "Saisissez l’adresse web locale affichée dans Chrome ou Edge (ou scannez le QR code si vous utilisez un portable ou une tablette)."
        },
        {
          title: "Démarrez la diffusion d’écran iOS",
          body: "Suivez les instructions dans l’app pour lancer la diffusion d’écran iOS. L’écran de votre iPhone apparaît dans le navigateur du PC en quelques secondes."
        },
      ],
      checklist: [
        "Autorisez l’accès au réseau local pour l’app dans les Réglages iOS.",
        "Utilisez le Wi-Fi 5 GHz ou un câble Ethernet sur le PC pour la latence la plus faible.",
        "Utilisez des versions récentes de Chrome ou Edge pour la meilleure compatibilité WebRTC.",
      ],
      faqs: [
        {
          q: "Faut-il installer un pilote ou un logiciel récepteur sous Windows ?",
          a: "Non. Ouvrez simplement l’adresse locale affichée par l’app dans Chrome ou Edge sous Windows. Aucune app réceptrice n’est requise."
        },
        {
          q: "Cela fonctionne en USB ou seulement en Wi-Fi ?",
          a: "La diffusion se fait sans fil via votre réseau Wi-Fi local, directement vers votre navigateur."
        },
      ],
    },
    'mirror-iphone-to-mac-browser': {
      badge: "Recopie d’écran • macOS",
      shortTitle: "iPhone vers le navigateur Mac",
      title: "Dupliquer un iPhone sur Mac via Safari ou Chrome",
      excerpt: "Dupliquez écran, photos ou PDF de votre iPhone dans Safari ou Chrome sur Mac via le Wi-Fi local : idéal pour les démos et tests, sans câble.",
      steps: [
        {
          title: "Connectez l’iPhone et le Mac au même Wi-Fi",
          body: "Assurez-vous que votre iPhone et votre Mac sont connectés au même réseau Wi-Fi local."
        },
        {
          title: "Ouvrez http://airplayx.local sur votre Mac",
          body: "Dans Safari ou Chrome sous macOS, rendez-vous sur http://airplayx.local ou saisissez l’adresse IP affichée dans l’app."
        },
        {
          title: "Choisissez Recopie d’écran, Caméra, Photos ou Fichiers",
          body: "Sélectionnez le mode souhaité dans l’app iOS et lancez la diffusion vers le navigateur de votre Mac."
        },
        {
          title: "Regardez en plein écran dans le navigateur du Mac",
          body: "Passez Safari ou Chrome en mode plein écran pour des présentations et des démos d’apps impeccables."
        },
      ],
      checklist: [
        "L’iPhone et le Mac sont sur le même Wi-Fi local.",
        "Utilisez une version récente de Safari, Chrome ou Edge sous macOS.",
      ],
      faqs: [
        {
          q: "Cela fonctionne aussi sur les Mac plus anciens ?",
          a: "Oui ! Comme tout passe par un navigateur web standard (Safari, Chrome ou Edge), cela fonctionne sur n’importe quel Mac, qu’il prenne ou non en charge le récepteur AirPlay intégré."
        },
      ],
    },
    'cast-iphone-to-smart-tv-browser': {
      badge: "Smart TV • Navigateur",
      shortTitle: "iPhone vers la Smart TV",
      title: "Afficher l’iPhone dans le navigateur de la TV",
      excerpt: "Ouvrez http://airplayx.local ou scannez le QR code dans le navigateur de votre Smart TV pour y afficher écran, photos et vidéos de l’iPhone, sans app TV.",
      steps: [
        {
          title: "Lancez l’app sur votre iPhone",
          body: "Connectez votre iPhone et votre Smart TV au même Wi-Fi et ouvrez Screen Mirroring: Browser Cast."
        },
        {
          title: "Ouvrez le navigateur web intégré de votre Smart TV",
          body: "Lancez le navigateur web de votre Smart TV (par exemple Samsung, LG, Sony ou une Android TV dotée d’un navigateur compatible)."
        },
        {
          title: "Saisissez http://airplayx.local ou l’IP affichée",
          body: "Saisissez http://airplayx.local (ou l’adresse numérique affichée dans l’app si le navigateur de votre TV ne résout pas .local)."
        },
        {
          title: "Choisissez Recopie d’écran, Photos ou Vidéos",
          body: "Choisissez ce que vous voulez partager dans l’app et regardez-le en direct dans le navigateur de votre TV."
        },
      ],
      checklist: [
        "Assurez-vous que votre Smart TV dispose d’un navigateur moderne compatible (prise en charge WebRTC / vidéo HTML5).",
        "Si .local ne se résout pas sur votre TV, utilisez l’adresse IP numérique affichée dans l’app.",
      ],
      faqs: [
        {
          q: "Ma TV doit-elle être compatible DLNA ou AirPlay ?",
          a: "Non ! Tout fonctionne via le navigateur web de votre TV, vous n’avez donc pas besoin de DLNA ni d’AirPlay."
        },
      ],
    },
    'live-camera-stream-iphone-to-screen': {
      badge: "Caméra en direct • Cours et démos",
      shortTitle: "Caméra en direct vers le navigateur",
      title: "Caméra de l’iPhone en direct dans le navigateur",
      excerpt: "Transformez votre iPhone en caméra de documents sans fil et diffusez l’image en direct dans un navigateur compatible sur projecteur, portable ou TV.",
      steps: [
        {
          title: "Ouvrez Caméra en direct dans l’app",
          body: "Choisissez le mode Caméra en direct pour diffuser l’image de la caméra de votre iPhone via le Wi-Fi local."
        },
        {
          title: "Ouvrez la page de réception dans un navigateur",
          body: "Scannez le QR code ou ouvrez l’adresse locale dans Chrome, Safari ou Edge sur l’ordinateur du projecteur de la classe ou sur le grand écran."
        },
        {
          title: "Placez l’iPhone au-dessus du sujet",
          body: "Fixez votre iPhone sur un support pour montrer des produits réels, des notes manuscrites ou des expériences en temps réel."
        },
        {
          title: "Capturez à distance si besoin",
          body: "Déclenchez l’obturateur à distance depuis le navigateur pour enregistrer des instantanés haute résolution pendant votre session."
        },
      ],
      checklist: [
        "Accordez les autorisations Caméra et Microphone lorsqu’elles sont demandées.",
        "Assurez un bon éclairage de l’objet ou du document que vous présentez.",
      ],
      faqs: [
        {
          q: "Puis-je utiliser la caméra arrière pour un texte plus net ?",
          a: "Oui, vous pouvez diffuser l’image haute résolution de la caméra arrière de votre iPhone pour des documents et des produits d’une netteté parfaite."
        },
      ],
    },
    'remote-camera-shutter-group-photos': {
      badge: "Caméra en direct • Déclencheur à distance",
      shortTitle: "Déclencheur à distance et groupes",
      title: "Caméra en direct et déclencheur à distance",
      excerpt: "Fixez l’iPhone sur un trépied, cadrez en direct depuis le navigateur d’un iPad, d’un portable ou d’un autre téléphone, puis déclenchez à distance.",
      steps: [
        {
          title: "Fixez l’iPhone sur un support ou un trépied",
          body: "Placez votre iPhone là où vous voulez cadrer la prise et sélectionnez Caméra en direct dans l’app."
        },
        {
          title: "Ouvrez l’aperçu dans le navigateur d’un autre appareil",
          body: "Scannez le QR code avec votre iPad, un autre téléphone ou le navigateur de votre portable pour voir exactement ce que voit la caméra de l’iPhone."
        },
        {
          title: "Vérifiez cadrage et poses avant de déclencher",
          body: "Cadrez un portrait pour votre partenaire, alignez une photo de groupe ou entrez vous-même dans le champ en regardant l’aperçu en direct du navigateur."
        },
        {
          title: "Appuyez sur le déclencheur à distance dans le navigateur",
          body: "Touchez le bouton du déclencheur à distance directement dans le navigateur pour capturer une photo nette en pleine résolution."
        },
      ],
      checklist: [
        "Autorisez l’ajout à la photothèque pour que les photos capturées s’enregistrent sur votre iPhone.",
        "Laissez les deux appareils sur le même Wi-Fi local.",
      ],
      faqs: [
        {
          q: "Le deuxième téléphone ou l’iPad doit-il avoir l’app installée ?",
          a: "Non ! Ouvrez simplement le lien du QR code dans Safari ou Chrome sur le deuxième téléphone ou l’iPad pour prévisualiser et déclencher."
        },
      ],
    },
    'cast-local-videos-photos-iphone-tv': {
      badge: "Médias • Photos et vidéos",
      shortTitle: "Photos, Live Photos et vidéos",
      title: "Photos et vidéos iPhone dans le navigateur",
      excerpt: "Partagez photos, Live Photos et vidéos locales de votre iPhone directement dans le navigateur d’une TV, d’un Mac ou d’un PC, pour en profiter en grand.",
      steps: [
        {
          title: "Ouvrez l’app et connectez votre navigateur",
          body: "Scannez le QR code ou saisissez l’adresse locale dans le navigateur de votre TV, portable ou tablette."
        },
        {
          title: "Choisissez Photos ou Vidéos dans l’app",
          body: "Sélectionnez des photos, des Live Photos ou des vidéos locales dans la photothèque de votre iPhone."
        },
        {
          title: "Regardez ensemble sur le grand écran du navigateur",
          body: "Vos médias sont diffusés directement via le Wi-Fi local vers le navigateur, sans rien envoyer dans le cloud."
        },
      ],
      checklist: [
        "Accordez l’accès à la photothèque lorsqu’il est demandé.",
        "Laissez l’app active au premier plan pendant l’envoi de grosses vidéos locales.",
      ],
      faqs: [
        {
          q: "Les Live Photos sont-elles prises en charge ?",
          a: "Oui ! Vous pouvez partager photos classiques, Live Photos et vidéos locales directement dans le navigateur connecté."
        },
      ],
    },
    'cast-pdf-files-presentations-to-browser': {
      badge: "Fichiers • Réunions et cours",
      shortTitle: "PDF et fichiers vers le navigateur",
      title: "PDF et présentations dans le navigateur",
      excerpt: "Partagez PDF, documents et présentations depuis votre iPhone ou iPad dans le navigateur d’une salle de réunion ou de classe, sans clé USB ni câble.",
      steps: [
        {
          title: "Connectez le navigateur de l’ordinateur de présentation",
          body: "Ouvrez Chrome, Safari ou Edge sur l’ordinateur de la salle de réunion ou de la classe et rendez-vous à l’adresse locale de l’app."
        },
        {
          title: "Choisissez Fichiers dans l’app",
          body: "Choisissez un PDF, un document ou une présentation depuis l’app Fichiers d’iOS."
        },
        {
          title: "Présentez sans fil sur le grand écran",
          body: "Votre document s’affiche proprement dans le navigateur, prêt pour les réunions ou les cours."
        },
      ],
      checklist: [
        "Assurez-vous que l’ordinateur de présentation et l’iPhone sont sur le même Wi-Fi local.",
        "Utilisez le format PDF pour une mise en page homogène dans tous les navigateurs.",
      ],
      faqs: [
        {
          q: "Les participants peuvent-ils voir le même écran dans leur propre navigateur ?",
          a: "Oui, plusieurs navigateurs sur le même Wi-Fi peuvent ouvrir l’adresse simultanément (jusqu’à 3 navigateurs simultanés recommandés)."
        },
      ],
    },
    'multi-browser-casting-up-to-3-screens': {
      badge: "Multi-écrans • Jusqu’à 3 navigateurs",
      shortTitle: "Plusieurs navigateurs (≤3)",
      title: "Diffuser vers 3 navigateurs en même temps",
      excerpt: "Partagez l’écran ou la caméra de l’iPhone sur une TV, un portable et un iPad en même temps : ouvrez la même adresse locale dans chaque navigateur.",
      steps: [
        {
          title: "Démarrez votre session sur l’iPhone",
          body: "Lancez Recopie d’écran, Caméra en direct, Photos ou Fichiers dans l’app."
        },
        {
          title: "Ouvrez la même adresse dans d’autres navigateurs",
          body: "Rendez-vous sur la même URL locale ou scannez le QR code sur un deuxième ou troisième appareil connecté au même Wi-Fi."
        },
        {
          title: "Limitez les navigateurs simultanés à 3 maximum",
          body: "Même si plusieurs navigateurs peuvent se connecter en même temps, rester à 3 ou moins garde une fréquence d’images fluide et une faible latence."
        },
      ],
      checklist: [
        "Utilisez le Wi-Fi 5 GHz lorsque vous diffusez vers 2 ou 3 navigateurs en même temps.",
        "Limitez les navigateurs simultanés à 3 ou moins pour une lecture fluide.",
      ],
      faqs: [
        {
          q: "Pourquoi recommander 3 navigateurs simultanés maximum ?",
          a: "Chaque navigateur connecté reçoit un flux de votre iPhone via Wi-Fi. Rester à 3 ou moins garantit une performance fluide sans surcharger votre téléphone ni votre routeur."
        },
      ],
    },
    '30-languages-auto-system-localization': {
      badge: "Langues • 30 langues",
      shortTitle: "30 langues et détection auto",
      title: "30 langues et détection automatique du système",
      excerpt: "Screen Mirroring: Browser Cast intègre 30 langues et suit automatiquement la langue système de votre iOS.",
      steps: [
        {
          title: "Détection automatique de la langue du système",
          body: "Lorsque vous installez l’app, elle adopte automatiquement la langue système de votre iPhone ou iPad parmi les 30 langues prises en charge."
        },
        {
          title: "Changez de langue à tout moment dans l’app",
          body: "Ouvrez les réglages de langue dans l’app si vous préférez une autre langue que celle par défaut de votre appareil."
        },
        {
          title: "Utilisez les guides intégrés",
          body: "L’accueil de première utilisation et les guides intégrés vous expliquent Recopie d’écran, Caméra en direct, Photos et Fichiers dans votre langue."
        },
      ],
      checklist: [
        "Passez à la v1.5 ou ultérieure pour les 30 langues complètes et la détection selon le système.",
        "Consultez les guides intégrés si vous diffusez pour la première fois.",
      ],
      faqs: [
        {
          q: "Puis-je changer la langue de l’app sans changer celle du système de l’iPhone ?",
          a: "Oui, vous pouvez choisir n’importe laquelle des 30 langues prises en charge directement dans les réglages de l’app, ou la laisser suivre la langue de votre système."
        },
      ],
    },
    'fix-iphone-screen-mirroring-lag': {
      badge: "Dépannage • Performances",
      shortTitle: "Corriger la latence",
      title: "Réduire la latence de la recopie d’écran",
      excerpt: "Réglages Wi-Fi et iOS concrets pour une recopie d’écran fluide dans le navigateur, avec une latence minimale.",
      steps: [
        {
          title: "Passez les deux appareils en Wi-Fi 5 GHz",
          body: "Le Wi-Fi 2,4 GHz a une bande passante limitée et beaucoup d’interférences. Connecter l’iPhone et le récepteur en 5 GHz réduit nettement la latence."
        },
        {
          title: "Désactivez le mode économie d’énergie sur l’iPhone",
          body: "Le mode économie d’énergie d’iOS limite l’encodage vidéo matériel et le réseau en arrière-plan. Désactivez-le pendant la recopie."
        },
        {
          title: "Limitez les navigateurs simultanés à 3 maximum",
          body: "Si votre routeur est loin, fermer les onglets superflus et garder 3 récepteurs ou moins stabilise la fréquence d’images."
        },
      ],
      checklist: [
        "Laissez l’app active et suivez les conseils de diffusion au premier plan pour des sessions stables.",
        "Utilisez des versions récentes de Chrome, Safari ou Edge.",
      ],
      faqs: [
        {
          q: "Pourquoi la recopie se met-elle en pause quand je verrouille mon iPhone ?",
          a: "iOS met en pause la capture d’écran ReplayKit lorsque l’appareil se verrouille. Gardez votre écran allumé pendant les sessions de recopie actives."
        },
      ],
    },
    'same-wifi-bonjour-airplayx-local': {
      badge: "Réseau • Wi-Fi local",
      shortTitle: "Comment marche airplayx.local",
      title: "airplayx.local et découverte locale expliqués",
      excerpt: "Comprenez comment Bonjour mDNS, les adresses IP locales et l’autorisation Réseau local connectent votre navigateur sans serveur externe.",
      steps: [
        {
          title: "Le serveur HTTP + WebSocket intégré démarre sur l’iPhone",
          body: "L’app se lie au port 80 (ou 8080 s’il est occupé) sur l’interface Wi-Fi de votre iPhone."
        },
        {
          title: "Bonjour annonce airplayx.local",
          body: "mDNS diffuse le nom d’hôte facile à retenir http://airplayx.local, accompagné du QR code et de l’IP numérique."
        },
        {
          title: "Votre navigateur se connecte directement en réseau local",
          body: "Tous les paquets HTML5, de signalisation WebSocket et multimédias WebRTC restent dans le sous-réseau local de votre routeur."
        },
      ],
      checklist: [
        "Assurez-vous que l’autorisation Réseau local est activée dans les Réglages iOS.",
        "Si le Wi-Fi de votre entreprise ou de votre hôtel bloque mDNS, utilisez l’adresse IP numérique affichée dans l’app.",
      ],
      faqs: [
        {
          q: "airplayx.local fonctionne-t-il sans accès à Internet ?",
          a: "Oui ! Tant que votre routeur Wi-Fi est allumé et que les deux appareils y sont connectés, la diffusion vers le navigateur fonctionne même sans Internet."
        },
      ],
    },
    'private-local-wifi-screen-mirroring': {
      badge: "Confidentialité • Browser Cast",
      shortTitle: "Confidentialité locale Browser Cast",
      title: "100 % en Wi-Fi local : zéro cloud, zéro compte",
      excerpt: "Fini les apps réceptrices à installer sur chaque ordinateur ou TV : chaque image reste strictement dans votre Wi-Fi local.",
      steps: [
        {
          title: "Fonctionne dans les navigateurs Windows, Mac, iPad, mobile et Smart TV",
          body: "Au lieu de chercher des apps réceptrices propres à chaque plateforme, ouvrez simplement Chrome, Safari, Edge ou un navigateur TV compatible."
        },
        {
          title: "Aucun compte ni inscription obligatoire",
          body: "Ouvrez l’app et commencez à diffuser immédiatement, sans créer de compte ni lier de profils sociaux."
        },
        {
          title: "Sûr pour les diapositives confidentielles et les photos personnelles",
          body: "Vos présentations, photos de famille, Live Photos et vidéos privées ne transitent jamais par des serveurs multimédias tiers."
        },
      ],
      checklist: [
        "Fonctionne sur les réseaux Wi-Fi isolés de studios ou de bureaux sans Internet.",
        "Prend en charge 30 langues avec détection automatique de la langue du système.",
      ],
      faqs: [
        {
          q: "Pourquoi l’app demande-t-elle l’autorisation Réseau local ?",
          a: "iOS exige l’autorisation Réseau local pour que l’app puisse héberger la page web locale et diffuser directement vers les navigateurs de votre Wi-Fi."
        },
      ],
    },
    'mirror-iphone-to-hotel-tv-browser': {
      badge: "Recopie • TV d’hôtel",
      shortTitle: "iPhone vers la TV d’hôtel",
      title: "Recopier l’iPhone sur TV d’hôtel, sans Apple TV",
      excerpt: "Ouvrez le navigateur de la TV d’hôtel et connectez-la à Screen Mirroring: Browser Cast via le Wi-Fi ou le partage iPhone. Ni Apple TV, ni câble.",
      steps: [
        {
          title: "Vérifiez que la TV de l’hôtel possède un navigateur web utilisable",
          body: "La plupart des TV d’hôtel modernes (Samsung, LG, Sony, Android TV) intègrent un navigateur web. Ouvrez-le et vérifiez que vous pouvez saisir une adresse web. Si la TV est verrouillée sur le portail de l’hôtel sans navigateur, utilisez plutôt le navigateur de votre ordinateur portable."
        },
        {
          title: "Connectez votre iPhone et la TV au même réseau",
          body: "Connectez d’abord les deux appareils au Wi-Fi de l’hôtel. Les réseaux d’hôtel isolent souvent les appareils entre eux : si la TV ne parvient pas à joindre votre téléphone, utilisez l’adresse IP numérique affichée dans l’app plutôt que http://airplayx.local."
        },
        {
          title: "Si le Wi-Fi de l’hôtel bloque la communication entre appareils, utilisez le partage de connexion de votre iPhone",
          body: "Activez le partage de connexion sur votre iPhone et connectez-y la TV. Le téléphone et la TV partagent alors un réseau local : ouvrez dans le navigateur de la TV l’adresse affichée dans l’app. L’écran recopié circule directement entre les deux appareils sur ce réseau local."
        },
        {
          title: "Ouvrez l’adresse dans le navigateur de la TV et lancez la recopie d’écran",
          body: "Scannez le QR code ou saisissez l’adresse locale dans le navigateur de la TV, choisissez Recopie d’écran dans Screen Mirroring: Browser Cast puis lancez la diffusion d’écran iOS. L’écran de votre iPhone apparaît sur la TV de l’hôtel en quelques secondes."
        },
        {
          title: "Regardez vos photos, vidéos et apps sur grand écran",
          body: "Affichez vos photos de voyage, vos vidéos téléchargées, des cartes ou une présentation depuis votre téléphone. Notez que certaines apps vidéo bloquent la capture d’écran : une lecture protégée peut donc apparaître en noir — vos propres photos et vidéos s’affichent normalement."
        },
      ],
      checklist: [
        "Autorisez l’accès au réseau local pour l’app dans les Réglages iOS.",
        "Si le navigateur de la TV ne parvient pas à résoudre airplayx.local, utilisez l’adresse IP numérique affichée dans l’app.",
        "Gardez l’écran de l’iPhone allumé : iOS met la capture d’écran en pause quand l’appareil se verrouille.",
      ],
      faqs: [
        {
          q: "Faut-il une Apple TV ou un Chromecast dans la chambre d’hôtel ?",
          a: "Non. Le navigateur intégré de la TV de l’hôtel fait office de récepteur : il suffit d’ouvrir l’adresse locale affichée dans l’app. Aucun matériel supplémentaire ni aucune app TV n’est nécessaire."
        },
        {
          q: "Le Wi-Fi de l’hôtel suffit-il, ou faut-il mon partage de connexion ?",
          a: "Essayez d’abord le Wi-Fi de l’hôtel. Si la TV ne voit pas votre iPhone — fréquent quand le réseau isole les appareils —, basculez la TV sur le partage de connexion de votre iPhone et utilisez l’adresse IP numérique affichée dans l’app."
        },
        {
          q: "La recopie via le partage de connexion consomme-t-elle mes données mobiles ?",
          a: "L’écran recopié circule directement entre votre iPhone et la TV sur le réseau local du partage de connexion : la diffusion elle-même ne consomme donc pas de données mobiles. En revanche, ce que la TV charge elle-même depuis Internet pendant qu’elle est sur votre partage en consomme : fermez donc ses apps vidéo pendant la recopie."
        },
      ],
    },
    'mirror-iphone-to-chromebook-browser': {
      badge: "Recopie d’écran • Chromebook",
      shortTitle: "iPhone vers Chromebook",
      title: "iPhone sur Chromebook sans récepteur AirPlay",
      excerpt: "Oui — recopiez votre iPhone sur un Chromebook sans Apple TV ni app réceptrice : ouvrez Chrome, allez à l'adresse locale de Screen Mirroring: Browser Cast.",
      steps: [
        {
          title: "Connectez l’iPhone et le Chromebook au même Wi-Fi",
          body: "Reliez les deux appareils au même réseau local. Sur le Wi-Fi d’une école ou d’un bureau, les appareils sont parfois isolés les uns des autres : si le Chromebook ne peut pas joindre votre téléphone, essayez un réseau que vous contrôlez, comme le partage de connexion de l’iPhone avec le Chromebook connecté dessus.",
        },
        {
          title: "Lancez la recopie d’écran dans l’app",
          body: "Ouvrez Screen Mirroring: Browser Cast sur votre iPhone ou iPad et choisissez Recopie d’écran. L’app affiche une adresse web locale et un code QR pour le récepteur.",
        },
        {
          title: "Ouvrez l’adresse locale dans Chrome sur le Chromebook",
          body: "Saisissez l’adresse affichée dans Chrome sur le Chromebook. Si http://airplayx.local ne se résout pas, utilisez l’adresse IP numérique affichée dans l’app. Rien à installer sur le Chromebook.",
        },
        {
          title: "Lancez la diffusion d’écran iOS et présentez",
          body: "Suivez l’invite dans l’app pour lancer la diffusion d’écran iOS. L’écran de l’iPhone apparaît en quelques secondes dans l’onglet Chrome — pratique pour montrer une app mobile, des photos ou une démo en direct sur un Chromebook de classe ou le projecteur qui y est branché.",
        },
      ],
      checklist: [
        "Autorisez l’accès au réseau local pour l’app dans les Réglages iOS.",
        "Gardez le Chromebook branché et son écran actif pendant une longue présentation.",
        "Utilisez l’adresse IP numérique si le réseau de l’école bloque les noms .local.",
      ],
      faqs: [
        {
          q: "Un Chromebook peut-il recevoir AirPlay depuis un iPhone ?",
          a: "Les Chromebook n’ont pas de récepteur AirPlay intégré, ils n’apparaissent donc pas dans le menu de recopie de l’iPhone. Le navigateur contourne le problème : Chrome sur le Chromebook ouvre l’adresse locale de Screen Mirroring: Browser Cast et sert de récepteur, sans extension ni app réceptrice à installer.",
        },
        {
          q: "Cela marche-t-il sur un Chromebook géré par l’école ?",
          a: "Il ne faut que Chrome et un réseau local partagé, donc rien à installer — utile quand vous ne pouvez pas ajouter d’apps. Si le Wi-Fi de l’école isole les appareils, la page ne se chargera pas ; connecter le Chromebook au partage de connexion de l’iPhone met les deux sur un même réseau local.",
        },
        {
          q: "Les élèves peuvent-ils regarder en même temps sur leurs Chromebook ?",
          a: "Jusqu’à 3 navigateurs peuvent regarder la même session à la fois, ce qui convient à un petit groupe autour de quelques Chromebook. Pour toute la classe, recopiez vers un Chromebook branché au projecteur ou à l’écran de la salle.",
        },
      ],
    },
  },
  'pt-br': {
    'mirror-iphone-to-projector': {
      badge: "Espelhamento • Projetor",
      shortTitle: "iPhone no projetor",
      title: "Espelhe o iPhone num projetor sem Apple TV",
      excerpt: "Espelhe seu iPhone no projetor da sala de aula ou de reunião sem Apple TV: abra no navegador o endereço local do Screen Mirroring: Browser Cast.",
      steps: [
        {
          title: "Dê um navegador ao projetor",
          body: "A maioria dos projetores não tem navegador: conecte um notebook por HDMI e use Chrome, Edge ou Safari como receptor. Um projetor inteligente com navegador pode abrir o endereço direto."
        },
        {
          title: "Coloque o iPhone e o receptor no mesmo Wi-Fi",
          body: "Conecte o iPhone e o notebook (ou o projetor inteligente) à mesma rede local. Se o Wi-Fi da escola ou do escritório isolar os aparelhos, conecte o notebook ao hotspot pessoal do iPhone."
        },
        {
          title: "Inicie o espelhamento no app",
          body: "Abra o Screen Mirroring: Browser Cast no iPhone ou iPad e escolha Espelhamento de Tela. O app mostra um endereço web local e um QR Code."
        },
        {
          title: "Abra o endereço, transmita e use tela cheia",
          body: "Digite o endereço no navegador do notebook. Se http://airplayx.local não resolver, use o IP numérico mostrado no app. Depois inicie a transmissão de tela do iOS e coloque o navegador em tela cheia."
        },
      ],
      checklist: [
        "Permita o acesso à rede local para o app nos Ajustes do iOS.",
        "Teste a entrada HDMI e a tela cheia antes da aula ou reunião.",
        "Ative o Não Perturbe para as notificações não aparecerem no telão.",
      ],
      faqs: [
        {
          q: "Meu projetor não tem navegador nem Wi-Fi. Dá para espelhar?",
          a: "Sim, se um notebook conectado por HDMI puder abrir um navegador. O notebook recebe a tela do iPhone pelo Wi-Fi local e o projetor só mostra a tela do notebook, sem precisar de recursos sem fio."
        },
        {
          q: "E se não houver Wi-Fi utilizável na sala?",
          a: "Ative o hotspot pessoal do iPhone e conecte o notebook nele. Os dois ficam numa rede local que você controla, o que também resolve o isolamento de aparelhos no Wi-Fi da escola ou do escritório."
        },
        {
          q: "A imagem vai atrasar em relação à minha voz?",
          a: "Espelhar por Wi-Fi sempre adiciona um pouco de atraso, então combina mais com slides, fotos e demonstrações do que com jogos rápidos. Uma rede 5 GHz estável e o receptor perto do roteador ajudam na fluidez."
        },
      ],
    },
    'mirror-iphone-to-pc-browser': {
      badge: "Espelhamento • PC Windows",
      shortTitle: "iPhone no navegador do PC",
      title: "Espelhar o iPhone no PC sem instalar nada",
      excerpt: "Espelhe a tela do iPhone ou iPad no Chrome ou Edge do Windows pela rede Wi-Fi local, sem instalar nenhum programa no PC.",
      steps: [
        {
          title: "Conecte o iPhone e o PC com Windows à mesma Wi-Fi",
          body: "Verifique se os dois aparelhos estão na mesma rede local do roteador. Evite redes Wi-Fi de convidados com isolamento de clientes ativado."
        },
        {
          title: "Inicie o espelhamento de tela no app",
          body: "Abra o Screen Mirroring: Browser Cast no iPhone ou iPad e escolha Espelhamento de Tela para iniciar o servidor local do navegador."
        },
        {
          title: "Abra o endereço local no Chrome ou Edge do PC",
          body: "Digite o endereço web local exibido no Chrome ou Edge (ou escaneie o QR Code, se estiver usando um notebook ou tablet)."
        },
        {
          title: "Inicie a Transmissão de Tela do iOS",
          body: "Siga as instruções no app para iniciar a Transmissão de Tela do iOS. A tela do iPhone aparece no navegador do PC em poucos segundos."
        },
      ],
      checklist: [
        "Permita o acesso à Rede Local para o app nos Ajustes do iOS.",
        "Use Wi-Fi de 5 GHz ou cabo Ethernet no PC para a menor latência.",
        "Use versões recentes do Chrome ou Edge para a melhor compatibilidade com WebRTC.",
      ],
      faqs: [
        {
          q: "Preciso instalar algum driver ou programa receptor no Windows?",
          a: "Não. Basta abrir o endereço local exibido no app no Chrome ou Edge do Windows. Nenhum app receptor é necessário."
        },
        {
          q: "Funciona por USB ou só por Wi-Fi?",
          a: "A transmissão é sem fio, pela sua rede Wi-Fi local, direto para o navegador."
        },
      ],
    },
    'mirror-iphone-to-mac-browser': {
      badge: "Espelhamento • macOS",
      shortTitle: "iPhone no navegador do Mac",
      title: "Espelhar o iPhone no Mac com Safari ou Chrome",
      excerpt: "Espelhe a tela, as fotos ou os PDFs do iPhone no Safari ou Chrome de qualquer Mac pela Wi-Fi local: ideal para demos e testes de apps, sem cabos.",
      steps: [
        {
          title: "Conecte o iPhone e o Mac à mesma Wi-Fi",
          body: "Verifique se o iPhone e o Mac estão conectados à mesma rede Wi-Fi local."
        },
        {
          title: "Abra http://airplayx.local no Mac",
          body: "No Safari ou Chrome do macOS, acesse http://airplayx.local ou digite o endereço IP exibido no app."
        },
        {
          title: "Escolha Espelhamento, Câmera, Fotos ou Arquivos",
          body: "Selecione o modo desejado no app do iOS e comece a transmitir para o navegador do Mac."
        },
        {
          title: "Veja em tela cheia no navegador do Mac",
          body: "Ative o modo de tela cheia no Safari ou Chrome para apresentações e demos de apps bem limpas."
        },
      ],
      checklist: [
        "O iPhone e o Mac estão na mesma Wi-Fi local.",
        "Use uma versão recente do Safari, Chrome ou Edge no macOS.",
      ],
      faqs: [
        {
          q: "Funciona também em Macs mais antigos?",
          a: "Sim! Como tudo passa por um navegador web padrão (Safari, Chrome ou Edge), funciona em qualquer Mac, tenha ele ou não suporte ao receptor AirPlay nativo."
        },
      ],
    },
    'cast-iphone-to-smart-tv-browser': {
      badge: "Smart TV • Navegador",
      shortTitle: "iPhone na Smart TV",
      title: "Espelhar o iPhone no navegador da Smart TV",
      excerpt: "Abra http://airplayx.local ou escaneie o QR Code no navegador da sua Smart TV para ver a tela, as fotos e os vídeos do iPhone, sem app na TV.",
      steps: [
        {
          title: "Abra o app no iPhone",
          body: "Conecte o iPhone e a Smart TV à mesma Wi-Fi e abra o Screen Mirroring: Browser Cast."
        },
        {
          title: "Abra o navegador integrado da Smart TV",
          body: "Abra o navegador web da sua Smart TV (como Samsung, LG, Sony ou uma Android TV com navegador compatível)."
        },
        {
          title: "Digite http://airplayx.local ou o IP exibido",
          body: "Digite http://airplayx.local (ou o endereço numérico exibido no app, se o navegador da TV não resolver .local)."
        },
        {
          title: "Escolha Espelhamento, Fotos ou Vídeos",
          body: "Escolha no app o que quer compartilhar e assista ao vivo no navegador da TV."
        },
      ],
      checklist: [
        "Verifique se sua Smart TV tem um navegador moderno compatível (suporte a WebRTC / vídeo HTML5).",
        "Se o .local não resolver na TV, use o endereço IP numérico exibido no app.",
      ],
      faqs: [
        {
          q: "Preciso de DLNA ou AirPlay na TV?",
          a: "Não! Tudo funciona pelo navegador web da TV, então você não precisa de suporte a DLNA nem AirPlay."
        },
      ],
    },
    'live-camera-stream-iphone-to-screen': {
      badge: "Câmera ao vivo • Aulas e demos",
      shortTitle: "Câmera ao vivo no navegador",
      title: "Câmera ao vivo do iPhone direto no navegador",
      excerpt: "Transforme o iPhone em uma câmera de documentos sem fio e transmita a imagem ao vivo para um navegador compatível em um projetor, notebook ou TV.",
      steps: [
        {
          title: "Abra a Câmera ao Vivo no app",
          body: "Escolha o modo Câmera ao Vivo para transmitir a imagem da câmera do iPhone pela Wi-Fi local."
        },
        {
          title: "Abra a página de recepção em um navegador",
          body: "Escaneie o QR Code ou abra o endereço local no Chrome, Safari ou Edge do computador ligado ao projetor da sala ou da tela grande."
        },
        {
          title: "Posicione o iPhone sobre o objeto",
          body: "Fixe o iPhone em um suporte para mostrar produtos reais, anotações à mão ou experimentos em tempo real."
        },
        {
          title: "Capture à distância quando precisar",
          body: "Dispare o obturador remoto pelo navegador para salvar fotos em alta resolução durante a sessão."
        },
      ],
      checklist: [
        "Conceda as permissões de Câmera e Microfone quando forem solicitadas.",
        "Garanta uma boa iluminação no objeto ou documento que você vai demonstrar.",
      ],
      faqs: [
        {
          q: "Posso usar a câmera traseira para deixar o texto mais nítido?",
          a: "Sim, você pode transmitir a imagem em alta resolução da câmera traseira do iPhone para documentos e produtos com total nitidez."
        },
      ],
    },
    'remote-camera-shutter-group-photos': {
      badge: "Câmera ao vivo • Obturador remoto",
      shortTitle: "Obturador remoto e fotos em grupo",
      title: "Câmera ao vivo e obturador remoto em grupo",
      excerpt: "Coloque o iPhone em um tripé, confira o enquadramento ao vivo no navegador de um iPad, notebook ou outro celular e dispare a foto à distância.",
      steps: [
        {
          title: "Fixe o iPhone em um suporte ou tripé",
          body: "Coloque o iPhone onde você quer enquadrar a foto e selecione Câmera ao Vivo no app."
        },
        {
          title: "Abra a prévia no navegador de outro aparelho",
          body: "Escaneie o QR Code com o iPad, outro celular ou o navegador do notebook para ver exatamente o que a câmera do iPhone está vendo."
        },
        {
          title: "Confira o enquadramento e a pose antes de fotografar",
          body: "Enquadre um retrato para o seu parceiro, alinhe uma foto em grupo ou entre você mesmo no quadro olhando a prévia ao vivo do navegador."
        },
        {
          title: "Aperte o obturador remoto no navegador",
          body: "Toque no botão do obturador remoto direto no navegador para capturar uma foto nítida em resolução total."
        },
      ],
      checklist: [
        "Permita adicionar fotos à fototeca para que as fotos capturadas sejam salvas no iPhone.",
        "Mantenha os dois aparelhos na mesma Wi-Fi local.",
      ],
      faqs: [
        {
          q: "O segundo celular ou iPad precisa ter o app instalado?",
          a: "Não! Basta abrir o link do QR Code no Safari ou Chrome do segundo celular ou iPad para visualizar e disparar."
        },
      ],
    },
    'cast-local-videos-photos-iphone-tv': {
      badge: "Mídia • Fotos e vídeos",
      shortTitle: "Fotos, Live Photos e vídeos",
      title: "Fotos e vídeos do iPhone no navegador",
      excerpt: "Compartilhe fotos, Live Photos e vídeos locais do iPhone direto no navegador de uma TV, Mac ou PC, para curtir tudo na tela grande.",
      steps: [
        {
          title: "Abra o app e conecte o navegador",
          body: "Escaneie o QR Code ou digite o endereço local no navegador da TV, do notebook ou do tablet."
        },
        {
          title: "Escolha Fotos ou Vídeos no app",
          body: "Selecione fotos, Live Photos ou vídeos locais da fototeca do iPhone."
        },
        {
          title: "Assistam juntos na tela maior do navegador",
          body: "Sua mídia é transmitida direto pela Wi-Fi local para o navegador, sem enviar nada para a nuvem."
        },
      ],
      checklist: [
        "Conceda o acesso à fototeca quando for solicitado.",
        "Mantenha o app ativo em primeiro plano ao transmitir vídeos locais grandes.",
      ],
      faqs: [
        {
          q: "Live Photos são compatíveis?",
          a: "Sim! Você pode compartilhar fotos comuns, Live Photos e vídeos locais direto no navegador conectado."
        },
      ],
    },
    'cast-pdf-files-presentations-to-browser': {
      badge: "Arquivos • Reuniões e aulas",
      shortTitle: "PDFs e arquivos no navegador",
      title: "PDFs e apresentações direto no navegador",
      excerpt: "Compartilhe PDFs, documentos e apresentações do iPhone ou iPad no navegador de uma sala de reunião ou de aula, sem pen drive nem cabos.",
      steps: [
        {
          title: "Conecte o navegador do computador da apresentação",
          body: "Abra o Chrome, Safari ou Edge no computador da sala de reunião ou de aula e acesse o endereço local do app."
        },
        {
          title: "Escolha Arquivos no app",
          body: "Escolha um PDF, documento ou apresentação no app Arquivos do iOS."
        },
        {
          title: "Apresente sem fio na tela grande",
          body: "Seu documento aparece no navegador com visual limpo, pronto para reuniões ou aulas."
        },
      ],
      checklist: [
        "Verifique se o computador da apresentação e o iPhone estão na mesma Wi-Fi local.",
        "Use o formato PDF para o layout mais consistente em todos os navegadores.",
      ],
      faqs: [
        {
          q: "Os participantes também podem ver a mesma tela nos próprios navegadores?",
          a: "Sim, vários navegadores na mesma Wi-Fi podem abrir o endereço ao mesmo tempo (recomendamos até 3 navegadores simultâneos)."
        },
      ],
    },
    'multi-browser-casting-up-to-3-screens': {
      badge: "Várias telas • Até 3 navegadores",
      shortTitle: "Vários navegadores de uma vez (≤3)",
      title: "Transmitir para até 3 navegadores ao mesmo tempo",
      excerpt: "Quer compartilhar a tela ou a câmera do iPhone em uma TV, um notebook e um iPad ao mesmo tempo? Abra o mesmo endereço local em vários navegadores.",
      steps: [
        {
          title: "Inicie a sessão no iPhone",
          body: "Inicie Espelhamento, Câmera ao Vivo, Fotos ou Arquivos no app."
        },
        {
          title: "Abra o mesmo endereço em outros navegadores",
          body: "Acesse a mesma URL local ou escaneie o QR Code em um segundo ou terceiro aparelho na mesma Wi-Fi."
        },
        {
          title: "Mantenha os navegadores simultâneos em 3 ou menos",
          body: "Embora vários navegadores possam se conectar ao mesmo tempo, ficar em 3 ou menos mantém a taxa de quadros fluida e a latência baixa."
        },
      ],
      checklist: [
        "Use Wi-Fi de 5 GHz ao transmitir para 2 ou 3 navegadores ao mesmo tempo.",
        "Limite os navegadores simultâneos a 3 ou menos para uma reprodução fluida.",
      ],
      faqs: [
        {
          q: "Por que o máximo recomendado é de 3 navegadores simultâneos?",
          a: "Cada navegador conectado recebe um fluxo do seu iPhone pela Wi-Fi. Manter em 3 ou menos garante um desempenho fluido, sem sobrecarregar o celular nem o roteador."
        },
      ],
    },
    '30-languages-auto-system-localization': {
      badge: "Idiomas • 30 idiomas",
      shortTitle: "30 idiomas e detecção automática",
      title: "30 idiomas e detecção automática do sistema",
      excerpt: "O Screen Mirroring: Browser Cast já vem com 30 idiomas e acompanha automaticamente o idioma do sistema do seu iOS.",
      steps: [
        {
          title: "Detecção automática do idioma do sistema",
          body: "Ao instalar o app, ele se ajusta automaticamente ao idioma do sistema do seu iPhone ou iPad entre os 30 idiomas compatíveis."
        },
        {
          title: "Troque de idioma quando quiser dentro do app",
          body: "Abra os ajustes de idioma no app se preferir um idioma diferente do padrão do aparelho."
        },
        {
          title: "Use os guias de recursos integrados",
          body: "A apresentação inicial e os guias de recursos no app mostram Espelhamento, Câmera ao Vivo, Fotos e Arquivos no seu idioma."
        },
      ],
      checklist: [
        "Atualize para a v1.5 ou posterior para ter os 30 idiomas completos e a detecção pelo sistema.",
        "Consulte os guias de recursos no app se for sua primeira transmissão.",
      ],
      faqs: [
        {
          q: "Posso mudar o idioma do app sem mudar o idioma do sistema do iPhone?",
          a: "Sim, você pode escolher qualquer um dos 30 idiomas compatíveis direto nos ajustes do app, ou deixar que ele acompanhe o idioma do sistema."
        },
      ],
    },
    'fix-iphone-screen-mirroring-lag': {
      badge: "Solução de problemas • Desempenho",
      shortTitle: "Corrigir o atraso",
      title: "Como reduzir o atraso no espelhamento de tela",
      excerpt: "Ajustes práticos de Wi-Fi e do iOS para espelhar a tela no navegador com fluidez e latência mínima.",
      steps: [
        {
          title: "Passe os dois aparelhos para a Wi-Fi de 5 GHz",
          body: "A Wi-Fi de 2,4 GHz tem largura de banda limitada e muita interferência. Conectar o iPhone e o receptor em 5 GHz reduz drasticamente a latência."
        },
        {
          title: "Desative o Modo de Pouca Energia no iPhone",
          body: "O Modo de Pouca Energia do iOS limita a codificação de vídeo por hardware e a rede em segundo plano. Desative-o durante o espelhamento."
        },
        {
          title: "Mantenha os navegadores simultâneos em 3 ou menos",
          body: "Se o roteador estiver longe, fechar as abas extras do navegador e manter os receptores em 3 ou menos estabiliza a taxa de quadros."
        },
      ],
      checklist: [
        "Mantenha o app ativo e siga as dicas de transmissão em primeiro plano para sessões estáveis.",
        "Use versões recentes do Chrome, Safari ou Edge.",
      ],
      faqs: [
        {
          q: "Por que o espelhamento pausa quando bloqueio o iPhone?",
          a: "O iOS pausa a captura de tela do ReplayKit quando o aparelho é bloqueado. Mantenha a tela acesa durante as sessões de espelhamento."
        },
      ],
    },
    'same-wifi-bonjour-airplayx-local': {
      badge: "Rede • Wi-Fi local",
      shortTitle: "Como funciona o airplayx.local",
      title: "Como funcionam o airplayx.local e a rede local",
      excerpt: "Entenda como o Bonjour mDNS, os IPs locais e a permissão de Rede Local conectam seu navegador sem servidores externos.",
      steps: [
        {
          title: "O servidor HTTP + WebSocket integrado inicia no iPhone",
          body: "O app se vincula à porta 80 (ou 8080, se ocupada) na interface Wi-Fi do seu iPhone."
        },
        {
          title: "O Bonjour anuncia o airplayx.local",
          body: "O mDNS divulga o nome de host fácil de lembrar http://airplayx.local junto com o QR Code e o IP numérico."
        },
        {
          title: "Seu navegador se conecta direto pela rede local",
          body: "Todos os pacotes HTML5, de sinalização WebSocket e de mídia WebRTC ficam dentro da sub-rede local do seu roteador."
        },
      ],
      checklist: [
        "Verifique se a permissão de Rede Local está ativada nos Ajustes do iOS.",
        "Se a Wi-Fi da empresa ou do hotel bloquear o mDNS, use o endereço IP numérico exibido no app.",
      ],
      faqs: [
        {
          q: "O airplayx.local funciona sem acesso à internet?",
          a: "Sim! Desde que o roteador Wi-Fi esteja ligado e os dois aparelhos conectados, a transmissão para o navegador funciona mesmo sem internet."
        },
      ],
    },
    'private-local-wifi-screen-mirroring': {
      badge: "Privacidade • Browser Cast",
      shortTitle: "Privacidade local com Browser Cast",
      title: "Tudo na Wi-Fi local: zero nuvem, zero conta",
      excerpt: "Nada de instalar apps receptores em cada computador ou TV: cada imagem fica restrita à sua rede Wi-Fi local.",
      steps: [
        {
          title: "Funciona em navegadores de Windows, Mac, iPad, celular e Smart TV",
          body: "Em vez de procurar apps receptores específicos para cada plataforma, basta abrir o Chrome, Safari, Edge ou um navegador de TV compatível."
        },
        {
          title: "Sem conta nem cadastro obrigatório",
          body: "Abra o app e comece a transmitir na hora, sem criar conta nem vincular perfis sociais."
        },
        {
          title: "Seguro para slides confidenciais e fotos pessoais",
          body: "Suas apresentações, fotos de família, Live Photos e vídeos privados nunca passam por servidores de mídia de terceiros."
        },
      ],
      checklist: [
        "Funciona em redes Wi-Fi isoladas de estúdios ou escritórios, sem internet.",
        "Compatível com 30 idiomas, com detecção automática do idioma do sistema.",
      ],
      faqs: [
        {
          q: "Por que o app pede a permissão de Rede Local?",
          a: "O iOS exige a permissão de Rede Local para que o app hospede a página web local e transmita direto para os navegadores da sua Wi-Fi."
        },
      ],
    },
    'mirror-iphone-to-hotel-tv-browser': {
      badge: "Espelhamento • TV de hotel",
      shortTitle: "iPhone para a TV do hotel",
      title: "Espelhe o iPhone na TV do hotel, sem Apple TV",
      excerpt: "Abra o navegador da TV do hotel e conecte-o ao Screen Mirroring: Browser Cast pelo Wi-Fi do quarto ou hotspot do iPhone. Sem Apple TV nem cabos.",
      steps: [
        {
          title: "Confira se a TV do hotel tem um navegador utilizável",
          body: "A maioria das TVs de hotel modernas (Samsung, LG, Sony, Android TV) tem um navegador embutido. Abra-o e veja se dá para digitar um endereço da web. Se a TV estiver travada no portal do hotel, sem navegador, use o navegador do seu notebook."
        },
        {
          title: "Conecte o iPhone e a TV à mesma rede",
          body: "Primeiro, conecte os dois aparelhos ao Wi-Fi do hotel. As redes de hotel costumam isolar os aparelhos uns dos outros, então se a TV não conseguir alcançar o seu telefone, use o endereço IP numérico mostrado no app em vez de http://airplayx.local."
        },
        {
          title: "Se o Wi-Fi do hotel bloquear a comunicação entre aparelhos, use o hotspot pessoal do iPhone",
          body: "Ative o hotspot pessoal no iPhone e conecte a TV a ele. O telefone e a TV passam a compartilhar uma rede local: abra no navegador da TV o endereço mostrado no app. A tela espelhada vai direto de um aparelho ao outro por essa rede local."
        },
        {
          title: "Abra o endereço no navegador da TV e inicie o espelhamento de tela",
          body: "Escaneie o QR Code ou digite o endereço local no navegador da TV, escolha Espelhamento de Tela no Screen Mirroring: Browser Cast e inicie a transmissão de tela do iOS. A tela do iPhone aparece na TV do hotel em segundos."
        },
        {
          title: "Veja fotos, vídeos e apps na tela grande",
          body: "Mostre as fotos da viagem, vídeos baixados, mapas ou uma apresentação direto do telefone. Alguns apps de vídeo bloqueiam a captura de tela, então uma reprodução protegida pode aparecer preta — suas próprias fotos e vídeos passam normalmente."
        },
      ],
      checklist: [
        "Permita o acesso à rede local para o app nos Ajustes do iOS.",
        "Se o navegador da TV não resolver airplayx.local, use o endereço IP numérico mostrado no app.",
        "Mantenha a tela do iPhone acesa: o iOS pausa a captura de tela quando o aparelho é bloqueado.",
      ],
      faqs: [
        {
          q: "Preciso de Apple TV ou Chromecast no quarto do hotel?",
          a: "Não. O navegador embutido da TV do hotel é o receptor — basta abrir o endereço local mostrado no app. Não é preciso nenhum hardware extra nem app de TV."
        },
        {
          q: "O Wi-Fi do hotel funciona, ou preciso do meu hotspot pessoal?",
          a: "Teste primeiro o Wi-Fi do hotel. Se a TV não enxergar o iPhone — comum quando a rede isola os aparelhos —, mude a TV para o hotspot pessoal do iPhone e use o endereço IP numérico mostrado no app."
        },
        {
          q: "Espelhar pelo hotspot consome meus dados móveis?",
          a: "A tela espelhada vai direto do iPhone para a TV pela rede local do hotspot, então o espelhamento em si não usa dados móveis. Mas tudo o que a própria TV carregar da internet enquanto estiver no seu hotspot usa dados — por isso, feche os apps de vídeo da TV durante o espelhamento."
        },
      ],
    },
    'mirror-iphone-to-chromebook-browser': {
      badge: "Espelhamento • Chromebook",
      shortTitle: "iPhone para Chromebook",
      title: "Espelhe o iPhone no Chromebook sem receptor",
      excerpt: "Sim — espelhe um iPhone num Chromebook sem Apple TV e sem app receptor. Abra o Chrome e acesse o endereço local do Screen Mirroring: Browser Cast.",
      steps: [
        {
          title: "Conecte o iPhone e o Chromebook ao mesmo Wi-Fi",
          body: "Coloque os dois aparelhos na mesma rede local. No Wi-Fi da escola ou do escritório, os aparelhos às vezes ficam isolados uns dos outros: se o Chromebook não alcançar seu telefone, tente uma rede que você controla, como o hotspot pessoal do iPhone com o Chromebook conectado nele.",
        },
        {
          title: "Inicie o espelhamento de tela no app",
          body: "Abra o Screen Mirroring: Browser Cast no iPhone ou iPad e escolha Espelhamento de Tela. O app mostra um endereço web local e um QR Code para o receptor.",
        },
        {
          title: "Abra o endereço local no Chrome do Chromebook",
          body: "Digite o endereço mostrado no Chrome do Chromebook. Se http://airplayx.local não resolver, use o endereço IP numérico mostrado no app. Não é preciso instalar nada no Chromebook.",
        },
        {
          title: "Inicie a transmissão de tela do iOS e apresente",
          body: "Siga o aviso no app para iniciar a transmissão de tela do iOS. A tela do iPhone aparece em segundos na aba do Chrome — ótimo para mostrar um app só de celular, fotos ou uma demonstração ao vivo num Chromebook da sala de aula ou no projetor conectado a ele.",
        },
      ],
      checklist: [
        "Permita o acesso à rede local para o app nos Ajustes do iOS.",
        "Mantenha o Chromebook na tomada e com a tela ativa durante uma apresentação longa.",
        "Use o endereço IP numérico se a rede da escola bloquear nomes .local.",
      ],
      faqs: [
        {
          q: "Um Chromebook consegue receber AirPlay de um iPhone?",
          a: "Chromebooks não têm receptor AirPlay embutido, então não aparecem no menu de espelhamento do iPhone. O caminho pelo navegador evita isso: o Chrome do Chromebook abre o endereço local do Screen Mirroring: Browser Cast e funciona como receptor, sem instalar extensão nem app receptor.",
        },
        {
          q: "Funciona num Chromebook gerenciado pela escola?",
          a: "Só precisa do Chrome e de uma rede local compartilhada, então não há nada para instalar — útil quando você não pode adicionar apps. Se o Wi-Fi da escola isolar os aparelhos, a página não carrega; conectar o Chromebook ao hotspot pessoal do iPhone coloca os dois numa mesma rede local.",
        },
        {
          q: "Os alunos podem assistir ao mesmo tempo nos próprios Chromebooks?",
          a: "Até 3 navegadores podem assistir à mesma sessão ao mesmo tempo, o que combina com um grupo pequeno em volta de poucos Chromebooks. Para a turma toda, espelhe para um Chromebook conectado ao projetor ou à tela da sala.",
        },
      ],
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
