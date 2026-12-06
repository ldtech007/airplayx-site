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
  catCamera: string;
  catMedia: string;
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
  seoTitle: 'Screen Mirroring: Browser Cast (AirPlayX) — Mirror iPhone to Any Browser',
  seoDescription:
    'Share your iPhone or iPad screen, live camera, photos, Live Photos, videos, and files directly to any compatible browser (Chrome, Safari, Edge, TV browser) on local Wi-Fi — zero receiver app needed.',
  navGuides: 'Guides',
  navHow: 'How it works',
  navPricing: 'Pricing',
  navGetApp: 'Get the app',
  heroPill: '100% Local Wi-Fi • No Receiver App Needed',
  heroTitle: 'Screen Mirroring: Browser Cast — iPhone to any browser',
  heroLead:
    'Share your iPhone or iPad screen, live camera with remote shutter, photos, videos, and PDFs directly to any compatible browser on your TV, Mac, Windows PC, or tablet — zero receiver app to install.',
  ctaAppStoreSmall: 'Download on the',
  ctaExploreGuides: 'Browse 12 guides',
  ctaDownloadNow: 'Get on App Store',
  heroChips: ['iOS 16+', 'No Receiver App', 'Up to 3 Browsers', '30 Languages'],
  demoAriaLabel: 'Screen Mirroring: Browser Cast 4-step workflow preview',
  demoPause: '❚❚ Pause demo',
  demoPlay: '▶ Play demo',
  demoSteps: [
    {
      badge: 'Step 1 • Connect Same Wi-Fi',
      title: 'Zero-Client Browser Receiver',
      desc: 'Connect your iPhone and receiving device (TV, PC, Mac, iPad, or phone) to the same Wi-Fi. Open the app and start your local browser session.',
      checks: ['No Receiver App', 'Local Wi-Fi Only', 'No Cloud Relay'],
    },
    {
      badge: 'Step 2 • Scan QR or Open URL',
      title: 'Open in Chrome, Safari, Edge or TV',
      desc: 'Scan the QR code shown in the app or type the local address (or http://airplayx.local) in any compatible browser. Up to 3 browsers can watch at once.',
      checks: ['QR Code Scan', 'http://airplayx.local', 'Multi-Browser (≤3)'],
    },
    {
      badge: 'Step 3 • Mirror or Live Camera',
      title: 'Screen Mirroring & Remote Shutter',
      desc: 'Mirror your screen at up to 60 FPS with 1080p/720p/540p switching, or preview your live camera in another browser and snap portraits or group photos remotely.',
      checks: ['Up to 60 FPS', '1080p / 720p / 540p', 'Remote Camera Shutter'],
    },
    {
      badge: 'Step 4 • Cast Photos, Videos & Files',
      title: 'Photos, Live Photos, Videos & PDFs',
      desc: 'Cast album photos, Live Photos, local videos, PDFs, and presentations straight to the browser for family sharing, meetings, and classroom teaching.',
      checks: ['Photos & Live Photos', 'Local Videos', 'PDFs & Documents'],
    },
  ],
  howEyebrow: 'How it works',
  howTitle: 'Three steps from iPhone to any browser screen.',
  howSub:
    'Built around local Wi-Fi browser casting — open a compatible browser on any TV, computer, iPad, or phone with nothing to install on the receiver.',
  howSteps: [
    {
      title: 'Connect to the same Wi-Fi',
      desc: 'Connect your casting iPhone/iPad and your receiving TV, PC, Mac, or tablet to the same local Wi-Fi network.',
    },
    {
      title: 'Scan QR or enter address',
      desc: 'Open Chrome, Safari, Edge, or your TV browser and scan the in-app QR code or enter the shown local web address.',
    },
    {
      title: 'Pick Screen, Camera, Photos or Files',
      desc: 'Choose Screen Mirroring, Live Camera, Photos, or Files in the app and view immediately across up to 3 browsers at once.',
    },
    {
      title: 'Remote shutter & quality control',
      desc: 'Control the camera shutter remotely from the browser for group photos, or switch 1080p/720p/540p mirroring quality on the fly.',
    },
  ],
  mode1Tag: 'Mode 1 • Live Screen & Camera',
  mode1Title: 'Browser Screen Mirroring & Remote Camera',
  mode1Desc:
    'Mirror your iPhone screen to Chrome, Safari, Edge, or a TV browser at up to 60 FPS, or mount your phone and use another browser to preview the live camera and trigger the shutter remotely.',
  mode2Tag: 'Mode 2 • Media & Documents',
  mode2Title: 'Photos, Live Photos, Videos & PDF Files',
  mode2Desc:
    'Share album photos, Live Photos, local videos, PDFs, and presentations wirelessly to a bigger browser screen for family moments, meetings, and teaching.',
  honestyTitle: 'What to know before you cast',
  honestyItems: [
    'Receivers must have a compatible modern browser (recent Chrome, Safari, Edge, or compatible Smart TV browser) on the same local Wi-Fi.',
    'Multiple browsers can receive the same stream simultaneously (we recommend no more than 3 simultaneous browsers for best smoothness).',
    'Free daily allowance is included: 10-minute first-time mirroring/camera bonus, 5 minutes/day after, 3 camera shots/day, and 3 media/file casts/day.',
    'Performance, frame rate, and playback depend on your devices, browser, Wi-Fi router, and file format.',
  ],
  guidesEyebrow: 'Browser Cast Guides',
  guidesTitle: 'Every device, browser, and use case — explained.',
  guidesSub:
    'Step-by-step guides for browser screen mirroring, live camera remote shutter, photos, Live Photos, videos, and PDFs.',
  catAll: 'All Guides',
  catMirroring: 'Screen Mirroring',
  catCamera: 'Live Camera',
  catMedia: 'Photos & Files',
  catSetup: 'Setup & Tips',
  catCompare: 'Compare',
  guideCountTemplate: 'Showing {shown} of {total} guides',
  guideChecklistTitle: 'Quick checklist before you start',
  keepReading: 'Keep reading',
  calloutTitle: 'Cast your iPhone to any browser in seconds.',
  calloutDesc:
    'Download Screen Mirroring: Browser Cast (AirPlayX) free — no receiver app required on your TV, Mac, or PC.',
  pricingEyebrow: 'Transparent Pricing',
  pricingTitle: 'Simple plans, plus a free daily allowance.',
  numbersTitle: 'By the numbers',
  numbersDesc:
    'Designed for effortless browser casting over local Wi-Fi with zero receiver software.',
  numbersItems: [
    { value: '0 Apps', label: 'No receiver app needed on TV, PC, Mac, or iPad' },
    { value: 'Up to 3', label: 'Simultaneous browser receivers recommended per session' },
    { value: '4 Modes', label: 'Screen Mirroring, Live Camera, Photos/Videos & Files/PDFs' },
    { value: '30 Langs', label: 'Built-in localization with automatic system language detection' },
  ],
  proTitle: 'Pro Membership',
  proDesc:
    'Start free every day, or unlock unlimited mirroring, live camera, and media/file casting with Pro.',
  planLifetimeName: 'Pro Lifetime (One-Time)',
  planLifetimeSub: 'One-time purchase • Family Shareable • Permanent unlock',
  planMonthlyName: 'Pro Monthly',
  planMonthlySub: 'Flexible monthly plan • Includes 3-day free trial • Cancel anytime',
  faqTitle: 'Frequently asked questions',
  faqs: [
    {
      q: 'Do I need to install an app on my TV, Windows PC, Mac, or iPad?',
      a: 'No. Screen Mirroring: Browser Cast works entirely through a compatible web browser (such as recent Chrome, Safari, Edge, or a compatible Smart TV browser) on the same local Wi-Fi.',
    },
    {
      q: 'Does it use DLNA or Apple AirPlay?',
      a: 'No. It casts exclusively to compatible web browsers over your local Wi-Fi network, which means it works across Windows, macOS, iPadOS, Android, and Smart TVs with a browser without needing AirPlay or DLNA.',
    },
    {
      q: 'How does Live Camera & Remote Shutter work?',
      a: 'Mount your iPhone, open the local browser address on your iPad, laptop, or another phone to preview the live camera view, and tap the shutter remotely — perfect for framing portraits, group photos, or solo shots.',
    },
    {
      q: 'Can multiple people watch in their browsers at the same time?',
      a: 'Yes! Multiple browsers on the same Wi-Fi can open the same address simultaneously. We recommend no more than 3 simultaneous browsers for optimal performance.',
    },
    {
      q: 'What is included in the free version vs Pro?',
      a: 'The free version includes daily usage allowances (10-minute first-time mirroring/camera bonus, 5 minutes/day after, 3 camera shots/day, and 3 media/file casts/day). Pro ($1.99/month with 3-day trial, or $9.99 one-time lifetime) removes these limits.',
    },
  ],
  footerTagline: 'Screen Mirroring: Browser Cast for iOS',
  footerPrivacy: 'Privacy Policy',
  footerTerms: 'Terms of Use',
  footerDownload: 'App Store',
};

