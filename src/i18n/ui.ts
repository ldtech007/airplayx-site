import type { LocaleCode } from './locales';

export interface DemoStepCopy {
  badge: string;
  title: string;
  desc: string;
  checks: string[];
}

export interface UiCopy {
  seoTitle: string;
  seoDescription: string;
  navGuides: string;
  navHow: string;
  navPricing: string;
  navGetApp: string;
  heroPill: string;
  heroTitle: string;
  heroLead: string;
  ctaAppStoreSmall: string;
  ctaExploreGuides: string;
  ctaDownloadNow: string;
  heroChips: string[];
  demoAriaLabel: string;
  demoPause: string;
  demoPlay: string;
  demoSteps: DemoStepCopy[];
  howEyebrow: string;
  howTitle: string;
  howSub: string;
  howSteps: { title: string; desc: string }[];
  mode1Tag: string;
  mode1Title: string;
  mode1Desc: string;
  mode2Tag: string;
  mode2Title: string;
  mode2Desc: string;
  honestyTitle: string;
  honestyItems: string[];
  guidesEyebrow: string;
  guidesTitle: string;
  guidesSub: string;
  catAll: string;
  catMirroring: string;
  catTvCast: string;
  catCamera: string;
  catSetup: string;
  catCompare: string;
  guideCountTemplate: string;
  guideChecklistTitle: string;
  keepReading: string;
  calloutTitle: string;
  calloutDesc: string;
  pricingEyebrow: string;
  pricingTitle: string;
  numbersTitle: string;
  numbersDesc: string;
  numbersItems: { value: string; label: string }[];
  proTitle: string;
  proDesc: string;
  planLifetimeName: string;
  planLifetimeSub: string;
  planMonthlyName: string;
  planMonthlySub: string;
  faqTitle: string;
  faqs: { q: string; a: string }[];
  footerTagline: string;
  footerPrivacy: string;
  footerTerms: string;
  footerDownload: string;
}

