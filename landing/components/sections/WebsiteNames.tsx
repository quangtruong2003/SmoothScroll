import type { Locale } from '@/lib/i18n/dict'
import { WEBSITE_LANGUAGE_NAMES, WEBSITE_NAME } from '@/lib/seo/website-identity'

const copy: Record<Locale, { heading: string; description: string }> = {
  en: {
    heading: 'Website names by language',
    description: 'S120 is the website for SmoothScroll. The names below, as well as SmoothScroll 120 Hz, SmoothScroll and Smooth Scroll, refer to this same site. The Windows app is still called SmoothScroll and supports 14 languages. Website content is available in English, Vietnamese, and Simplified Chinese.',
  },
  vi: {
    heading: 'Tên website theo ngôn ngữ',
    description: 'S120 là website của ứng dụng SmoothScroll. Các tên dưới đây, cùng với SmoothScroll 120 Hz, SmoothScroll và Smooth Scroll, đều chỉ cùng một website. Ứng dụng Windows vẫn mang tên SmoothScroll và hỗ trợ 14 ngôn ngữ. Nội dung website hiện có bằng tiếng Anh, tiếng Việt và tiếng Trung giản thể.',
  },
  zh: {
    heading: '各语言的网站名称',
    description: 'S120 是 SmoothScroll 应用的网站。下列名称以及 SmoothScroll 120 Hz、SmoothScroll 和 Smooth Scroll 都指同一网站。Windows 应用仍名为 SmoothScroll，并支持 14 种语言。网站内容目前提供英语、越南语和简体中文三个版本。',
  },
}

export function WebsiteNames({ locale }: { locale: Locale }) {
  const { heading, description } = copy[locale]

  return (
    <section aria-labelledby="website-names-heading" className="mt-8 border-t pt-6">
      <h3 id="website-names-heading" className="text-lg font-semibold">{WEBSITE_NAME} · {heading}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
      <ul className="mt-4 grid list-none grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
        {WEBSITE_LANGUAGE_NAMES.map(({ lang, language, name }) => (
          <li key={lang} lang={lang} className="flex min-w-0 flex-col gap-0.5 break-words">
            <span className="text-xs text-muted-foreground">{language}</span>
            <span className="text-sm font-medium text-foreground">{name}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