const JA: UiCopy = {
  ...EN,
  seoTitle: 'Screen Mirroring: Browser Cast (AirPlayX) — ブラウザへiPhone画面をミラーリング',
  seoDescription:
    '受信アプリ不要！同じWi-Fi内のChrome・Safari・Edgeやテレビブラウザへ、iPhone/iPadの画面・ライブカメラ・写真・Live Photo・動画・PDFを直接キャスト。',
  navGuides: 'ガイド',
  navHow: '使い方',
  navPricing: '料金',
  navGetApp: 'アプリを入手',
  heroPill: '100% ローカルWi-Fi • 受信アプリ不要',
  heroTitle: 'Screen Mirroring: Browser Cast — あらゆるブラウザへ投映',
  heroLead:
    'テレビ・Windows PC・Mac・iPadのブラウザを開くだけ。受信側のアプリ導入なしで、iPhoneの画面ミラーリング、遠隔シャッター付きライブカメラ、写真・動画・PDF共有がすぐ使えます。',
  ctaExploreGuides: '12のガイドを見る',
  ctaDownloadNow: 'App Storeで入手',
  heroChips: ['iOS 16+', '受信アプリ不要', '最大3ブラウザ同時', '30言語対応'],
  demoPause: '❚❚ 一時停止',
  demoPlay: '▶ 再生',
  howEyebrow: '使い方',
  howTitle: 'iPhoneからブラウザ画面まで3ステップ。',
  howSub: 'ローカルWi-Fi上の互換ブラウザだけで完結。テレビやPCに受信ソフトを入れる必要はありません。',
  mode1Tag: 'モード1 • 画面＆ライブカメラ',
  mode1Title: 'ブラウザ画面ミラーリング＆遠隔カメラ',
  mode1Desc: '最大60FPSで画面をブラウザに共有。さらに離れた場所のiPhoneカメラを別端末のブラウザでプレビューしながら遠隔シャッターが切れます。',
  mode2Tag: 'モード2 • 写真・動画・ファイル',
  mode2Title: '写真・Live Photo・動画・PDF資料の共有',
  mode2Desc: 'アルバムの写真やLive Photo、ローカル動画、PDFやプレゼン資料を大画面ブラウザへワイヤレス送信。家族の団らんや会議・授業に最適です。',
  guidesEyebrow: 'ブラウザキャストガイド',
  guidesTitle: 'あらゆる端末・ブラウザ・活用シーンを解説。',
  catAll: 'すべて',
  catMirroring: '画面ミラーリング',
  catCamera: 'ライブカメラ',
  catMedia: '写真・ファイル',
  catSetup: '設定・コツ',
  catCompare: '比較',
  guideCountTemplate: '{total}件中 {shown}件を表示',
  guideChecklistTitle: '開始前チェックリスト',
  keepReading: '関連ガイド',
  calloutTitle: '数秒でiPhoneをあらゆるブラウザ画面へ。',
  calloutDesc: '受信アプリは一切不要。毎日の無料枠ですぐにお試しいただけます。',
  pricingEyebrow: '明朗な料金',
  pricingTitle: 'シンプルなプランと毎日の無料枠。',
  numbersTitle: '特徴まとめ',
  numbersDesc: '受信ソフト不要のローカルWi-Fiブラウザキャスト設計。',
  proTitle: 'Pro メンバーシップ',
  proDesc: '毎日無料で試せるほか、Proで無制限のミラーリング・カメラ・メディア共有を解放できます。',
  planLifetimeName: 'Pro 買い切り版',
  planLifetimeSub: '1回限りの購入 • ファミリー共有対応 • 永久アンロック',
  planMonthlyName: 'Pro 月額プラン',
  planMonthlySub: '柔軟な月額プラン • 3日間無料トライアル付き • いつでも解約可能',
  faqTitle: 'よくある質問',
  footerTagline: 'iOS向けブラウザ画面ミラーリング・キャスト',
  footerPrivacy: 'プライバシーポリシー',
  footerTerms: '利用規約',
};