const EN: UiCopy = {
  seoTitle: 'AirPlayX — Screen Mirroring, Live Camera & TV Cast on iPhone',
  seoDescription:
    'Mirror your iPhone or iPad screen to any web browser at up to 60 FPS with zero receiver app, stream live camera, or cast photos and videos to Smart TVs via DLNA & AirPlay 2.',
  navGuides: 'Guides',
  navHow: 'How it works',
  navPricing: 'Pricing',
  navGetApp: 'Get the app',
  heroPill: '100% Local Wi-Fi • Up to 60 FPS WebRTC',
  heroTitle: 'AirPlayX — screen mirroring & TV cast on iPhone',
  heroLead:
    'Mirror your iPhone or iPad to any browser on the same Wi-Fi without installing a receiver app, stream your live camera for demos, or cast local photos and videos to Smart TVs via DLNA and AirPlay 2.',
  ctaAppStoreSmall: 'Download on the',
  ctaExploreGuides: 'Browse 12 guides',
  ctaDownloadNow: 'Get AirPlayX on App Store',
  heroChips: ['iOS 16+', 'No Receiver App', 'DLNA & AirPlay 2', 'Local Wi-Fi'],
  demoAriaLabel: 'AirPlayX 4-step workflow preview',
  demoPause: '❚❚ Pause demo',
  demoPlay: '▶ Play demo',
  demoSteps: [
    {
      badge: 'Step 1 • Start Local Engine',
      title: 'Zero-Client Browser Mirroring',
      desc: 'Open AirPlayX on iPhone or iPad and start the local server. An embedded HTTP + WebSocket signaling engine runs directly on your device.',
      checks: ['No Cloud Relay', 'Port 80 / 8080', 'Local Wi-Fi Only'],
    },
    {
      badge: 'Step 2 • Connect Any Screen',
      title: 'Scan QR or Open airplayx.local',
      desc: 'Open Chrome, Safari, Edge, or a Smart TV browser on the same Wi-Fi and visit the shown IP or http://airplayx.local — no receiver app required.',
      checks: ['QR Code Scan', 'http://airplayx.local', 'PC, Mac & Smart TV'],
    },
    {
      badge: 'Step 3 • 60 FPS & Remote Quality',
      title: 'Hardware-Encoded WebRTC Stream',
      desc: 'Mirror your screen or live camera at up to 60 FPS, and switch 1080p, 720p, or 540p directly from the receiving browser without dropping the session.',
      checks: ['Up to 60 FPS', '1080p / 720p / 540p', 'Live Camera Mode'],
    },
    {
      badge: 'Step 4 • Cast Media & TVs',
      title: 'DLNA, AirPlay 2 & Local Media',
      desc: 'Discover compatible DLNA Smart TVs or use the system AirPlay 2 picker to cast photos, Live Photos, 4K videos, and local files directly from your phone.',
      checks: ['DLNA Auto-Discovery', 'Apple AirPlay 2', 'Zero Compression'],
    },
  ],
  howEyebrow: 'How it works',
  howTitle: 'Four steps from iPhone to any big screen.',
  howSub:
    'Built around local-network protocols — WebRTC, Bonjour, DLNA, and Apple AirPlay 2 — so your screen and media never leave your Wi-Fi.',
  howSteps: [
    {
      title: 'Join the same Wi-Fi',
      desc: 'Connect your iPhone or iPad and your PC, Mac, or Smart TV to the same local Wi-Fi network.',
    },
    {
      title: 'Start mirroring or pick media',
      desc: 'Launch WebRTC Screen Mirroring, Live Camera, or select local photos, videos, or files in AirPlayX.',
    },
    {
      title: 'Open browser or select TV',
      desc: 'Scan the QR code, type http://airplayx.local in any browser, or pick a DLNA / AirPlay 2 TV from the list.',
    },
    {
      title: 'Adjust quality on the fly',
      desc: 'Switch 1080p, 720p, or 540p right from the browser control bar, or take remote camera shots during a demo.',
    },
  ],
  mode1Tag: 'Mode 1 • WebRTC Browser',
  mode1Title: 'Browser Mirroring & Live Camera',
  mode1Desc:
    'Stream your iPhone screen or live camera to Chrome, Safari, Edge, or a Smart TV browser at up to 60 FPS — no receiver app to install on the computer or TV.',
  mode2Tag: 'Mode 2 • DLNA & AirPlay 2',
  mode2Title: 'Smart TV Media & File Casting',
  mode2Desc:
    'Auto-discover compatible DLNA TVs (Samsung, LG, Xiaomi, Hisense, TCL) or open the native AirPlay 2 picker to play local videos, Live Photos, and files directly.',
  honestyTitle: 'What to know before you cast',
  honestyItems: [
    'Both your iPhone/iPad and the receiving browser or TV must be connected to the same local Wi-Fi network (AP/client isolation on public or guest Wi-Fi blocks local discovery).',
    'Free daily allowance is included: 10-minute first-time mirroring/camera bonus, 5 minutes/day after, 3 camera shots/day, and 3 media casts/day.',
    'Frame rate, resolution, and playback compatibility depend on your Wi-Fi router, receiving device, and media format.',
    'All streaming happens directly over your local network — no account is required and no video is uploaded to external servers.',
  ],
  guidesEyebrow: 'Casting Guides',
  guidesTitle: 'Every screen, TV, and setup — explained.',
  guidesSub:
    'Step-by-step guides for mirroring iPhone to PC, Mac, Smart TVs, DLNA, AirPlay 2, and live camera presentations.',
  catAll: 'All Guides',
  catMirroring: 'Screen Mirroring',
  catTvCast: 'Smart TV & DLNA',
  catCamera: 'Live Camera & Media',
  catSetup: 'Setup & Tips',
  catCompare: 'Compare',
  guideCountTemplate: 'Showing {shown} of {total} guides',
  guideChecklistTitle: 'Quick checklist before you start',
  keepReading: 'Keep reading',
  calloutTitle: 'Mirror your iPhone to any screen in seconds.',
  calloutDesc:
    'Try AirPlayX free with daily mirroring, live camera, and media cast allowances — no receiver app required.',
  pricingEyebrow: 'Transparent Pricing',
  pricingTitle: 'Simple plans, plus a free daily allowance.',
  numbersTitle: 'By the numbers',
  numbersDesc:
    'Engineered for low-latency local Wi-Fi streaming with hardware video encoding.',
  numbersItems: [
    { value: '60 FPS', label: 'Hardware-accelerated WebRTC browser mirroring' },
    { value: '0 Apps', label: 'Zero receiver software needed on PC, Mac, or TV browser' },
    { value: '3-in-1', label: 'WebRTC Browser + DLNA Smart TV + Apple AirPlay 2' },
    { value: '100%', label: 'Local Wi-Fi streaming with zero cloud video relay' },
  ],
  proTitle: 'AirPlayX Pro',
  proDesc:
    'Start free every day, or unlock unlimited HD mirroring, live camera, and media casting with Pro.',
  planLifetimeName: 'AirPlayX Pro Lifetime',
  planLifetimeSub: 'One-time purchase • Family Shareable • Permanent unlock',
  planMonthlyName: 'AirPlayX Pro Monthly',
  planMonthlySub: 'Includes 3-day free trial • Cancel anytime in Settings',
  faqTitle: 'Frequently asked questions',
  faqs: [
    {
      q: 'Do I need to install an app on my PC, Mac, or Smart TV?',
      a: 'No. For browser screen mirroring and live camera, AirPlayX hosts a local web page on your iPhone. Just open Chrome, Safari, Edge, or your TV browser and visit the shown IP or http://airplayx.local.',
    },
    {
      q: 'What is the difference between WebRTC Browser Mirroring, DLNA, and AirPlay 2?',
      a: 'WebRTC Browser Mirroring mirrors your live iPhone screen or camera to any web browser with low latency. DLNA pushes local photos, videos, and files directly to compatible Smart TVs. AirPlay 2 uses Apple’s native system picker for Apple TV and AirPlay-compatible TVs.',
    },
    {
      q: 'Does AirPlayX upload my screen or videos to the cloud?',
      a: 'No. AirPlayX runs an embedded HTTP and WebSocket signaling server directly on your iPhone. Video and media travel strictly over your local Wi-Fi network.',
    },
    {
      q: 'What is included in the free version vs AirPlayX Pro?',
      a: 'The free version includes a 10-minute first-time mirroring/camera bonus, 5 minutes/day of mirroring or live camera afterward, 3 live camera shots/day, and 3 media/file casts/day. AirPlayX Pro removes these limits ($1.99/month with a 3-day free trial, or $9.99 one-time lifetime purchase).',
    },
    {
      q: 'Why can’t my browser or TV find my iPhone?',
      a: 'Make sure both devices are on the exact same Wi-Fi band/router (not guest Wi-Fi with client isolation), and allow Local Network permission for AirPlayX in iOS Settings.',
    },
  ],
  footerTagline: 'Screen Mirroring, Live Camera & TV Cast for iOS',
  footerPrivacy: 'Privacy Policy',
  footerTerms: 'Terms of Use',
  footerDownload: 'App Store',
};

