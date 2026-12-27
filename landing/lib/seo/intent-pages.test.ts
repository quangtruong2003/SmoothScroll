import { describe, expect, it } from 'vitest'
import { intentLinks } from './intent-links'
import { buildIntentMetadata, intentPages, intentUrl } from './intent-pages'

describe('SEO intent pages', () => {
  it('defines one unique crawlable page for every intent link', () => {
    expect(intentPages.map((page) => page.slug)).toEqual(intentLinks.map((page) => page.slug))
    expect(new Set(intentPages.map((page) => page.slug)).size).toBe(5)
  })

  it('publishes a self-canonical and unique title for each page', () => {
    const titles = new Set<string>()

    for (const page of intentPages) {
      const metadata = buildIntentMetadata(page)
      expect(metadata.alternates?.canonical).toBe(intentUrl(page.slug))
      expect(metadata.openGraph).toMatchObject({ siteName: 'SmoothScroll 120 Hz' })
      expect(page.title).toContain('SmoothScroll')
      expect(page.description.length).toBeGreaterThan(100)
      expect(titles.has(page.title)).toBe(false)
      titles.add(page.title)
    }
  })

  it('keeps visible FAQ content substantial enough for matching FAQ schema', () => {
    for (const page of intentPages) {
      expect(page.faq.length).toBeGreaterThanOrEqual(3)
      for (const item of page.faq) {
        expect(item.question.length).toBeGreaterThan(15)
        expect(item.answer.length).toBeGreaterThan(60)
      }
    }
  })

  it('answers Windows 11 and Windows 10 enablement directly before troubleshooting', () => {
    const page = intentPages.find(p => p.slug === 'fix-choppy-scrolling-windows-11')!
    expect(page.title).toContain('Windows 11')
    expect(page.title).toContain('10')
    expect(page.sections[0].title).toBe('How to enable smooth scrolling in Windows 11 and 10')
    const instructions = page.sections[0].paragraphs.join(' ')
    expect(instructions).toContain('Bluetooth & devices')
    expect(instructions).toContain('Devices')
    expect(instructions).toContain('Lines to scroll at a time')
    expect(instructions).toContain('SmoothScroll')
    expect(page.faq.some(item => item.question.includes('Windows 11') && item.question.includes('Windows 10'))).toBe(true)
  })

  it('separates Chrome browser settings and extensions from Windows-level wheel input', () => {
    const page = intentPages.find(p => p.slug === 'smooth-scrolling-chrome-windows')!
    const text = page.sections[0].paragraphs.join(' ')
    expect(text).toContain('extensions')
    expect(text).toContain('Chrome flags')
    expect(text).toContain('dedicated SmoothScroll profile')
  })

  it('explains wheel acceleration and distinguishes it from pointer acceleration', () => {
    const page = intentPages.find(p => p.slug === 'smooth-mouse-wheel-windows')!
    const section = page.sections.find(s => s.title.includes('wheel acceleration'))!
    expect(section).toBeDefined()
    expect(section.paragraphs.join(' ')).toContain('maximum acceleration')
    expect(section.paragraphs.join(' ')).toContain('pointer acceleration')
  })

  it('gives VS Code users the built-in settings path and a separate app profile option', () => {
    const page = intentPages.find(p => p.slug === 'smooth-scrolling-vscode-windows')!
    expect(page.sections[0].title).toContain('enable smooth scrolling in VS Code')
    const text = page.sections[0].paragraphs.join(' ')
    expect(text).toContain('Ctrl+,')
    expect(text).toContain('editor.smoothScrolling')
    expect(text).toContain('exclude VS Code')
  })

  it('clarifies Mac-like motion is Windows software and distinct from reverse direction', () => {
    const page = intentPages.find(p => p.slug === 'mac-like-scrolling-windows')!
    expect(page.lead).toContain('not a macOS app')
    const reversal = page.faq.find(item => item.question.includes('reverse scroll direction'))!
    expect(reversal.answer).toContain('does not change')
  })
})