const KO: UiCopy = {
  ...EN,
  seoTitle: 'Screen Mirroring: Browser Cast (AirPlayX) — 모든 브라우저로 iPhone 화면 미러링',
  seoDescription:
    '수신 앱 설치 없이 같은 Wi-Fi의 Chrome·Safari·Edge 및 TV 브라우저로 iPhone/iPad 화면, 라이브 카메라, 사진, 동영상, PDF 파일을 바로 캐스트하세요.',
  navGuides: '가이드',
  navHow: '사용 방법',
  navPricing: '요금',
  navGetApp: '앱 받기',
  heroPill: '100% 로컬 Wi-Fi • 수신 앱 불필요',
  heroTitle: 'Screen Mirroring: Browser Cast — 브라우저로 바로 미러링',
  heroLead:
    'TV, Windows PC, Mac, iPad 브라우저만 열면 끝! 별도 수신 앱 없이 iPhone 화면 미러링, 원격 셔터 라이브 카메라, 사진·동영상·PDF 파일 공유를 이용할 수 있습니다.',
  ctaExploreGuides: '가이드 12개 보기',
  ctaDownloadNow: 'App Store에서 받기',
  heroChips: ['iOS 16+', '수신 앱 불필요', '최대 3개 브라우저', '30개 언어 지원'],
  demoPause: '❚❚ 일시정지',
  demoPlay: '▶ 재생',
  howEyebrow: '사용 방법',
  howTitle: 'iPhone에서 브라우저 화면까지 3단계.',
  guidesEyebrow: '브라우저 캐스트 가이드',
  guidesTitle: '모든 기기, 브라우저 및 활용법 안내.',
  catAll: '전체',
  catMirroring: '화면 미러링',
  catCamera: '라이브 카메라',
  catMedia: '사진 & 파일',
  catSetup: '설정 & 팁',
  catCompare: '비교',
  guideCountTemplate: '전체 {total}개 중 {shown}개 표시',
  guideChecklistTitle: '시작 전 체크리스트',
  keepReading: '관련 가이드',
  pricingEyebrow: '투명한 요금',
  pricingTitle: '간단한 플랜과 매일 제공되는 무료 체험.',
  planLifetimeName: 'Pro 평생 소장 (일시불)',
  planLifetimeSub: '1회 결제 • 가족 공유 가능 • 영구 잠금 해제',
  planMonthlyName: 'Pro 월간 구독',
  planMonthlySub: '유연한 월간 플랜 • 3일 무료 체험 포함 • 언제든 해지',
  faqTitle: '자주 묻는 질문',
  footerTagline: 'iOS용 브라우저 화면 미러링 & 캐스트',
  footerPrivacy: '개인정보 처리방침',
  footerTerms: '이용약관',
};

const ES: UiCopy = {
  ...EN,
  seoTitle: 'Screen Mirroring: Browser Cast (AirPlayX) — Duplica tu iPhone en cualquier navegador',
  seoDescription:
    'Comparte la pantalla de tu iPhone o iPad, cámara en vivo, fotos, videos y PDFs en cualquier navegador compatible (Chrome, Safari, Edge o TV) bajo el mismo Wi-Fi, sin instalar apps receptoras.',
  navGuides: 'Guías',
  navHow: 'Cómo funciona',
  navPricing: 'Precios',
  navGetApp: 'Descargar',
  heroPill: '100% Wi-Fi Local • Sin App Receptora',
  heroTitle: 'Screen Mirroring: Browser Cast — del iPhone al navegador',
  heroLead:
    'Usa cualquier TV, PC Windows, Mac o iPad abriendo su navegador en el mismo Wi-Fi. Comparte pantalla, cámara en vivo con obturador remoto, fotos, videos y archivos PDF sin instalar nada.',
  ctaExploreGuides: 'Ver 12 guías',
  ctaDownloadNow: 'Obtener en App Store',
  heroChips: ['iOS 16+', 'Sin App Receptora', 'Hasta 3 Navegadores', '30 Idiomas'],
  demoPause: '❚❚ Pausar demo',
  demoPlay: '▶ Reproducir demo',
  howEyebrow: 'Cómo funciona',
  howTitle: 'Tres pasos del iPhone a cualquier navegador.',
  guidesEyebrow: 'Guías de Browser Cast',
  guidesTitle: 'Cada dispositivo, navegador y uso explicado.',
  catAll: 'Todas',
  catMirroring: 'Duplicar Pantalla',
  catCamera: 'Cámara en Vivo',
  catMedia: 'Fotos y Archivos',
  catSetup: 'Configuración',
  catCompare: 'Comparar',
  guideCountTemplate: 'Mostrando {shown} de {total} guías',
  guideChecklistTitle: 'Lista rápida antes de empezar',
  keepReading: 'Seguir leyendo',
  pricingEyebrow: 'Precios transparentes',
  pricingTitle: 'Planes simples y uso diario gratuito.',
  planLifetimeName: 'Pro Vitalicio',
  planLifetimeSub: 'Pago único • Compartir en familia • Desbloqueo permanente',
  planMonthlyName: 'Pro Mensual',
  planMonthlySub: 'Plan flexible mensual • 3 días de prueba gratis • Cancela cuando quieras',
  faqTitle: 'Preguntas frecuentes',
  footerPrivacy: 'Privacidad',
  footerTerms: 'Términos de uso',
};