const JA: UiCopy = {
  ...EN,
  seoTitle: 'AirPlayX — iPhone画面ミラーリング・ライブカメラ・TVキャスト',
  seoDescription:
    '受信アプリ不要でiPhone/iPad画面をブラウザへ最大60FPSミラーリング。ライブカメラ配信、DLNA・AirPlay 2によるスマートTVへの写真・動画キャストに対応。',
  navGuides: 'ガイド',
  navHow: '使い方',
  navPricing: '料金',
  navGetApp: 'アプリを入手',
  heroPill: '100% ローカルWi-Fi • 最大60FPS WebRTC',
  heroTitle: 'AirPlayX — iPhone画面ミラーリング＆TVキャスト',
  heroLead:
    '同じWi-Fi上のあらゆるブラウザに受信アプリなしでiPhone/iPad画面をミラーリング。実演用のライブカメラ配信や、DLNA・AirPlay 2でのTVキャストもこれ一つで。',
  ctaAppStoreSmall: 'Download on the',
  ctaExploreGuides: '12のガイドを見る',
  ctaDownloadNow: 'App StoreでAirPlayXを入手',
  heroChips: ['iOS 16+', '受信アプリ不要', 'DLNA & AirPlay 2', 'ローカルWi-Fi'],
  demoAriaLabel: 'AirPlayX 4ステップワークフロー',
  demoPause: '❚❚ 一時停止',
  demoPlay: '▶ 再生',
  howEyebrow: '使い方',
  howTitle: 'iPhoneから大画面まで4ステップ。',
  howSub: 'WebRTC・Bonjour・DLNA・AirPlay 2などローカル通信のみを使用し、映像が外部サーバーに出ることはありません。',
  mode1Tag: 'モード1 • WebRTCブラウザ',
  mode1Title: 'ブラウザミラーリング＆ライブカメラ',
  mode1Desc: 'Chrome、Safari、Edgeやテレビブラウザへ最大60FPSで画面やカメラ映像を配信。PCやテレビへのアプリ導入は不要です。',
  mode2Tag: 'モード2 • DLNA & AirPlay 2',
  mode2Title: 'スマートTV向けメディア＆ファイルキャスト',
  mode2Desc: '同一Wi-Fi内のDLNA対応テレビを自動検出し、写真・Live Photos・4K動画・ファイルを直接再生。AirPlay 2にも対応。',
  guidesEyebrow: 'キャストガイド',
  guidesTitle: 'あらゆる画面・TV・設定を解説。',
  guidesSub: 'PC・Mac・スマートTVへのミラーリング、DLNA、AirPlay 2、ライブカメラ活用の手順ガイド。',
  catAll: 'すべて',
  catMirroring: '画面ミラーリング',
  catTvCast: 'スマートTV・DLNA',
  catCamera: 'カメラ・メディア',
  catSetup: '設定・トラブル対処',
  catCompare: '比較',
  guideCountTemplate: '{total}件中 {shown}件を表示',
  guideChecklistTitle: '開始前チェックリスト',
  keepReading: '関連ガイド',
  calloutTitle: '数秒でiPhoneをあらゆる大画面へ。',
  calloutDesc: '毎日の無料枠ですぐにお試しいただけます。受信側のアプリは一切不要です。',
  pricingEyebrow: '明朗な料金',
  pricingTitle: 'シンプルなプランと毎日の無料枠。',
  numbersTitle: '数字で見るAirPlayX',
  numbersDesc: 'ハードウェアエンコードによる低遅延ローカルWi-Fi配信を実現。',
  proTitle: 'AirPlayX Pro',
  proDesc: '毎日無料で試せるほか、Proで無制限のHDミラーリング・カメラ・キャストを解放できます。',
  planLifetimeName: 'AirPlayX Pro 買い切り版',
  planLifetimeSub: '1回限りの購入 • ファミリー共有対応 • 永久アンロック',
  planMonthlyName: 'AirPlayX Pro 月額プラン',
  planMonthlySub: '3日間の無料トライアル付き • いつでも解約可能',
  faqTitle: 'よくある質問',
  footerTagline: 'iOS向け画面ミラーリング・ライブカメラ・TVキャスト',
  footerPrivacy: 'プライバシーポリシー',
  footerTerms: '利用規約',
};

const KO: UiCopy = {
  ...EN,
  seoTitle: 'AirPlayX — iPhone 화면 미러링, 라이브 카메라 & TV 캐스트',
  seoDescription:
    '수신 앱 없이 iPhone/iPad 화면을 웹 브라우저로 최대 60FPS 미러링. 라이브 카메라 스트리밍과 DLNA·AirPlay 2 스마트 TV 캐스트를 지원합니다.',
  navGuides: '가이드',
  navHow: '사용 방법',
  navPricing: '요금',
  navGetApp: '앱 받기',
  heroPill: '100% 로컬 Wi-Fi • 최대 60FPS WebRTC',
  heroTitle: 'AirPlayX — iPhone 화면 미러링 & TV 캐스트',
  heroLead:
    '같은 Wi-Fi의 모든 브라우저로 별도 앱 설치 없이 iPhone/iPad 화면을 미러링하세요. 수업·발표용 라이브 카메라와 DLNA·AirPlay 2 스마트 TV 캐스트까지 지원합니다.',
  ctaExploreGuides: '가이드 12개 보기',
  ctaDownloadNow: 'App Store에서 AirPlayX 받기',
  heroChips: ['iOS 16+', '수신 앱 불필요', 'DLNA & AirPlay 2', '로컬 Wi-Fi'],
  demoPause: '❚❚ 일시정지',
  demoPlay: '▶ 재생',
  howEyebrow: '사용 방법',
  howTitle: 'iPhone에서 큰 화면까지 4단계.',
  howSub: 'WebRTC, Bonjour, DLNA, AirPlay 2 로컬 네트워크 프로토콜을 사용하여 영상이 외부 클라우드로 전송되지 않습니다.',
  guidesEyebrow: '캐스트 가이드',
  guidesTitle: '모든 화면, TV 및 설정 안내.',
  catAll: '전체',
  catMirroring: '화면 미러링',
  catTvCast: '스마트 TV & DLNA',
  catCamera: '카메라 & 미디어',
  catSetup: '설정 & 팁',
  catCompare: '비교',
  guideCountTemplate: '전체 {total}개 중 {shown}개 표시',
  guideChecklistTitle: '시작 전 체크리스트',
  keepReading: '관련 가이드',
  pricingEyebrow: '투명한 요금',
  pricingTitle: '간단한 플랜과 매일 제공되는 무료 체험.',
  planLifetimeName: 'AirPlayX Pro 평생 소장',
  planLifetimeSub: '1회 결제 • 가족 공유 가능 • 영구 잠금 해제',
  planMonthlyName: 'AirPlayX Pro 월간 구독',
  planMonthlySub: '3일 무료 체험 포함 • 설정에서 언제든 해지',
  faqTitle: '자주 묻는 질문',
  footerTagline: 'iOS용 화면 미러링, 라이브 카메라 & TV 캐스트',
  footerPrivacy: '개인정보 처리방침',
  footerTerms: '이용약관',
};

