import { describe, expect, it } from 'vitest'
import { getDictionarySync, type Locale } from '../i18n/dict'
import { buildMetadata } from './metadata'

const expected = [
  [
    "en",
    "Smooth Scrolling for Windows 10/11 | S120",
    "Enjoy fluid 120 Hz mouse wheel scrolling across apps. Customize acceleration, scroll direction, and per-app or per-monitor profiles. No telemetry."
  ],
  [
    "vi",
    "Cuộn mượt Windows 10/11 | S120",
    "Làm mượt từng nấc lăn chuột với hiệu ứng 120 Hz. Tùy chỉnh gia tốc, hướng cuộn và cấu hình riêng cho từng ứng dụng, màn hình. Không thu thập dữ liệu sử dụng."
  ],
  [
    "zh",
    "Windows 10/11 平滑滚动 | S120",
    "以 120 Hz 缓动改善鼠标滚轮体验，支持独立的应用与显示器配置、加速和滚动方向调整。无遥测。"
  ]
] as const

describe('localized homepage SEO keyword intent', () => {
  it.each(expected)('%s homepage publishes concise localized title and feature-rich description', (locale, title, description) => {
    const metadata = buildMetadata(locale as Locale, 'home', getDictionarySync(locale as Locale))
    expect(metadata.title).toEqual({ absolute: title })
    expect(metadata.description).toBe(description)
    expect(metadata.openGraph).toMatchObject({ title, description, siteName: 'S120' })
    expect(metadata.twitter).toMatchObject({ title, description })
    expect(title.match(/\bS120\b/g)).toHaveLength(1)
  })
})