const DE: UiCopy = {
  ...EN,
  seoTitle: 'Screen Mirroring: Browser Cast (AirPlayX) — iPhone in jeden Browser spiegeln',
  seoDescription:
    'Teile iPhone- oder iPad-Bildschirm, Live-Kamera, Fotos, Videos und PDFs direkt in jeden kompatiblen Browser (Chrome, Safari, Edge, TV-Browser) im selben WLAN — ohne Empfänger-App.',
  navGuides: 'Anleitungen',
  navHow: 'So funktioniert’s',
  navPricing: 'Preise',
  navGetApp: 'App laden',
  heroPill: '100% Lokales WLAN • Keine Empfänger-App',
  heroTitle: 'Screen Mirroring: Browser Cast — iPhone in jeden Browser',
  heroLead:
    'Öffne einfach den Browser auf TV, Windows-PC, Mac oder iPad im selben WLAN. Spiegle deinen Bildschirm, nutze die Live-Kamera mit Fernauslöser und teile Fotos, Videos oder PDFs ganz ohne Zusatz-App.',
  ctaExploreGuides: '12 Anleitungen ansehen',
  ctaDownloadNow: 'Im App Store laden',
  heroChips: ['iOS 16+', 'Keine Empfänger-App', 'Bis zu 3 Browser', '30 Sprachen'],
  demoPause: '❚❚ Demo pausieren',
  demoPlay: '▶ Demo abspielen',
  howEyebrow: 'So funktioniert’s',
  howTitle: 'In drei Schritten vom iPhone in jeden Browser.',
  guidesEyebrow: 'Anleitungen',
  guidesTitle: 'Jedes Gerät, jeder Browser und jedes Szenario erklärt.',
  catAll: 'Alle',
  catMirroring: 'Bildschirmspiegelung',
  catCamera: 'Live-Kamera',
  catMedia: 'Fotos & Dateien',
  catSetup: 'Einrichtung & Tipps',
  catCompare: 'Vergleich',
  guideCountTemplate: '{shown} von {total} Anleitungen angezeigt',
  guideChecklistTitle: 'Kurze Checkliste vor dem Start',
  keepReading: 'Weiterlesen',
  pricingEyebrow: 'Transparente Preise',
  pricingTitle: 'Klare Tarife plus tägliches Freikontingent.',
  planLifetimeName: 'Pro Lifetime (Einmalkauf)',
  planLifetimeSub: 'Einmalzahlung • Familienfreigabe • Dauerhaft freigeschaltet',
  planMonthlyName: 'Pro Monatlich',
  planMonthlySub: 'Flexibles Monatsabo • Inkl. 3 Tage gratis testen • Jederzeit kündbar',
  faqTitle: 'Häufige Fragen',
  footerPrivacy: 'Datenschutz',
  footerTerms: 'Nutzungsbedingungen',
};

const FR: UiCopy = {
  ...EN,
  seoTitle: 'Screen Mirroring: Browser Cast (AirPlayX) — iPhone vers tout navigateur',
  seoDescription:
    'Partagez l’écran de votre iPhone ou iPad, la caméra en direct, vos photos, vidéos et PDF vers n’importe quel navigateur compatible (Chrome, Safari, Edge, TV) sur le même Wi-Fi, sans app réceptrice.',
  navGuides: 'Guides',
  navHow: 'Fonctionnement',
  navPricing: 'Tarifs',
  navGetApp: 'Télécharger',
  heroPill: '100% Wi-Fi Local • Sans App Réceptrice',
  heroTitle: 'Screen Mirroring: Browser Cast — vers tout navigateur',
  heroLead:
    'Ouvrez simplement le navigateur de votre TV, PC Windows, Mac ou iPad sur le même Wi-Fi. Partagez écran, caméra en direct avec déclencheur à distance, photos, vidéos et PDF sans rien installer.',
  ctaExploreGuides: 'Voir les 12 guides',
  ctaDownloadNow: 'Télécharger sur l’App Store',
  heroChips: ['iOS 16+', 'Sans App Réceptrice', 'Jusqu’à 3 Navigateurs', '30 Langues'],
  demoPause: '❚❚ Mettre en pause',
  demoPlay: '▶ Lire la démo',
  howEyebrow: 'Fonctionnement',
  howTitle: 'Trois étapes de l’iPhone à n’importe quel navigateur.',
  guidesEyebrow: 'Guides',
  guidesTitle: 'Chaque appareil, navigateur et usage expliqués.',
  catAll: 'Tous',
  catMirroring: 'Recopie d’écran',
  catCamera: 'Caméra en direct',
  catMedia: 'Photos & Fichiers',
  catSetup: 'Configuration',
  catCompare: 'Comparer',
  guideCountTemplate: '{shown} guides sur {total} affichés',
  guideChecklistTitle: 'Vérification rapide avant de commencer',
  keepReading: 'À lire ensuite',
  pricingEyebrow: 'Tarifs transparents',
  pricingTitle: 'Des offres simples et un quota gratuit chaque jour.',
  planLifetimeName: 'Pro À Vie',
  planLifetimeSub: 'Achat unique • Partage familial • Accès permanent',
  planMonthlyName: 'Pro Mensuel',
  planMonthlySub: 'Abonnement flexible • Essai gratuit de 3 jours • Annulable à tout moment',
  faqTitle: 'Questions fréquentes',
  footerPrivacy: 'Confidentialité',
  footerTerms: 'Conditions d’utilisation',
};

