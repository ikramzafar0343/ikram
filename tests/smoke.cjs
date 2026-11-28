// Behaviour + accessibility + weight checks against the static build on BASE_URL.
const { chromium } = require('playwright')
const BASE = process.env.BASE_URL || 'http://localhost:3220/'
const AXE = require.resolve('axe-core/axe.min.js', { paths: [process.env.AXE_PATH || process.cwd()] })
let failed = 0
const check = (ok, name) => { console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}`); if (!ok) failed++ }
const visible = (pg, sel) => pg.evaluate((s) => { const el = document.querySelector(s); return !!el && getComputedStyle(el).display !== 'none' }, sel)

;(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined })
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } })
  const pg = await ctx.newPage(); const errors = []
  pg.on('pageerror', (e) => errors.push(e.message)); pg.on('console', (m) => m.type() === 'error' && errors.push(m.text()))

  await pg.goto(BASE); await pg.waitForTimeout(600)
  check(await visible(pg, '.intro'), 'boot terminal shows on first visit')
  check((await pg.evaluate(() => document.activeElement?.id)) === 'console-input', 'console input is focused during boot')
  await pg.keyboard.type('help'); await pg.keyboard.press('Enter'); await pg.waitForTimeout(400)
  check((await pg.locator('.intro li').filter({ hasText: 'open <name>' }).count()) === 1, '"help" prints the command list')
  await pg.keyboard.press('Enter'); await pg.waitForTimeout(1300)
  check(!(await visible(pg, '.intro')), 'Enter on an empty prompt launches the site')
  await pg.reload(); await pg.waitForTimeout(500)
  check(!(await visible(pg, '.intro')), 'boot is skipped for the rest of the session')

  await pg.keyboard.press('Control+k'); await pg.waitForTimeout(900)
  check(await visible(pg, '.intro'), 'Ctrl+K opens the console')
  await pg.keyboard.type('ope'); await pg.keyboard.press('Tab')
  check((await pg.inputValue('#console-input')) === 'open', 'Tab completes commands')
  await pg.fill('#console-input', ''); await pg.keyboard.type('nonsense'); await pg.keyboard.press('Enter'); await pg.waitForTimeout(200)
  check((await pg.locator('.intro li').filter({ hasText: 'command not found' }).count()) === 1, 'unknown commands are reported')
  await pg.keyboard.press('ArrowUp')
  check((await pg.inputValue('#console-input')) === 'nonsense', 'ArrowUp recalls history')
  await pg.keyboard.press('Escape'); await pg.waitForTimeout(1300)
  check(!(await visible(pg, '.intro')), 'Escape closes the console')

  await pg.locator('#work').scrollIntoViewIfNeeded()
  await pg.getByRole('button', { name: 'Travel', exact: true }).click(); await pg.waitForTimeout(200)
  const shown = await pg.evaluate(() => [...document.querySelectorAll('#work-list [data-cat]')].filter((e) => getComputedStyle(e).display !== 'none').map((e) => e.dataset.cat))
  check(shown.length > 0 && shown.every((c) => c === 'Travel'), `filter shows only Travel (${shown.length})`)
  await pg.getByRole('button', { name: /^All/ }).click()
  const live = await pg.locator('#work a', { hasText: 'Live demo' }).count()
  check(live >= 11, `every project has a Live demo link (${live})`)

  await pg.locator('#contact form button[type="submit"]').click(); await pg.waitForTimeout(300)
  check((await pg.evaluate(() => document.activeElement?.id)) === 'c-name', 'empty form focuses the first error')

  // Scroll the whole page first so every reveal has finished (axe would otherwise measure half-faded text).
  const height = await pg.evaluate(() => document.body.scrollHeight)
  for (let y = 0; y < height; y += 700) { await pg.evaluate((v) => window.scrollTo(0, v), y); await pg.waitForTimeout(80) }
  await pg.waitForTimeout(1500)
  await pg.addScriptTag({ path: AXE })
  const axe = await pg.evaluate(async () => (await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] })).violations.map((v) => `${v.id} (${v.nodes.length})`))
  check(axe.length === 0, `axe WCAG 2.2 AA: ${axe.join(', ') || 'no violations'}`)
  check(errors.length === 0, `no console errors ${errors.join(' | ')}`)

  const m = await b.newContext({ viewport: { width: 360, height: 780 }, reducedMotion: 'reduce' })
  const mp = await m.newPage(); await mp.goto(BASE); await mp.keyboard.press('Enter'); await mp.waitForTimeout(500)
  const ov = await mp.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
  check(ov === 0, `no horizontal overflow at 360px (${ov})`)
  await mp.getByRole('button', { name: 'Menu' }).click(); await mp.waitForTimeout(400)
  await mp.locator('dialog a[href="#experience"]').click(); await mp.waitForTimeout(1500)
  const top = await mp.evaluate(() => document.getElementById('experience').getBoundingClientRect().top)
  check(Math.abs(top) < 120, `mobile menu scrolls to Experience (top=${Math.round(top)})`)
  await b.close()
  process.exit(failed ? 1 : 0)
})()
