// Service pages: SEO tags, structured data, links, accessibility and overflow, plus screenshots.
const { chromium } = require('playwright')
const fs = require('fs')
const BASE = (process.env.BASE_URL || 'http://localhost:3220').replace(/\/$/, '')
const SHOTS = process.env.SHOTS_DIR
const AXE = require.resolve('axe-core/axe.min.js', { paths: [process.env.AXE_PATH || process.cwd()] })
const pages = ['/services/', '/services/web-app-development/', '/services/ecommerce-development/', '/services/hosting-infrastructure/', '/services/ai-integration/']
let failed = 0
const check = (ok, name) => { console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}`); if (!ok) failed++ }

;(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined })
  for (const [w, h, tag] of [[1440, 900, 'desktop'], [390, 844, 'mobile']]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: tag === 'mobile' ? 2 : 1, reducedMotion: 'reduce' })
    for (const path of pages) {
      const pg = await ctx.newPage(); const errors = []
      pg.on('pageerror', (e) => errors.push(e.message)); pg.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
      await pg.goto(BASE + path); await pg.waitForTimeout(700)
      const name = `${tag} ${path}`
      if (tag === 'desktop') {
        const meta = await pg.evaluate(() => ({
          title: document.title,
          desc: document.querySelector('meta[name="description"]')?.content ?? '',
          canonical: document.querySelector('link[rel="canonical"]')?.href ?? '',
          h1: document.querySelectorAll('h1').length,
          ld: [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => { try { return JSON.parse(s.textContent)['@type'] } catch { return 'INVALID' } }),
          summary: document.querySelector('#summary')?.textContent?.split(/\s+/).length ?? 0,
        }))
        check(meta.title.length >= 30 && meta.title.length <= 65, `${name} title ${meta.title.length} chars`)
        check(meta.desc.length >= 120 && meta.desc.length <= 165, `${name} description ${meta.desc.length} chars`)
        check(meta.canonical.endsWith(path), `${name} canonical ${meta.canonical}`)
        check(meta.h1 === 1, `${name} has one h1`)
        check(!meta.ld.includes('INVALID') && meta.ld.includes('FAQPage') && meta.ld.includes('BreadcrumbList'), `${name} JSON-LD ${meta.ld.join(', ')}`)
        if (path !== '/services/') check(meta.ld.includes('Service'), `${name} has Service schema`)
        check(meta.summary >= 35 && meta.summary <= 75, `${name} answer summary ${meta.summary} words`)
      }
      // Reveal everything, then audit.
      await pg.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)) } })
      await pg.waitForTimeout(2600)
      check(await pg.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), `${name} no horizontal overflow`)
      await pg.addScriptTag({ path: AXE })
      const v = await pg.evaluate(async () => (await window.axe.run({ runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] })).violations.map((x) => `${x.id}:${x.nodes.length}`))
      check(v.length === 0, `${name} axe ${v.join(' ') || 'clean'}`)
      check(errors.length === 0, `${name} no console errors ${errors.join(' | ')}`)
      if (SHOTS) {
        await pg.evaluate(() => window.scrollTo(0, 0)); await pg.waitForTimeout(500)
        const slug = path.split('/').filter(Boolean).join('-')
        await pg.screenshot({ path: `${SHOTS}/${tag}-${slug}.png`, fullPage: true })
      }
      await pg.close()
    }
    await ctx.close()
  }
  // Links from the home page and llms.txt
  const ctx = await b.newContext(); const pg = await ctx.newPage()
  await pg.goto(BASE + '/'); 
  const hrefs = await pg.evaluate(() => [...document.querySelectorAll('#services a')].map((a) => a.getAttribute('href')))
  check(['/services/', '/services/web-app-development/', '/services/ai-integration/'].every((h) => hrefs.includes(h)), `home services links ${hrefs.join(' ')}`)
  await pg.goto(BASE + '/services/'); await pg.waitForTimeout(500)
  const card = pg.locator('#more-title ~ ul a.svc-card').nth(2)
  await card.scrollIntoViewIfNeeded(); await pg.waitForTimeout(700)
  const box = await card.boundingBox()
  await pg.mouse.click(box.x + box.width / 2, box.y + box.height * 0.6); await pg.waitForURL(/hosting-infrastructure/, { timeout: 5000 }).catch(() => {})
  check(pg.url().endsWith('/services/hosting-infrastructure/'), `clicking the middle of a card opens its page (${pg.url()})`)
  // Client-side navigation: every page must reveal without a refresh.
  await pg.goto(BASE + '/'); await pg.evaluate(() => sessionStorage.setItem('iz-intro', 'seen')); await pg.goto(BASE + '/'); await pg.waitForTimeout(600)
  await pg.locator('header nav a', { hasText: 'Services' }).click(); await pg.waitForURL(/\/services\/$/); await pg.waitForTimeout(900)
  const shown = () => pg.evaluate(() => ({ h1: document.querySelector('h1')?.hasAttribute('data-shown'), intro: document.documentElement.dataset.intro }))
  check((await shown()).h1, 'services hub reveals after nav from home')
  for (const target of ['ecommerce-development', 'ai-integration']) {
    const link = pg.locator(`a.svc-card[href="/services/${target}/"]`).first()
    await link.scrollIntoViewIfNeeded(); await link.click(); await pg.waitForURL(new RegExp(target)); await pg.waitForTimeout(2800)
    const st = await shown()
    const panel = await pg.locator('.hero-card').first().evaluate((el) => getComputedStyle(el).opacity)
    const top = await pg.evaluate(() => Math.round(window.scrollY))
    check(top < 40, `${target} opens at the top of the page (scrollY ${top})`)
    check(st.h1 && st.intro === 'seen' && Number(panel) > 0.9, `${target} renders fully after client navigation (h1 ${st.h1}, intro ${st.intro}, card ${panel})`)
  }
  const llms = await (await fetch(BASE + '/llms.txt')).text()
  check(llms.startsWith('# Ikram Zafar') && llms.includes('/services/ai-integration/'), 'llms.txt lists services')
  await b.close()
  console.log(failed ? `\n${failed} FAILED` : '\nALL PASS'); process.exit(failed ? 1 : 0)
})()