const PT_BR: UiCopy = {
  ...EN,
  seoTitle: 'Screen Mirroring: Browser Cast (AirPlayX) — Espelhe o iPhone em qualquer navegador',
  seoDescription:
    'Compartilhe a tela do iPhone ou iPad, câmera ao vivo, fotos, vídeos e PDFs diretamente em qualquer navegador compatível (Chrome, Safari, Edge ou TV) no mesmo Wi-Fi, sem instalar app receptor.',
  navGuides: 'Guias',
  navHow: 'Como funciona',
  navPricing: 'Preços',
  navGetApp: 'Baixar app',
  heroPill: '100% Wi-Fi Local • Sem App Receptor',
  heroTitle: 'Screen Mirroring: Browser Cast — do iPhone para qualquer navegador',
  heroLead:
    'Abra o navegador da sua TV, PC Windows, Mac ou iPad no mesmo Wi-Fi. Compartilhe tela, câmera ao vivo com disparo remoto, fotos, vídeos e PDFs sem instalar nenhum aplicativo receptor.',
  ctaExploreGuides: 'Ver 12 guias',
  ctaDownloadNow: 'Baixar na App Store',
  heroChips: ['iOS 16+', 'Sem App Receptor', 'Até 3 Navegadores', '30 Idiomas'],
  demoPause: '❚❚ Pausar demo',
  demoPlay: '▶ Reproduzir demo',
  howEyebrow: 'Como funciona',
  howTitle: 'Três passos do iPhone para qualquer navegador.',
  guidesEyebrow: 'Guias',
  guidesTitle: 'Cada dispositivo, navegador e uso explicado.',
  catAll: 'Todos',
  catMirroring: 'Espelhamento',
  catCamera: 'Câmera ao Vivo',
  catMedia: 'Fotos e Arquivos',
  catSetup: 'Configuração',
  catCompare: 'Comparar',
  guideCountTemplate: 'Mostrando {shown} de {total} guias',
  guideChecklistTitle: 'Checklist rápido antes de começar',
  keepReading: 'Continue lendo',
  pricingEyebrow: 'Preços transparentes',
  pricingTitle: 'Planos simples e cota gratuita todos os dias.',
  planLifetimeName: 'Pro Vitalício',
  planLifetimeSub: 'Compra única • Compartilhamento Familiar • Acesso permanente',
  planMonthlyName: 'Pro Mensal',
  planMonthlySub: 'Plano mensal flexível • 3 dias grátis • Cancele quando quiser',
  faqTitle: 'Perguntas frequentes',
  footerPrivacy: 'Privacidade',
  footerTerms: 'Termos de Uso',
};

