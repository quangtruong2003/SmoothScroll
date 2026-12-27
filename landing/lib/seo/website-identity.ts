/**
 * Public website identity, separate from the SmoothScroll Windows application.
 * These labels name the same website, not separate locales/routes or products.
 */
export const WEBSITE_NAME = 'SmoothScroll 120 Hz'

export const WEBSITE_LANGUAGE_NAMES = [
  { lang: 'en', language: 'English', name: 'S120 Scroll' },
  { lang: 'vi', language: 'Tiếng Việt', name: 'S120 Cuộn Mượt' },
  { lang: 'zh-Hans', language: '简体中文', name: 'S120 平滑滚动' },
  { lang: 'fr', language: 'Français', name: 'S120 Défilement fluide' },
  { lang: 'de', language: 'Deutsch', name: 'S120 Flüssiges Scrollen' },
  { lang: 'hi', language: 'हिन्दी', name: 'S120 स्मूथ स्क्रॉलिंग' },
  { lang: 'id', language: 'Bahasa Indonesia', name: 'S120 Gulir Mulus' },
  { lang: 'it', language: 'Italiano', name: 'S120 Scorrimento fluido' },
  { lang: 'ja', language: '日本語', name: 'S120 なめらかスクロール' },
  { lang: 'ko', language: '한국어', name: 'S120 부드러운 스크롤' },
  { lang: 'pt-BR', language: 'Português (Brasil)', name: 'S120 Rolagem Suave' },
  { lang: 'es', language: 'Español', name: 'S120 Desplazamiento Suave' },
  { lang: 'tr', language: 'Türkçe', name: 'S120 Akıcı Kaydırma' },
  { lang: 'ru', language: 'Русский', name: 'S120 Плавная прокрутка' },
] as const

// Ordered from most to least preferred, identically on every WebSite node.
export const WEBSITE_ALTERNATE_NAMES = [
  ...WEBSITE_LANGUAGE_NAMES.map(({ name }) => name),
  'SmoothScroll',
  'Smooth Scroll',
]