const ES: UiCopy = {
  ...EN,
  seoTitle: 'AirPlayX — Duplicar Pantalla, Cámara en Vivo y TV Cast en iPhone',
  seoDescription:
    'Duplica la pantalla de tu iPhone o iPad en cualquier navegador hasta 60 FPS sin instalar apps receptoras, transmite cámara en vivo o envía fotos y videos a Smart TVs por DLNA y AirPlay 2.',
  navGuides: 'Guías',
  navHow: 'Cómo funciona',
  navPricing: 'Precios',
  navGetApp: 'Descargar',
  heroPill: '100% Wi-Fi Local • WebRTC hasta 60 FPS',
  heroTitle: 'AirPlayX — duplicar pantalla y TV cast en iPhone',
  heroLead:
    'Refleja tu iPhone o iPad en cualquier navegador bajo la misma red Wi-Fi sin instalar nada, comparte tu cámara en vivo o envía fotos y videos a Smart TVs vía DLNA y AirPlay 2.',
  ctaExploreGuides: 'Ver 12 guías',
  ctaDownloadNow: 'Obtener AirPlayX en App Store',
  heroChips: ['iOS 16+', 'Sin App Receptora', 'DLNA y AirPlay 2', 'Wi-Fi Local'],
  demoPause: '❚❚ Pausar demo',
  demoPlay: '▶ Reproducir demo',
  howEyebrow: 'Cómo funciona',
  howTitle: 'Cuatro pasos del iPhone a cualquier pantalla grande.',
  guidesEyebrow: 'Guías',
  guidesTitle: 'Cada pantalla, TV y ajuste explicado.',
  catAll: 'Todas',
  catMirroring: 'Duplicar Pantalla',
  catTvCast: 'Smart TV y DLNA',
  catCamera: 'Cámara y Media',
  catSetup: 'Configuración',
  catCompare: 'Comparar',
  guideCountTemplate: 'Mostrando {shown} de {total} guías',
  guideChecklistTitle: 'Lista rápida antes de empezar',
  keepReading: 'Seguir leyendo',
  pricingEyebrow: 'Precios transparentes',
  pricingTitle: 'Planes simples y uso diario gratuito.',
  planLifetimeName: 'AirPlayX Pro Vitalicio',
  planLifetimeSub: 'Pago único • Compartir en familia • Desbloqueo permanente',
  planMonthlyName: 'AirPlayX Pro Mensual',
  planMonthlySub: 'Incluye 3 días de prueba gratis • Cancela cuando quieras',
  faqTitle: 'Preguntas frecuentes',
  footerPrivacy: 'Privacidad',
  footerTerms: 'Términos de uso',
};

const DE: UiCopy = {
  ...EN,
  seoTitle: 'AirPlayX — Bildschirmspiegelung, Live-Kamera & TV-Cast am iPhone',
  seoDescription:
    'Spiegle dein iPhone oder iPad mit bis zu 60 FPS in jeden Browser ohne Empfänger-App, streame die Live-Kamera oder übertrage Fotos und Videos per DLNA & AirPlay 2 auf Smart-TVs.',
  navGuides: 'Anleitungen',
  navHow: 'So funktioniert’s',
  navPricing: 'Preise',
  navGetApp: 'App laden',
  heroPill: '100% Lokales WLAN • Bis zu 60 FPS WebRTC',
  heroTitle: 'AirPlayX — Bildschirmspiegelung & TV-Cast auf dem iPhone',
  heroLead:
    'Spiegle dein iPhone oder iPad im selben WLAN ohne Empfänger-App in jeden Browser, streame deine Live-Kamera für Demos oder übertrage Medien per DLNA und AirPlay 2 auf Smart-TVs.',
  ctaExploreGuides: '12 Anleitungen ansehen',
  ctaDownloadNow: 'AirPlayX im App Store laden',
  heroChips: ['iOS 16+', 'Keine Empfänger-App', 'DLNA & AirPlay 2', 'Lokales WLAN'],
  demoPause: '❚❚ Demo pausieren',
  demoPlay: '▶ Demo abspielen',
  howEyebrow: 'So funktioniert’s',
  howTitle: 'In vier Schritten vom iPhone auf jeden großen Bildschirm.',
  guidesEyebrow: 'Anleitungen',
  guidesTitle: 'Jeder Bildschirm, Fernseher und jedes Setup erklärt.',
  catAll: 'Alle',
  catMirroring: 'Bildschirmspiegelung',
  catTvCast: 'Smart-TV & DLNA',
  catCamera: 'Live-Kamera & Medien',
  catSetup: 'Einrichtung & Tipps',
  catCompare: 'Vergleich',
  guideCountTemplate: '{shown} von {total} Anleitungen angezeigt',
  guideChecklistTitle: 'Kurze Checkliste vor dem Start',
  keepReading: 'Weiterlesen',
  pricingEyebrow: 'Transparente Preise',
  pricingTitle: 'Klare Tarife plus tägliches Freikontingent.',
  planLifetimeName: 'AirPlayX Pro Lifetime',
  planLifetimeSub: 'Einmalkauf • Familienfreigabe • Dauerhaft freigeschaltet',
  planMonthlyName: 'AirPlayX Pro Monatlich',
  planMonthlySub: 'Inkl. 3 Tage gratis testen • Jederzeit kündbar',
  faqTitle: 'Häufige Fragen',
  footerPrivacy: 'Datenschutz',
  footerTerms: 'Nutzungsbedingungen',
};