const ZH_TW: UiCopy = {
  ...EN,
  seoTitle: '投屏了么 (AirPlayX) — 瀏覽器免裝 App 的 iPhone 螢幕鏡像與投影工具',
  seoDescription:
    '接收端免安裝任何 App，有瀏覽器就能投！在同一 Wi-Fi 下將 iPhone/iPad 的螢幕、即時相機（支援遠端遙控拍照）、相簿照片、Live Photo、影片與 PDF 檔案直接分享到電視、電腦或平板瀏覽器。',
  navGuides: '使用指南',
  navHow: '運作方式',
  navPricing: '方案價格',
  navGetApp: '下載 App',
  heroPill: '100% 區域網路 Wi-Fi • 接收端免裝 App，有瀏覽器就能投',
  heroTitle: '投屏了么 (AirPlayX) — 透過瀏覽器分享手機螢幕與媒體',
  heroLead:
    '電視、Windows 電腦、Mac、iPad 或另一支手機只需開啟瀏覽器即可觀看，接收端免裝任何客戶端。支援螢幕鏡像、即時相機遠端遙控拍照、相簿照片、Live Photo、影片與 PDF 文件無線分享。',
  ctaExploreGuides: '瀏覽 12 篇指南',
  ctaDownloadNow: '前往 App Store 下載',
  heroChips: ['iOS 16+', '免裝接收端', '最多 3 個瀏覽器同時看', '支援 30 種語言'],
  demoPause: '❚❚ 暫停示範',
  demoPlay: '▶ 播放示範',
  demoSteps: [
    {
      badge: '步驟 1 • 連線同一 Wi-Fi',
      title: '接收端免裝 App，有瀏覽器就能投',
      desc: '將投屏 iPhone 與電視、電腦、iPad 或另一支手機連上同一個 Wi-Fi，開啟 App 啟動本機瀏覽器投影服務。',
      checks: ['無需接收端 App', '僅限區域網路', '無雲端中轉'],
    },
    {
      badge: '步驟 2 • 掃碼或輸入網址',
      title: 'Chrome、Safari、Edge 或電視瀏覽器開啟',
      desc: '用接收裝置掃描 App 內 QR Code，或在瀏覽器輸入提示網址（或 http://airplayx.local）。支援多個瀏覽器同時接收（建議不超過 3 個）。',
      checks: ['QR Code 秒連', 'http://airplayx.local', '支援多瀏覽器 (≤3)'],
    },
    {
      badge: '步驟 3 • 螢幕鏡像與即時相機',
      title: '最高 60 FPS 鏡像與遠端遙控拍照',
      desc: '以最高 60 FPS 同步手機畫面並可遠端切換 1080p/720p/540p，或將手機架在遠處，從瀏覽器預覽鏡頭並遠端按下快門拍合照或人像。',
      checks: ['最高 60 FPS', '1080p / 720p / 540p', '遠端遙控快門'],
    },
    {
      badge: '步驟 4 • 投射照片、影片與檔案',
      title: '相簿照片、Live Photo、影片與 PDF 文件',
      desc: '一鍵把相簿照片、實況照片、本機影片、PDF 與簡報投上瀏覽器大螢幕，滿足家庭分享、會議簡報與課堂教學。',
      checks: ['照片與實況照片', '本機影片直投', 'PDF 與簡報文件'],
    },
  ],
  howEyebrow: '運作方式',
  howTitle: '三個步驟，從 iPhone 投上任何瀏覽器大螢幕。',
  howSub: '專為純瀏覽器區域網路投影設計，不依賴接收端軟體，打開相容瀏覽器即可立即觀看。',
  howSteps: [
    { title: '連上同一個 Wi-Fi', desc: '將投屏手機與接收端（電視、Windows/Mac 電腦、iPad 或手機）連到同一個區域網路。' },
    { title: '掃碼或輸入網址', desc: '在接收端的 Chrome、Safari、Edge 或電視瀏覽器掃描 App 內二維碼，或輸入頁面顯示的網址。' },
    { title: '選擇螢幕、相機、相簿或檔案', desc: '在 App 中選擇「螢幕鏡像」、「即時相機」、「相簿」或「檔案」，支援最多 3 個瀏覽器同時觀看。' },
    { title: '遠端快門與即時畫質切換', desc: '在瀏覽器端遠端按下快門拍照，或即時切換 1080p / 720p / 540p 鏡像畫質。' },
  ],
  mode1Tag: '模式 1 • 螢幕與即時相機',
  mode1Title: '瀏覽器螢幕鏡像與遠端遙控拍照',
  mode1Desc: '將手機畫面即時鏡像到電腦或電視瀏覽器；也可把手機架好，在手邊的 iPad 或電腦瀏覽器即時預覽構圖並遠端按下快門。',
  mode2Tag: '模式 2 • 相簿與檔案文件',
  mode2Title: '相簿照片、Live Photo、影片與 PDF 文件',
  mode2Desc: '將相簿照片、實況照片、本機影片、PDF 與簡報無線投上瀏覽器大螢幕，家庭重溫或會議教學都更直覺。',
  honestyTitle: '開始投屏前的重要說明',
  honestyItems: [
    '僅透過相容的現代瀏覽器接收（推薦較新版本的 Chrome、Safari、Edge 或具備相容瀏覽器的智慧電視），不支援 DLNA 或 Apple AirPlay。',
    '支援多個瀏覽器同時接收同一畫面（為確保流暢度，建議同時連線不超過 3 個瀏覽器）。',
    '內建每日免費額度：首次體驗贈送 10 分鐘鏡像/相機時長，之後每日免費 5 分鐘、每日 3 次相機快門與每日 3 次影音/檔案投屏。',
    '實際流暢度與相容性取決於您的裝置、瀏覽器版本、Wi-Fi 網路環境與檔案格式。',
  ],
  guidesEyebrow: '瀏覽器投屏指南',
  guidesTitle: '各種裝置、瀏覽器與使用場景完整解析。',
  guidesSub: '涵蓋電腦/電視瀏覽器螢幕鏡像、即時相機遠端遙控拍照、相簿影片與 PDF 文件分享的實用指南。',
  catAll: '全部指南',
  catMirroring: '螢幕鏡像',
  catCamera: '即時相機',
  catMedia: '相簿 & 檔案',
  catSetup: '設定 & 技巧',
  catCompare: '方案比較',
  guideCountTemplate: '顯示 {shown} / {total} 篇指南',
  guideChecklistTitle: '開始前快速檢查',
  keepReading: '延伸閱讀',
  calloutTitle: '幾秒鐘內，把 iPhone 投上任何瀏覽器大螢幕。',
  calloutDesc: '立即免費下載體驗，電視、Mac、PC 瀏覽器打開就能看，免裝任何接收端 App。',
  pricingEyebrow: '透明定價',
  pricingTitle: '簡單明瞭的 Pro 方案，搭配每日免費額度。',
  numbersTitle: '核心規格一覽',
  numbersDesc: '專為純瀏覽器區域網路投影打造的輕量高效體驗。',
  numbersItems: [
    { value: '0 個', label: '電視、PC、Mac 或 iPad 瀏覽器完全免裝接收端 App' },
    { value: '最多 3 個', label: '支援多個瀏覽器同時觀看同一畫面（建議不超過 3 個）' },
    { value: '4 大模式', label: '螢幕鏡像、即時相機遠端拍照、相簿影音、PDF 檔案' },
    { value: '30 種語言', label: '內建 30 種語言切換與自動跟隨系統語言' },
  ],
  proTitle: 'Pro 會員方案',
  proDesc: '每日皆可免費使用基本額度，或升級 Pro 解鎖無限時長高清鏡像、即時相機與影音檔案投屏。',
  planLifetimeName: 'Pro 永久買斷版',
  planLifetimeSub: '一次付費 • 支援家人共享 • 永久解鎖所有專業功能',
  planMonthlyName: 'Pro 月度訂閱',
  planMonthlySub: '彈性月度方案 • 含 3 天免費試用 • 可隨時取消',
  faqTitle: '常見問題',
  faqs: [
    {
      q: '需要在電視、Windows 電腦、Mac 或 iPad 上安裝接收端 App 嗎？',
      a: '不需要。只要在同一 Wi-Fi 下開啟相容瀏覽器（Chrome、Safari、Edge 或電視內建瀏覽器）即可接收畫面。',
    },
    {
      q: '支援 DLNA 或 Apple AirPlay 嗎？',
      a: '不支援。本應用專注於「純瀏覽器投屏」，只要接收裝置有相容瀏覽器就能直接觀看，無需設定 DLNA 或 AirPlay。',
    },
    {
      q: '什麼是即時相機與遠端遙控拍照？',
      a: '把手機架在遠處後，可在手邊的 iPad、電腦或另一支手機瀏覽器裡即時預覽鏡頭構圖並遠端按下快門，非常適合幫伴侶拍照、多人合照、自拍或教學展示。',
    },
    {
      q: '可以同時投給多個瀏覽器看嗎？',
      a: '可以！同一局域網內的多個瀏覽器都能同時開啟該網址接收畫面，建議同時連線不超過 3 個瀏覽器以維持最佳流暢度。',
    },
    {
      q: '免費版與 Pro 會員有什麼差異？',
      a: '免費版提供每日免費額度（首次 10 分鐘鏡像/相機獎勵、之後每日 5 分鐘、每日 3 次相機快門與 3 次影音/檔案投屏）；升級 Pro（月訂 $1.99 含 3 天試用，或 $9.99 永久買斷）即可無限使用。',
    },
  ],
  footerTagline: 'iOS 瀏覽器免裝 App 螢幕鏡像與媒體分享',
  footerPrivacy: '隱私權政策',
  footerTerms: '服務條款',
};

