/**
 * Public website identity, separate from the SmoothScroll Windows application.
 * These labels name the same website, not separate locales/routes or products.
 */
export const WEBSITE_NAME = 'S120'

export const WEBSITE_LANGUAGE_NAMES = [
  { lang: 'en', language: 'English', name: 'S120 · Smooth Scrolling for Windows 10/11' },
  { lang: 'vi', language: 'Tiếng Việt', name: 'S120 · Cuộn mượt Windows 10/11' },
  { lang: 'zh-Hans', language: '简体中文', name: 'S120 · Windows 10/11 平滑滚动' },
  { lang: 'fr', language: 'Français', name: 'S120 · Défilement fluide pour Windows 10/11' },
  { lang: 'de', language: 'Deutsch', name: 'S120 · Flüssiges Scrollen unter Windows 10/11' },
  { lang: 'hi', language: 'हिन्दी', name: 'S120 · Windows 10/11 के लिए स्मूथ स्क्रॉलिंग' },
  { lang: 'id', language: 'Bahasa Indonesia', name: 'S120 · Pengguliran mulus di Windows 10/11' },
  { lang: 'it', language: 'Italiano', name: 'S120 · Scorrimento fluido su Windows 10/11' },
  { lang: 'ja', language: '日本語', name: 'S120 · Windows 10/11 なめらかスクロール' },
  { lang: 'ko', language: '한국어', name: 'S120 · Windows 10/11용 부드러운 스크롤' },
  { lang: 'pt-BR', language: 'Português (Brasil)', name: 'S120 · Rolagem suave no Windows 10/11' },
  { lang: 'es', language: 'Español', name: 'S120 · Desplazamiento suave en Windows 10/11' },
  { lang: 'tr', language: 'Türkçe', name: 'S120 · Windows 10/11 için akıcı kaydırma' },
  { lang: 'ru', language: 'Русский', name: 'S120 · Плавная прокрутка в Windows 10/11' },
] as const

// Ordered from most to least preferred, identically on every WebSite node.
export const WEBSITE_ALTERNATE_NAMES = [
  ...WEBSITE_LANGUAGE_NAMES.map(({ name }) => name),
  'SmoothScroll 120 Hz',
  'SmoothScroll',
  'Smooth Scroll',
]
