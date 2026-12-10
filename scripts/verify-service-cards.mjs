// Start Vite first. No screenshots or reports are written by this check.
import { chromium, webkit } from 'playwright'
import assert from 'node:assert/strict'

const origin = process.env.SITE_URL || 'http://127.0.0.1:5174'
const widths = [360, 390, 480, 768, 900, 901, 1024, 1280, 1440, 1600, 1920]
const chrome = process.env.CHROME_PATH || (process.platform === 'win32' ? 'C:/Program Files/Google/Chrome/Application/chrome.exe' : undefined)

for (const [name, engine, executablePath] of [['Chrome', chromium, chrome], ['WebKit', webkit, undefined]]) {
  const browser = await engine.launch({ headless: true, ...(executablePath ? { executablePath } : {}) })
  try {
    const errors = []
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true })
    const page = await context.newPage()
    page.on('pageerror', error => errors.push(error.message))
    for (const theme of ['dark', 'light']) {
      await page.addInitScript(theme => localStorage.setItem('palni-theme', theme), theme)
      await page.goto(origin)
      await page.locator('#services .current').first().waitFor()
      await page.evaluate(() => document.fonts.ready)
      // Reuse the live page across breakpoints to exercise canvas ResizeObservers.
      for (const width of widths) {
        await page.setViewportSize({ width, height: 900 })
        const cards = page.locator('#services .current')
        assert.equal(await cards.count(), 6)
        for (const card of await cards.all()) {
          await card.locator('.body').evaluate(node => node.scrollIntoView({ block: 'center', behavior: 'instant' }))
          const result = await card.evaluate(card => {
            const box = card.getBoundingClientRect(), body = card.querySelector('.body'), art = card.querySelector('canvas')
            const bodyBox = body.getBoundingClientRect(), artBox = art.getBoundingClientRect()
            const elements = [...body.querySelectorAll('h3,h4,p,.link')]
            return {
              title: body.querySelector('h3,h4').textContent.trim(),
              artHeight: artBox.height,
              bodyInside: bodyBox.top >= artBox.bottom - 1 && bodyBox.bottom <= box.bottom + 1,
              contentVisible: elements.length === 3 && elements.every(node => {
                const bounds = node.getBoundingClientRect(), style = getComputedStyle(node)
                return node.textContent.trim() && bounds.width > 0 && bounds.height > 0 && bounds.top >= bodyBox.top - 1 && bounds.bottom <= box.bottom + 1 && style.visibility === 'visible' && style.display !== 'none' && Number(style.opacity) > 0
              }),
              columns: getComputedStyle(card.parentElement).gridTemplateColumns.split(' ').length,
              href: card.getAttribute('href'),
            }
          })
          assert.ok(result.bodyInside, `${name}/${theme}/${width}: clipped ${result.title}`)
          assert.ok(result.contentVisible, `${name}/${theme}/${width}: missing copy in ${result.title}`)
          assert.ok(Math.abs(result.artHeight - (width <= 900 ? 170 : 230)) < 1)
          assert.equal(result.columns, width <= 900 ? 1 : 3)
          assert.ok(result.href.startsWith('/'))
          await card.locator('.body p').evaluate(node => node.scrollIntoView({ block: 'center', behavior: 'instant' }))
          await page.evaluate(() => new Promise(requestAnimationFrame))
          const unobscured = await card.locator('.body p').evaluate(node => {
            const box = node.getBoundingClientRect(), hit = document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2)
            return hit === node || node.contains(hit)
          })
          assert.ok(unobscured, `${name}/${theme}/${width}: covered paragraph in ${result.title}`)
        }
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1), false, `${name}/${width}: horizontal overflow`)
        console.log(`${name} ${theme} ${width}px: all six cards visible and contained`)
      }
    }
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto(origin)
    const first = page.locator('#services .current').first()
    await first.scrollIntoViewIfNeeded()
    await first.click()
    await page.waitForURL(origin + '/salesforce')
    assert.deepEqual(errors, [])
  } finally {
    await browser.close()
  }
}
console.log('Passed both engines, 11 widths, both themes, live resizing, reduced-motion navigation and all six service cards.')