const ZH_CN: UiCopy = {
  ...EN,
  seoTitle: '投屏了么 (AirPlayX) — 接收端免装 App，有浏览器就能投',
  seoDescription:
    '接收端无需安装任何客户端！在同一 Wi-Fi 下通过浏览器即可接收 iPhone/iPad 的屏幕镜像、实时相机（支持远程遥控拍照）、相册照片、Live Photo、本地视频与 PDF 文件。',
  navGuides: '使用指南',
  navHow: '使用方法',
  navPricing: '价格方案',
  navGetApp: '下载应用',
  heroPill: '100% 局域网 Wi-Fi • 接收端免装 App，有浏览器就能投',
  heroTitle: '投屏了么 (AirPlayX) — 有浏览器就能投屏的 iPhone 工具',
  heroLead:
    '电视、电脑（Windows / Mac）、iPad 和另一部手机只需打开兼容浏览器即可观看，接收端免装任何 App。支持屏幕镜像、实时相机远程遥控拍照、相册照片/Live Photo/视频与 PDF 文档无线分享。',
  ctaExploreGuides: '浏览 12 篇指南',
  ctaDownloadNow: '前往 App Store 下载',
  heroChips: ['iOS 16+', '免装接收端', '支持多浏览器 (≤3)', '支持 30 种语言'],
  demoPause: '❚❚ 暂停演示',
  demoPlay: '▶ 播放演示',
  demoSteps: [
    {
      badge: '步骤 1 • 连接同一 Wi-Fi',
      title: '接收端免装 App，有浏览器就能投',
      desc: '将投屏手机与电视、电脑、iPad 或另一部手机连接到同一 Wi-Fi 或局域网，打开应用启动本地浏览器投屏服务。',
      checks: ['免装接收端 App', '仅限局域网', '无云端中转'],
    },
    {
      badge: '步骤 2 • 扫码或输入网址',
      title: 'Chrome、Safari、Edge 或电视浏览器打开',
      desc: '用接收设备扫描应用内二维码，或在浏览器输入提示网址（或 http://airplayx.local）。支持多个浏览器同时接收同一画面（建议不超过 3 个）。',
      checks: ['二维码秒连', 'http://airplayx.local', '多浏览器同时看 (≤3)'],
    },
    {
      badge: '步骤 3 • 屏幕镜像与实时相机',
      title: '最高 60 FPS 镜像与远程遥控拍照',
      desc: '支持最高 60 FPS 屏幕镜像与网页端切换 1080p/720p/540p，还可把手机架在远处，在另一台设备的浏览器中实时预览镜头并远程按下快门。',
      checks: ['最高 60 FPS', '1080p / 720p / 540p', '远程遥控快门'],
    },
    {
      badge: '步骤 4 • 相册影音与文件分享',
      title: '照片、Live Photo、视频与 PDF 文档',
      desc: '一键把相册照片、Live Photo、本地视频、PDF 与演示文稿无线分享到浏览器大屏，满足家庭娱乐、拍照构图与办公教学。',
      checks: ['照片与 Live Photo', '本地视频直投', 'PDF 与演示文稿'],
    },
  ],
  howEyebrow: '使用方法',
  howTitle: '三步快速开始，把手机投上任何浏览器大屏。',
  howSub: '专注纯浏览器局域网投屏，电视、电脑、平板与手机打开兼容浏览器即可观看，无需安装任何接收端软件。',
  howSteps: [
    { title: '连接同一 Wi-Fi', desc: '将投屏手机与接收设备（电视、Windows / Mac 电脑、iPad 或手机）连接到同一 Wi-Fi 或局域网。' },
    { title: '扫码或输入网址', desc: '在接收设备的 Chrome、Safari、Edge 或电视浏览器中扫描应用内二维码，或输入页面提供的网址。' },
    { title: '选择屏幕、相机、相册或文件', desc: '选择「屏幕镜像」、「实时相机」、「相册」或「文件」，支持最多 3 个浏览器同时观看。' },
    { title: '远程快门与画质调节', desc: '可在浏览器中远程预览构图并按下快门拍照，或在镜像时随时切换 1080p / 720p / 540p 画质。' },
  ],
  mode1Tag: '模式 1 • 屏幕镜像与实时相机',
  mode1Title: '浏览器屏幕镜像与远程遥控拍照',
  mode1Desc: '将 iPhone 屏幕无线镜像到电脑或电视浏览器；也可将手机架在远处，在手边的 iPad、电脑或另一部手机浏览器中实时预览镜头画面并远程按下快门，帮伴侣拍照或多人合影更轻松。',
  mode2Tag: '模式 2 • 相册影音与文件文档',
  mode2Title: '照片、Live Photo、视频与 PDF 演示文稿',
  mode2Desc: '家庭娱乐时一键把相册照片、Live Photo 与本地视频投上电视浏览器；办公教学时无线分享 PDF、文档与演示文稿，会议讲解更直观。',
  honestyTitle: '开始投屏前的重要说明',
  honestyItems: [
    '仅支持通过兼容浏览器接收（推荐使用较新版本的 Chrome、Safari、Edge 或具备兼容浏览器的智能电视），不支持 DLNA 或 Apple AirPlay。',
    '支持多个浏览器同时接收同一画面（建议同时连接不超过 3 个浏览器），实际流畅度取决于设备与网络环境。',
    '内置每日免费体验额度：首次体验赠送 10 分钟镜像/相机时长，后续每日免费 5 分钟、每日 3 次实时相机快门与每日 3 次影音/文件投屏。',
    '所有传输均在本地局域网内完成，无需注册账号，也不会向云端上传您的屏幕或照片视频。',
  ],
  guidesEyebrow: '浏览器投屏指南',
  guidesTitle: '各类设备、浏览器与使用场景全解析。',
  guidesSub: '涵盖电脑/电视浏览器镜像、实时相机远程遥控拍照、相册 Live Photo 与 PDF 文件投屏的实用指南。',
  catAll: '全部指南',
  catMirroring: '屏幕镜像',
  catCamera: '实时相机',
  catMedia: '相册 & 文件',
  catSetup: '设置 & 技巧',
  catCompare: '对比评测',
  guideCountTemplate: '当前显示 {shown} / {total} 篇指南',
  guideChecklistTitle: '开始前快速检查清单',
  keepReading: '继续阅读',
  calloutTitle: '几秒钟内，把 iPhone 投上任何浏览器大屏。',
  calloutDesc: '立即免费下载「投屏了么」，电视、Mac、PC 打开浏览器就能看，接收端免装任何客户端。',
  pricingEyebrow: '透明定价',
  pricingTitle: '灵活的 Pro 方案，搭配每日免费体验额度。',
  numbersTitle: '核心亮点一览',
  numbersDesc: '专为纯浏览器局域网投屏打造，接收端零安装成本。',
  numbersItems: [
    { value: '0 客户端', label: '电视、PC、Mac 或 iPad 打开浏览器即可接收，免装软件' },
    { value: '最多 3 个', label: '支持多个浏览器同时接收同一画面（建议不超过 3 个）' },
    { value: '4 大场景', label: '屏幕镜像、实时相机遥控拍照、相册影音、PDF 文档' },
    { value: '30 种语言', label: '内置 30 种语言本地化，支持自动跟随系统语言' },
  ],
  proTitle: 'Pro 会员方案',
  proDesc: '每日均可免费体验基础额度，升级 Pro 即可解锁不限时长高清镜像、实时相机与影音文件投屏。',
  planLifetimeName: 'Pro 永久买断版',
  planLifetimeSub: '一次购买 • 支持家人共享 • 永久解锁全部 Pro 功能',
  planMonthlyName: 'Pro 月度订阅',
  planMonthlySub: '灵活的月度会员 • 含 3 天免费试用 • 可随时在设置中取消',
  faqTitle: '常见问题',
  faqs: [
    {
      q: '需要在电视、Windows 电脑、Mac 或 iPad 上安装接收端 App 吗？',
      a: '不需要。只要在同一 Wi-Fi 下打开兼容浏览器（如较新版本的 Chrome、Safari、Edge 或电视自带浏览器）即可接收画面，接收端免装任何软件。',
    },
    {
      q: '支持 DLNA 或 Apple AirPlay 吗？',
      a: '不支持。本应用专注「浏览器投屏」，只需接收设备有兼容浏览器即可跨 Windows、Mac、iPad、手机和智能电视直接观看，无需依赖 DLNA 或 AirPlay。',
    },
    {
      q: '实时相机和远程遥控拍照怎么用？',
      a: '把手机架在远处，在手边的 iPad、电脑或另一部手机浏览器中实时预览镜头画面并远程按下快门。无论是帮伴侣拍照、多人合影还是单人自拍，都能先看清构图再拍摄。',
    },
    {
      q: '可以多个浏览器同时观看吗？',
      a: '可以。同一局域网内的多个浏览器都可以同时打开同一网址接收画面，为保证流畅度，建议同时连接不超过 3 个浏览器。',
    },
    {
      q: '免费版和 Pro 会员有什么区别？',
      a: '免费版包含每日体验额度（首次 10 分钟镜像/相机奖励、之后每日 5 分钟、每日 3 次相机快门与 3 次影音/文件投屏）；升级 Pro（月度订阅 $1.99 含 3 天试用，或 $9.99 永久买断）即可解除限制。',
    },
  ],
  footerTagline: '投屏了么 — 接收端免装 App 的 iOS 浏览器投屏工具',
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
