export type LocaleCode =
  | 'en'
  | 'ja'
  | 'ko'
  | 'es'
  | 'de'
  | 'fr'
  | 'pt-br'
  | 'zh-tw'
  | 'zh-cn';

export interface LocaleMeta {
  code: LocaleCode;
  hreflang: string;
  ogLocale: string;
  label: string;
  shortCode: string;
  prefix: string;
}

export const LOCALES: LocaleMeta[] = [
  { code: 'en', hreflang: 'en', ogLocale: 'en_US', label: 'English', shortCode: 'EN', prefix: '' },
  { code: 'ja', hreflang: 'ja', ogLocale: 'ja_JP', label: '日本語', shortCode: 'JA', prefix: '/ja' },
  { code: 'ko', hreflang: 'ko', ogLocale: 'ko_KR', label: '한국어', shortCode: 'KO', prefix: '/ko' },
  { code: 'es', hreflang: 'es', ogLocale: 'es_ES', label: 'Español', shortCode: 'ES', prefix: '/es' },
  { code: 'de', hreflang: 'de', ogLocale: 'de_DE', label: 'Deutsch', shortCode: 'DE', prefix: '/de' },
  { code: 'fr', hreflang: 'fr', ogLocale: 'fr_FR', label: 'Français', shortCode: 'FR', prefix: '/fr' },
  { code: 'pt-br', hreflang: 'pt-br', ogLocale: 'pt_BR', label: 'Português', shortCode: 'PT', prefix: '/pt-br' },
  { code: 'zh-tw', hreflang: 'zh-TW', ogLocale: 'zh_TW', label: '繁體中文', shortCode: '繁', prefix: '/zh-tw' },
  { code: 'zh-cn', hreflang: 'zh-CN', ogLocale: 'zh_CN', label: '简体中文', shortCode: '简', prefix: '/zh-cn' },
];

export const SITE_URL = 'https://airplayx.ldtiger.com';
export const APP_STORE_URL = 'https://apps.apple.com/us/app/screen-mirroring-browser-cast/id6761013060';
export const APP_STORE_CN_URL = 'https://apps.apple.com/cn/app/%E6%8A%95%E5%B1%8F%E4%BA%86%E4%B9%88/id6761013060';
export const PRIVACY_URL = 'https://www.ldtiger.com/screenmirroring_privacy-policy.html';
export const TERMS_URL = 'https://www.ldtiger.com/screenmirroring_TermsOfService.html';

const APP_STORE_URLS: Record<LocaleCode, string> = {
  en: APP_STORE_URL,
  ja: 'https://apps.apple.com/jp/app/id6761013060',
  ko: 'https://apps.apple.com/kr/app/id6761013060',
  es: 'https://apps.apple.com/es/app/id6761013060',
  de: 'https://apps.apple.com/de/app/id6761013060',
  fr: 'https://apps.apple.com/fr/app/id6761013060',
  'pt-br': 'https://apps.apple.com/br/app/id6761013060',
  'zh-tw': 'https://apps.apple.com/tw/app/id6761013060',
  'zh-cn': APP_STORE_CN_URL,
};

export function getAppStoreUrl(code: LocaleCode): string {
  return APP_STORE_URLS[code] ?? APP_STORE_URL;
}

export function getLocaleMeta(code: LocaleCode): LocaleMeta {
  return LOCALES.find((l) => l.code === code) ?? LOCALES[0];
}

export function localePath(code: LocaleCode, subPath = '/'): string {
  const meta = getLocaleMeta(code);
  const clean = subPath.startsWith('/') ? subPath : `/${subPath}`;
  if (clean === '/') {
    return meta.prefix ? `${meta.prefix}/` : '/';
  }
  const withTrailing = clean.endsWith('/') ? clean : `${clean}/`;
  return `${meta.prefix}${withTrailing}`;
}
