// Lab check: 390x844, 1.6 Mbps / 750 Kbps, 150 ms RTT, 4x CPU, cold cache, median of 3 runs.
const { chromium } = require('playwright')
const BASE = process.env.BASE_URL || 'http://localhost:3220/'
;(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined })
  const runs = []
  for (let i = 0; i < 3; i++) {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true })
    const pg = await ctx.newPage(); const cdp = await ctx.newCDPSession(pg)
    await cdp.send('Network.enable'); await cdp.send('Network.setCacheDisabled', { cacheDisabled: true })
    await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 1.6e6 / 8, uploadThroughput: 750e3 / 8 })
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 })
    await pg.addInitScript(() => {
      window.__lcp = 0; window.__cls = 0
      new PerformanceObserver(l => { for (const e of l.getEntries()) window.__lcp = e.startTime }).observe({ type: 'largest-contentful-paint', buffered: true })
      new PerformanceObserver(l => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value }).observe({ type: 'layout-shift', buffered: true })
    })
    await pg.goto(BASE, { waitUntil: 'load' }); await pg.waitForTimeout(4000)
    await pg.keyboard.press('Enter'); await pg.waitForTimeout(2500)
    const r = await pg.evaluate(() => ({ lcp: window.__lcp, cls: window.__cls, fcp: performance.getEntriesByName('first-contentful-paint')[0]?.startTime ?? 0 }))
    runs.push(r); await ctx.close()
  }
  const med = k => runs.map(r => r[k]).sort((a, b) => a - b)[1]
  console.log(`FCP ${Math.round(med('fcp'))} ms · LCP ${Math.round(med('lcp'))} ms · CLS ${med('cls').toFixed(3)}  (budget LCP ≤ 2500, CLS ≤ 0.1)`)
  await b.close()
})()