const FR: UiCopy = {
  ...EN,
  seoTitle: 'AirPlayX — Recopie d’écran, Caméra en Direct & Cast TV sur iPhone',
  seoDescription:
    'Recopiez l’écran de votre iPhone ou iPad dans n’importe quel navigateur jusqu’à 60 FPS sans app réceptrice, diffusez la caméra en direct ou castez photos et vidéos via DLNA et AirPlay 2.',
  navGuides: 'Guides',
  navHow: 'Fonctionnement',
  navPricing: 'Tarifs',
  navGetApp: 'Télécharger',
  heroPill: '100% Wi-Fi Local • WebRTC jusqu’à 60 FPS',
  heroTitle: 'AirPlayX — recopie d’écran & cast TV sur iPhone',
  heroLead:
    'Affichez votre iPhone ou iPad dans n’importe quel navigateur sur le même Wi-Fi sans application réceptrice, partagez votre caméra en direct ou castez vos médias sur Smart TV via DLNA et AirPlay 2.',
  ctaExploreGuides: 'Voir les 12 guides',
  ctaDownloadNow: 'Télécharger AirPlayX sur l’App Store',
  heroChips: ['iOS 16+', 'Sans App Réceptrice', 'DLNA & AirPlay 2', 'Wi-Fi Local'],
  demoPause: '❚❚ Mettre en pause',
  demoPlay: '▶ Lire la démo',
  howEyebrow: 'Fonctionnement',
  howTitle: 'Quatre étapes de l’iPhone au grand écran.',
  guidesEyebrow: 'Guides',
  guidesTitle: 'Chaque écran, TV et configuration expliqués.',
  catAll: 'Tous',
  catMirroring: 'Recopie d’écran',
  catTvCast: 'Smart TV & DLNA',
  catCamera: 'Caméra & Médias',
  catSetup: 'Configuration',
  catCompare: 'Comparer',
  guideCountTemplate: '{shown} guides sur {total} affichés',
  guideChecklistTitle: 'Vérification rapide avant de commencer',
  keepReading: 'À lire ensuite',
  pricingEyebrow: 'Tarifs transparents',
  pricingTitle: 'Des offres simples et un quota gratuit chaque jour.',
  planLifetimeName: 'AirPlayX Pro À Vie',
  planLifetimeSub: 'Achat unique • Partage familial • Accès permanent',
  planMonthlyName: 'AirPlayX Pro Mensuel',
  planMonthlySub: 'Essai gratuit de 3 jours inclus • Annulable à tout moment',
  faqTitle: 'Questions fréquentes',
  footerPrivacy: 'Confidentialité',
  footerTerms: 'Conditions d’utilisation',
};

const PT_BR: UiCopy = {
  ...EN,
  seoTitle: 'AirPlayX — Espelhamento de Tela, Câmera ao Vivo e Cast TV no iPhone',
  seoDescription:
    'Espelhe a tela do iPhone ou iPad em qualquer navegador a até 60 FPS sem instalar app receptor, transmita a câmera ao vivo ou envie fotos e vídeos para Smart TVs via DLNA e AirPlay 2.',
  navGuides: 'Guias',
  navHow: 'Como funciona',
  navPricing: 'Preços',
  navGetApp: 'Baixar app',
  heroPill: '100% Wi-Fi Local • WebRTC até 60 FPS',
  heroTitle: 'AirPlayX — espelhamento de tela e cast TV no iPhone',
  heroLead:
    'Espelhe seu iPhone ou iPad em qualquer navegador no mesmo Wi-Fi sem app receptor, transmita sua câmera ao vivo ou envie fotos e vídeos para Smart TVs via DLNA e AirPlay 2.',
  ctaExploreGuides: 'Ver 12 guias',
  ctaDownloadNow: 'Baixar AirPlayX na App Store',
  heroChips: ['iOS 16+', 'Sem App Receptor', 'DLNA & AirPlay 2', 'Wi-Fi Local'],
  demoPause: '❚❚ Pausar demo',
  demoPlay: '▶ Reproduzir demo',
  howEyebrow: 'Como funciona',
  howTitle: 'Quatro passos do iPhone para qualquer tela grande.',
  guidesEyebrow: 'Guias',
  guidesTitle: 'Cada tela, TV e configuração explicada.',
  catAll: 'Todos',
  catMirroring: 'Espelhamento',
  catTvCast: 'Smart TV & DLNA',
  catCamera: 'Câmera & Mídia',
  catSetup: 'Configuração',
  catCompare: 'Comparar',
  guideCountTemplate: 'Mostrando {shown} de {total} guias',
  guideChecklistTitle: 'Checklist rápido antes de começar',
  keepReading: 'Continue lendo',
  pricingEyebrow: 'Preços transparentes',
  pricingTitle: 'Planos simples e cota gratuita todos os dias.',
  planLifetimeName: 'AirPlayX Pro Vitalício',
  planLifetimeSub: 'Compra única • Compartilhamento Familiar • Acesso permanente',
  planMonthlyName: 'AirPlayX Pro Mensal',
  planMonthlySub: 'Inclui 3 dias grátis • Cancele quando quiser',
  faqTitle: 'Perguntas frequentes',
  footerPrivacy: 'Privacidade',
  footerTerms: 'Termos de Uso',
};

