import { expect, test } from '@playwright/test'

// Explicit fixtures to detect missing, reordered, or accidentally mistranslated labels.
const names = [
  ['en', 'English', 'S120 Scroll'],
  ['vi', 'Tiếng Việt', 'S120 Cuộn Mượt'],
  ['zh-Hans', '简体中文', 'S120 平滑滚动'],
  ['fr', 'Français', 'S120 Défilement fluide'],
  ['de', 'Deutsch', 'S120 Flüssiges Scrollen'],
  ['hi', 'हिन्दी', 'S120 स्मूथ स्क्रॉलिंग'],
  ['id', 'Bahasa Indonesia', 'S120 Gulir Mulus'],
  ['it', 'Italiano', 'S120 Scorrimento fluido'],
  ['ja', '日本語', 'S120 なめらかスクロール'],
  ['ko', '한국어', 'S120 부드러운 스크롤'],
  ['pt-BR', 'Português (Brasil)', 'S120 Rolagem Suave'],
  ['es', 'Español', 'S120 Desplazamiento Suave'],
  ['tr', 'Türkçe', 'S120 Akıcı Kaydırma'],
  ['ru', 'Русский', 'S120 Плавная прокрутка'],
] as const
const expectedAliases = [...names.map(([, , name]) => name), 'SmoothScroll', 'Smooth Scroll']
const localizedPaths = ['', '/vi', '/zh'].flatMap(prefix =>
  ['/', '/how-it-works/', '/faq/', '/privacy/'].map(path => prefix + path))
const intentPaths = [
  '/mac-like-scrolling-windows/',
  '/smooth-mouse-wheel-windows/',
  '/fix-choppy-scrolling-windows-11/',
  '/smooth-scrolling-chrome-windows/',
  '/smooth-scrolling-vscode-windows/',
]
const expectedPaths = [...localizedPaths, ...intentPaths]

for (const path of expectedPaths) {
  test(`${path} publishes a single canonical website identity without renaming the application`, async ({ request }) => {
    const response = await request.get(path)
    await expect(response).toBeOK()
    const html = await response.text()
    const graph = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
      .flatMap((match) => JSON.parse(match[1])['@graph']) as {
        '@type': string
        '@id': string
        name?: string
        alternateName?: string[]
        url?: string
        dateModified?: string
      }[]
    const sites = graph.filter((item) => item['@type'] === 'WebSite')
    expect(sites).toHaveLength(1)
    expect(sites[0]).toMatchObject({
      '@id': 'https://smoothscroll.top/#website',
      url: 'https://smoothscroll.top/',
      name: 'SmoothScroll 120 Hz',
      alternateName: expectedAliases,
    })
    expect(graph.find((item) => item['@type'] === 'SoftwareApplication')?.name).toBe('SmoothScroll')
    expect(graph.find((item) => item['@type'] === 'WebPage')?.dateModified).toBe(
      ['/','/vi/','/zh/', ...intentPaths].includes(path) ? '2026-12-27' : '2026-11-18',
    )
    for (const org of graph.filter(item => item['@type'] === 'Organization')) {
      expect(org.name).toBe('SmoothScroll')
    }
    expect(html).toContain('property="og:site_name" content="SmoothScroll 120 Hz"')
    expect(html).toContain('name="application-name" content="SmoothScroll"')
    expect(html).toContain(`rel="canonical" href="https://smoothscroll.top${path}"`)
    const alternateLanguages = [...html.matchAll(/<link [^>]*rel="alternate"[^>]*hrefLang="([^"]+)"[^>]*>/gi)]
      .map((match) => match[1])
    expect(alternateLanguages.sort()).toEqual(localizedPaths.includes(path) ? ['en', 'vi', 'x-default', 'zh-Hans'] : [])
  })
}

for (const [path, heading] of [
  ['/', 'Website names by language'],
  ['/vi/', 'Tên website theo ngôn ngữ'],
  ['/zh/', '各语言的网站名称'],
]) {
  test(`${path} visibly explains adopted website names in a localized language section`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 780 })
    await page.goto(path)
    await expect(page.locator('[data-hero-eyebrow]')).toContainText('SmoothScroll 120 Hz')
    const region = page.getByRole('region', { name: heading })
    await expect(region).toBeVisible()
    await expect(region.getByText('SmoothScroll 120 Hz', { exact: false })).toBeVisible()
    await expect(region.getByRole('listitem')).toHaveCount(names.length)
    for (const [lang, language, name] of names) {
      const item = region.locator(`li[lang="${lang}"]`)
      await expect(item).toBeVisible()
      await expect(item.getByText(language, { exact: true })).toBeVisible()
      await expect(item.getByText(name, { exact: true })).toBeVisible()
    }
    // These are site labels only, not links to nonexistent language pages.
    await expect(region.getByRole('link')).toHaveCount(0)
    expect(await page.locator('[data-hero-eyebrow]').evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true)
    expect(await region.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true)
  })
}

test('sitemap includes precisely the existing 17 canonical URLs', async ({ request }) => {
  const xml = await (await request.get('/sitemap.xml')).text()
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]).sort()
  expect(urls).toEqual(expectedPaths.map(path => `https://smoothscroll.top${path}`).sort())
  for (const match of xml.matchAll(/<url>[\s\S]*?<loc>https:\/\/smoothscroll\.top([^<]+)<\/loc>[\s\S]*?<lastmod>([^<]+)<\/lastmod>/g)) {
    expect(match[2]).toContain(['/','/vi/','/zh/', ...intentPaths].includes(match[1]) ? '2026-12-27' : '2026-11-18')
  }
})