const ZH_TW: UiCopy = {
  ...EN,
  seoTitle: 'AirPlayX — iPhone 螢幕鏡像、即時相機與電視投屏',
  seoDescription:
    '免安裝接收端 App，在同一個 Wi-Fi 下以最高 60 FPS 將 iPhone/iPad 畫面鏡像到任何瀏覽器；支援即時相機展示、DLNA 智慧電視與 Apple AirPlay 2 影音投射。',
  navGuides: '使用指南',
  navHow: '運作方式',
  navPricing: '方案價格',
  navGetApp: '下載 App',
  heroPill: '100% 區域網路 Wi-Fi • 最高 60 FPS WebRTC',
  heroTitle: 'AirPlayX — iPhone 螢幕鏡像與大螢幕投屏',
  heroLead:
    '免裝接收端 App，直接將 iPhone 或 iPad 畫面以 WebRTC 低延遲鏡像到任何瀏覽器；支援即時相機大螢幕展示，並可透過 DLNA 與 AirPlay 2 投射本機照片、影片與檔案到智慧電視。',
  ctaExploreGuides: '瀏覽 12 篇指南',
  ctaDownloadNow: '前往 App Store 下載 AirPlayX',
  heroChips: ['iOS 16+', '免裝接收端', 'DLNA 與 AirPlay 2', '純區域網路'],
  demoPause: '❚❚ 暫停示範',
  demoPlay: '▶ 播放示範',
  demoSteps: [
    {
      badge: '步驟 1 • 啟動本機引擎',
      title: '瀏覽器免裝鏡像 (WebRTC)',
      desc: '在 iPhone 或 iPad 開啟 AirPlayX 並啟動服務，內建 HTTP 與 WebSocket 信令伺服器直接於裝置本機運行。',
      checks: ['無雲端中轉', 'Port 80 / 8080', '僅限區域網路'],
    },
    {
      badge: '步驟 2 • 連線任何螢幕',
      title: '掃描 QR Code 或開啟 airplayx.local',
      desc: '在同一個 Wi-Fi 下的 Chrome、Safari、Edge 或電視瀏覽器開啟顯示的 IP 或 http://airplayx.local，接收端免安裝任何程式。',
      checks: ['QR Code 秒連', 'http://airplayx.local', 'PC、Mac 與智慧電視'],
    },
    {
      badge: '步驟 3 • 60 FPS 與遠端畫質切換',
      title: '硬體加速低延遲串流',
      desc: '支援最高 60 FPS 螢幕鏡像與即時相機串流，還可直接從瀏覽器控制列即時切換 1080p / 720p / 540p 畫質。',
      checks: ['最高 60 FPS', '1080p / 720p / 540p', '即時相機模式'],
    },
    {
      badge: '步驟 4 • 智慧電視與影音投射',
      title: 'DLNA、AirPlay 2 與本機媒體',
      desc: '自動探索區域網路內的 DLNA 智慧電視，或呼叫系統 AirPlay 2 選單，無壓縮直投相簿照片、實況照片、4K 影片與檔案。',
      checks: ['DLNA 自動搜尋', 'Apple AirPlay 2', '原畫無壓縮'],
    },
  ],
  howEyebrow: '運作方式',
  howTitle: '四個步驟，將 iPhone 畫面帶上任何大螢幕。',
  howSub: '基於 WebRTC、Bonjour、DLNA 與 Apple AirPlay 2 等區域網路協定打造，畫面與媒體絕不經過外部伺服器。',
  howSteps: [
    { title: '連上同一個 Wi-Fi', desc: '確保您的 iPhone/iPad 與電腦或智慧電視連接在同一個區域網路路由器下。' },
    { title: '啟動鏡像或選擇媒體', desc: '在 AirPlayX 啟動 WebRTC 螢幕鏡像、即時相機，或選取本機相簿影片、照片與檔案。' },
    { title: '開啟瀏覽器或選擇電視', desc: '掃描 QR Code、在瀏覽器輸入 http://airplayx.local，或從清單點選 DLNA / AirPlay 2 電視。' },
    { title: '即時切換畫質與控制', desc: '直接在網頁端切換 1080p/720p/540p 畫質，或在即時相機模式下遠端拍照與錄影。' },
  ],
  mode1Tag: '模式 1 • WebRTC 瀏覽器',
  mode1Title: '瀏覽器螢幕鏡像與即時相機',
  mode1Desc: '以最高 60 FPS 將手機畫面或即時相機串流到 Chrome、Safari、Edge 或電視瀏覽器，電腦與電視端免裝任何軟體。',
  mode2Tag: '模式 2 • DLNA 與 AirPlay 2',
  mode2Title: '智慧電視影音與檔案直投',
  mode2Desc: '自動掃描三星、LG、小米、海信、TCL 等 DLNA 電視，或使用原生 AirPlay 2 投射本機照片與 4K 影片。',
  honestyTitle: '開始投屏前的重要說明',
  honestyItems: [
    '手機與接收端裝置必須連在同一個區域網路（公共 Wi-Fi 的訪客隔離模式會阻擋區域網路通訊）。',
    '內建每日免費額度：首次體驗贈送 10 分鐘鏡像/相機時長，之後每日免費 5 分鐘、每日 3 次相機快門與每日 3 次影音投屏。',
    '實際幀率、畫質與相容性會依您的 Wi-Fi 路由器、接收端裝置與媒體格式而有所不同。',
    '所有串流皆於區域網路點對點傳輸，無需註冊帳號，也不會上傳任何畫面至雲端。',
  ],
  guidesEyebrow: '投屏指南',
  guidesTitle: '各種裝置、電視與設定場景一次掌握。',
  guidesSub: '涵蓋 iPhone 投屏 Windows PC、Mac、智慧電視瀏覽器、DLNA、AirPlay 2 與即時相機教學的完整指南。',
  catAll: '全部指南',
  catMirroring: '螢幕鏡像',
  catTvCast: '智慧電視 & DLNA',
  catCamera: '即時相機 & 媒體',
  catSetup: '設定 & 排錯',
  catCompare: '方案比較',
  guideCountTemplate: '顯示 {shown} / {total} 篇指南',
  guideChecklistTitle: '開始前快速檢查',
  keepReading: '延伸閱讀',
  calloutTitle: '幾秒鐘內，把 iPhone 投上任何大螢幕。',
  calloutDesc: '立即免費下載體驗每日鏡像、即時相機與影音投屏額度，接收端完全免裝 App。',
  pricingEyebrow: '透明定價',
  pricingTitle: '簡單明瞭的 Pro 方案，搭配每日免費額度。',
  numbersTitle: '核心規格一覽',
  numbersDesc: '專為低延遲區域網路串流與硬體視訊編碼打造。',
  numbersItems: [
    { value: '60 FPS', label: '硬體加速 WebRTC 瀏覽器螢幕鏡像' },
    { value: '0 個', label: '電腦或電視瀏覽器完全免裝接收端軟體' },
    { value: '3 合 1', label: 'WebRTC 瀏覽器 + DLNA 電視 + Apple AirPlay 2' },
    { value: '100%', label: '純區域網路 Wi-Fi 傳輸，零雲端中轉' },
  ],
  proTitle: 'AirPlayX Pro',
  proDesc: '每日皆可免費使用基本額度，或升級 Pro 解鎖無限時長高清鏡像、即時相機與影音投屏。',
  planLifetimeName: 'AirPlayX Pro 永久買斷版',
  planLifetimeSub: '一次付費 • 支援家人共享 • 永久解鎖所有專業功能',
  planMonthlyName: 'AirPlayX Pro 月度訂閱',
  planMonthlySub: '含 3 天免費試用 • 可隨時於 Apple 帳號設定取消',
  faqTitle: '常見問題',
  faqs: [
    {
      q: '需要在電腦或智慧電視上安裝接收端 App 嗎？',
      a: '不需要。使用瀏覽器鏡像與即時相機時，AirPlayX 會在 iPhone 本機啟動網頁服務，只需在 Chrome、Safari、Edge 或電視瀏覽器開啟顯示的 IP 或 http://airplayx.local 即可觀看。',
    },
    {
      q: 'WebRTC 瀏覽器鏡像、DLNA 與 AirPlay 2 有什麼差別？',
      a: 'WebRTC 瀏覽器鏡像適合將手機即時畫面或相機低延遲同步到任何瀏覽器；DLNA 適合將本機照片、影片直接推送給相容的智慧電視播放；AirPlay 2 則透過蘋果原生選單投射給 Apple TV 與支援 AirPlay 2 的電視。',
    },
    {
      q: '我的螢幕畫面或影片會上傳到雲端伺服器嗎？',
      a: '不會。AirPlayX 在手機本機運行嵌入式 HTTP 與 WebSocket 信令引擎，所有影音串流僅在您的區域網路 Wi-Fi 內傳輸。',
    },
    {
      q: '免費版與 AirPlayX Pro 有什麼差異？',
      a: '免費版提供首次 10 分鐘鏡像/相機獎勵時長，之後每日免費 5 分鐘、每日 3 次相機快門與 3 次影音投屏；升級 AirPlayX Pro（月訂 $1.99 含 3 天試用，或 $9.99 永久買斷）即可無限使用。',
    },
    {
      q: '為什麼瀏覽器或電視搜尋不到我的 iPhone？',
      a: '請確認兩台裝置連接在同一個 Wi-Fi 路由器（非隔離訪客網路），並已在 iOS「設定」中允許 AirPlayX 存取「區域網路」。',
    },
  ],
  footerTagline: 'iOS 螢幕鏡像、即時相機與電視投屏工具',
  footerPrivacy: '隱私權政策',
  footerTerms: '服務條款',
};

const ZH_CN: UiCopy = {
  ...EN,
  seoTitle: 'AirPlayX — iPhone 手机投屏、实时相机与电视投屏工具',
  seoDescription:
    '接收端无需安装 App，在同一局域网下以最高 60 FPS 将 iPhone/iPad 屏幕镜像到任意浏览器；支持实时相机大屏演示、DLNA 智能电视与 Apple AirPlay 2 影音投射。',
  navGuides: '使用指南',
  navHow: '工作原理',
  navPricing: '价格方案',
  navGetApp: '下载应用',
  heroPill: '100% 局域网 Wi-Fi • 最高 60 FPS WebRTC',
  heroTitle: 'AirPlayX — iPhone 手机投屏与大屏分享',
  heroLead:
    '接收端无需安装任何 App，直接通过 WebRTC 将 iPhone/iPad 画面低延迟镜像到任意浏览器；支持实时相机大屏展示，并可通过 DLNA 和 AirPlay 2 投射本地照片、视频与文件到智能电视。',
  ctaExploreGuides: '浏览 12 篇指南',
  ctaDownloadNow: '前往 App Store 下载 AirPlayX',
  heroChips: ['iOS 16+', '免装接收端', 'DLNA & AirPlay 2', '纯局域网'],
  demoPause: '❚❚ 暂停演示',
  demoPlay: '▶ 播放演示',
  demoSteps: [
    {
      badge: '步骤 1 • 启动本地引擎',
      title: '浏览器免装镜像 (WebRTC)',
      desc: '在 iPhone 或 iPad 打开 AirPlayX 启动服务，内置 HTTP 与 WebSocket 信令服务器直接在手机本地运行。',
      checks: ['无云端中转', '80 / 8080 端口', '仅限局域网'],
    },
    {
      badge: '步骤 2 • 连接任意大屏',
      title: '扫码或访问 airplayx.local',
      desc: '在同一 Wi-Fi 下的 Chrome、Safari、Edge 或智能电视浏览器输入提示 IP 或 http://airplayx.local，无需安装任何接收端 App。',
      checks: ['二维码秒连', 'http://airplayx.local', '电脑、平板与智能电视'],
    },
    {
      badge: '步骤 3 • 60 FPS 与远程画质切换',
      title: '硬件加速低延迟串流',
      desc: '支持最高 60 FPS 屏幕镜像与实时相机直播，还可直接在网页端控制栏实时切换 1080p / 720p / 540p 画质。',
      checks: ['最高 60 FPS', '1080p / 720p / 540p', '实时相机模式'],
    },
    {
      badge: '步骤 4 • 智能电视与影音直投',
      title: 'DLNA、AirPlay 2 与本地媒体',
      desc: '自动扫描局域网内的 DLNA 智能电视，或调用系统 AirPlay 2 菜单，原画直投相册照片、实况照片、4K 视频与本地文件。',
      checks: ['DLNA 自动发现', 'Apple AirPlay 2', '原画无压缩'],
    },
  ],
  howEyebrow: '工作原理',
  howTitle: '四个步骤，将 iPhone 画面投上任意大屏。',
  howSub: '基于 WebRTC、Bonjour、DLNA 与 Apple AirPlay 2 局域网协议打造，画面与音视频数据全程不出您的家庭/办公 Wi-Fi。',
  howSteps: [
    { title: '连接同一 Wi-Fi', desc: '确保您的 iPhone/iPad 与电脑、平板或智能电视连接在同一个局域网路由器下。' },
    { title: '启动镜像或选择媒体', desc: '在 AirPlayX 中启动 WebRTC 屏幕镜像、实时相机，或选择本地相册照片、视频与文件。' },
    { title: '打开浏览器或选择电视', desc: '扫码、在浏览器输入 http://airplayx.local，或从设备列表中点击 DLNA / AirPlay 2 电视。' },
    { title: '网页端远程切换画质', desc: '直接在浏览器控制栏切换 1080p/720p/540p 画质，或在实时相机模式下远程拍照与录像。' },
  ],
  mode1Tag: '模式 1 • WebRTC 浏览器',
  mode1Title: '浏览器屏幕镜像与实时相机',
  mode1Desc: '以最高 60 FPS 将手机屏幕或实时相机串流到 Chrome、Safari、Edge 或智能电视浏览器，电脑与电视端无需安装任何软件。',
  mode2Tag: '模式 2 • DLNA & AirPlay 2',
  mode2Title: '智能电视影音与文件直投',
  mode2Desc: '自动扫描小米、海信、三星、LG、TCL 等 DLNA 智能电视，或使用原生 AirPlay 2 菜单直接播放手机本地照片与 4K 视频。',
  honestyTitle: '开始投屏前的重要说明',
  honestyItems: [
    '手机与接收端设备必须连接在同一局域网 Wi-Fi 下（公共场所的 AP/访客隔离网络会阻断局域网发现）。',
    '内置每日免费体验额度：首次体验赠送 10 分钟镜像/相机时长，后续每日免费 5 分钟、每日 3 次相机快门与每日 3 次影音投屏。',
    '实际帧率、清晰度与播放兼容性取决于您的 Wi-Fi 路由器、接收设备性能及媒体编码格式。',
    '所有传输均在本地局域网内完成，无需注册账号，也不会向云端服务器上传任何屏幕或视频内容。',
  ],
  guidesEyebrow: '投屏指南',
  guidesTitle: '各类设备、电视与使用场景全解析。',
  guidesSub: '涵盖 iPhone 投屏 Windows 电脑、Mac、智能电视浏览器、DLNA、AirPlay 2 与实时相机教学的完整指南。',
  catAll: '全部指南',
  catMirroring: '屏幕镜像',
  catTvCast: '智能电视 & DLNA',
  catCamera: '实时相机 & 媒体',
  catSetup: '设置 & 排查',
  catCompare: '对比评测',
  guideCountTemplate: '当前显示 {shown} / {total} 篇指南',
  guideChecklistTitle: '开始前快速检查清单',
  keepReading: '继续阅读',
  calloutTitle: '几秒钟内，把 iPhone 投上任意大屏。',
  calloutDesc: '立即免费下载体验每日镜像、实时相机与影音投屏额度，接收端完全免装 App。',
  pricingEyebrow: '透明定价',
  pricingTitle: '简洁的 Pro 方案，搭配每日免费体验额度。',
  numbersTitle: '核心指标一览',
  numbersDesc: '专为低延迟局域网串流与硬件视频编码而设计。',
  numbersItems: [
    { value: '60 FPS', label: '硬件加速 WebRTC 浏览器屏幕镜像' },
    { value: '0 个', label: '电脑或智能电视浏览器免装任何接收端软件' },
    { value: '3 合 1', label: 'WebRTC 浏览器 + DLNA 电视 + Apple AirPlay 2' },
    { value: '100%', label: '纯局域网 Wi-Fi 传输，零云端中转' },
  ],
  proTitle: 'AirPlayX Pro',
  proDesc: '每日均可免费体验基础额度，升级 Pro 即可解锁不限时长高清镜像、实时相机与影音投屏。',
  planLifetimeName: 'AirPlayX Pro 永久买断版',
  planLifetimeSub: '一次购买 • 支持家人共享 • 永久解锁全部 Pro 功能',
  planMonthlyName: 'AirPlayX Pro 月度会员',
  planMonthlySub: '含 3 天免费试用 • 可随时在 Apple 账户设置中取消',
  faqTitle: '常见问题',
  faqs: [
    {
      q: '需要在电脑或智能电视上安装接收端软件吗？',
      a: '不需要。使用浏览器屏幕镜像与实时相机时，AirPlayX 会在 iPhone 本地启动微型网页服务，只需在 Chrome、Safari、Edge 或电视浏览器打开显示的 IP 或 http://airplayx.local 即可观看。',
    },
    {
      q: 'WebRTC 浏览器镜像、DLNA 和 AirPlay 2 有什么区别？',
      a: 'WebRTC 浏览器镜像适合将手机实时屏幕或相机画面低延迟同步到任意浏览器；DLNA 适合把本地照片、视频直接推送给兼容的智能电视播放；AirPlay 2 则通过苹果原生系统选择器投射到 Apple TV 及支持 AirPlay 2 的设备。',
    },
    {
      q: '我的手机画面或视频会上传到云端服务器吗？',
      a: '不会。AirPlayX 在手机本地运行嵌入式 HTTP 与 WebSocket 信令引擎，所有音视频流严格限定在您的局域网 Wi-Fi 内点对点传输。',
    },
    {
      q: '免费版和 AirPlayX Pro 有什么区别？',
      a: '免费版包含首次 10 分钟镜像/相机体验时长，后续每日免费 5 分钟、每日 3 次实时相机快门和 3 次影音/文件投屏；升级 AirPlayX Pro（月度订阅 $1.99 含 3 天试用，或 $9.99 永久买断）即可解除次数与时长限制。',
    },
    {
      q: '为什么浏览器或电视找不到我的 iPhone？',
      a: '请确保两台设备连接在同一个 Wi-Fi 路由器（非开启了 AP 隔离的访客网络），并已在 iOS「设置」中允许 AirPlayX 访问「本地网络」。',
    },
  ],
  footerTagline: 'iOS 手机屏幕镜像、实时相机与电视投屏工具',
  footerPrivacy: '隐私政策',
  footerTerms: '服务条款',
};

const UI_COPY: Record<LocaleCode, UiCopy> = {
  en: EN,
  ja: JA,
  ko: KO,
  es: ES,
  de: DE,
  fr: FR,
  'pt-br': PT_BR,
  'zh-tw': ZH_TW,
  'zh-cn': ZH_CN,
};

export function getUiCopy(code: LocaleCode): UiCopy {
  return UI_COPY[code] ?? EN;
}
