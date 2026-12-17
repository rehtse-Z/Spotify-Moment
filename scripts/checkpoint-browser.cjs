const assert = require('node:assert/strict')
const fs = require('node:fs/promises')
const http = require('node:http')
const path = require('node:path')

const playwright = process.env.CHECKPOINT_PLAYWRIGHT || path.join(
  process.env.HOME, '.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright',
)
const { chromium } = require(playwright)
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2' }
const root = path.resolve(process.argv[2])
const editor = path.basename(root) === 'dist-dialkit'
const server = http.createServer(async (request, response) => {
  try {
    const url = new URL(request.url, 'http://localhost')
    const file = path.join(root, url.pathname.endsWith('/') ? url.pathname + 'index.html' : url.pathname)
    response.setHeader('Content-Type', mime[path.extname(file)] || 'application/octet-stream')
    response.end(await fs.readFile(file))
  } catch {
    response.writeHead(404).end()
  }
})

async function check(page, width, mobile) {
  const result = await page.evaluate(() => {
    const box = element => {
      const { x, y, width } = element.getBoundingClientRect()
      return { x, y, width }
    }
    const summary = document.querySelector('.overview-v__grid')
    const gallery = document.querySelector('.gallery__screens')
    return {
      columns: getComputedStyle(summary).gridTemplateColumns.split(' ').length,
      items: [...summary.children].map(box),
      gallery: [...gallery.children].map(box),
      galleryLayout: getComputedStyle(gallery).display,
      galleryColumns: getComputedStyle(gallery).gridTemplateColumns.split(' ').length,
      overflow: document.documentElement.scrollWidth > innerWidth,
    }
  })
  assert.equal(result.columns, mobile ? 1 : 2, 'Section 02 overview column count')
  assert.equal(result.items.length, 4)
  assert.equal(result.gallery.length, 3)
  assert.equal(result.galleryLayout, mobile ? 'flex' : 'grid')
  if (!mobile) {
    assert.equal(result.galleryColumns, 3)
    assert.ok(Math.abs(result.items[0].y - result.items[1].y) < 1)
    assert.ok(Math.abs(result.items[2].y - result.items[3].y) < 1)
    assert.ok(result.items[1].x > result.items[0].x)
  } else {
    assert.ok(result.items.slice(1).every((item, i) => item.y > result.items[i].y))
  }
  assert.equal(result.overflow, false, `Page overflow at ${width}px`)
}

async function checkPreviewFonts(page) {
  const session = await page.context().newCDPSession(page)
  try {
    await session.send('DOM.enable')
    await session.send('CSS.enable')
    const {root} = await session.send('DOM.getDocument')
    for (const [selector, family, face, weight] of [
      ['#overview-title > span:last-child', 'Inter Tight', 'Medium', '500'],
      ['.participant__body', 'Inter Tight', 'Regular', '400'],
      ['.participant__id', 'Roboto Mono', 'Regular', '400'],
      ['.toc .toc__number', 'Roboto Mono', 'Regular', '400'],
    ]) {
      const target = page.locator(selector).first()
      if (!(await target.isVisible())) continue
      const computedWeight = await target.evaluate(el => getComputedStyle(el).fontWeight)
      assert.equal(computedWeight, weight, selector)
      const {nodeId} = await session.send('DOM.querySelector', {nodeId:root.nodeId, selector})
      const {fonts} = await session.send('CSS.getPlatformFontsForNode', {nodeId})
      assert.ok(fonts.length && fonts.every(font => font.isCustomFont && font.familyName.startsWith(family)),
        selector + ': ' + JSON.stringify(fonts))
      assert.ok(fonts.some(font => font.postScriptName.toLowerCase().endsWith(face.toLowerCase())), selector)
    }
  } finally {
    await session.detach()
  }
}

async function checkResearchNoteFonts(page, legacySettings) {
  const toggles = page.locator('.collapsible-evidence__toggle')
  await toggles.first().click()
  await page.evaluate(() => document.fonts.ready)
  const devTools = await page.context().newCDPSession(page)
  try {
    await devTools.send('DOM.enable')
    await devTools.send('CSS.enable')
    const { root } = await devTools.send('DOM.getDocument')
    const roles = [
      ['.research-board .sticky-note p', '400', 'Regular'],
      ['.sticky-note--full-column .sticky-note__number', '400', 'Regular'],
      ['.sticky-note--full-column .sticky-note__title', '500', 'Medium'],
      ['.research-board .sticky-note strong', '600', 'SemiBold'],
      ['.collapsible-evidence .sticky-note__title', '500', 'Medium'],
    ]
    for (const [selector, weight, face] of roles) {
      const [renderedWeight, synthesis] = await page.locator(selector).first().evaluate(el => {
        const s = getComputedStyle(el)
        return [s.fontWeight, s.fontSynthesis]
      })
      assert.deepEqual([renderedWeight, synthesis], [weight, 'none'], selector)
      const {nodeId} = await devTools.send('DOM.querySelector', {nodeId:root.nodeId, selector})
      const {fonts} = await devTools.send('CSS.getPlatformFontsForNode', {nodeId})
      assert.ok(fonts.length && fonts.every(font => /^Roboto Mono(?: |$)/.test(font.familyName) && font.isCustomFont),
               `Actual font for ${selector}: ${JSON.stringify(fonts)}`)
      assert.ok(fonts.some(font => font.postScriptName.toLowerCase().endsWith(face.toLowerCase())),
                `Actual face for ${selector}: ${JSON.stringify(fonts)}`)
    }
    if (legacySettings) {
      const dimensions = await page.locator('.sticky-note--full-column').first().evaluate(el => {
        const s = getComputedStyle(el)
        return [s.fontSize, s.lineHeight, s.paddingTop]
      })
      assert.deepEqual(dimensions, ['13px','20.15px','22px'])
    }
  } finally {
    await devTools.detach()
  }
  await toggles.first().click()
}

async function checkReflectionNavigation(page, width, editor) {
  const section = page.locator('#reflection')
  const nav = section.getByRole('tablist', {name:'Reflection topics'})
  if (!(await nav.count())) return
  await page.mouse.move(width - 8, 100)
  const tabs = nav.getByRole('tab')
  assert.deepEqual(await tabs.allTextContents().then(names => names.map(name => name.slice(2))),
                   ['Learning', 'Intelligence & Trust', 'Aesthetic Sensibility', 'Future Research'])
  const closing = section.locator('.reflection-closing')
  const visible = section.getByRole('tabpanel')
  assert.equal(await visible.count(), 1)
  assert.match(await visible.innerText(), /What I Learned/i)
  assert.match(await visible.innerText(), /Human Agency & AI Autonomy/i)
  assert.equal(await visible.locator('svg').count(), 1)
  const navY = () => nav.evaluate(el => el.getBoundingClientRect().top + scrollY)
  const y = await navY()
  const expected = [
    [/Contextual Intelligence, Privacy & Trust/i, /Beyond Language & Emergent Intention/i, /Future modalities/i],
    [/Developing Aesthetic Sensibility/i],
    [/Research Limitations/i, /What I Would Do Differently/i, /Future methods/i],
  ]
  for (const [index, text] of expected.entries()) {
    const tab = tabs.nth(index + 1)
    if (editor && width <= 768) {
      await tab.focus()
      await page.keyboard.press('Enter')
    } else {
      await tab.click()
    }
    assert.equal(await visible.count(), 1)
    for (const match of text) assert.match(await visible.innerText(), match)
    if (index === 0) assert.match(await visible.innerText(), /Privacy questions for a future iteration/i)
    assert.equal(await visible.locator('svg').count(), index < 2 ? 1 : 0)
    assert.equal(await closing.isVisible(), true)
    assert.ok(Math.abs(await navY() - y) < 1, 'Navigation stays anchored when switching')
  }
  const layout = await visible.locator('.editorial-cols').evaluate(el => {
    const [a,b] = [...el.children].map(child => child.getBoundingClientRect())
    return [b.top >= a.bottom, document.documentElement.scrollWidth <= innerWidth]
  })
  assert.deepEqual(layout, [width <= 768, true])
  if (width === 390) assert.equal(await nav.evaluate(el => el.scrollWidth > el.clientWidth), true)

  await tabs.last().focus()
  await page.keyboard.press('Home')
  assert.equal(await tabs.first().evaluate(el => el === document.activeElement), true)
  assert.equal(await tabs.last().getAttribute('aria-selected'), 'true')
  await page.keyboard.press('ArrowRight')
  await page.keyboard.press('Enter')
  assert.equal(await tabs.nth(1).getAttribute('aria-selected'), 'true')
  assert.equal(await visible.evaluate(el => getComputedStyle(el).transitionDuration), '0s')
  if (width === 1440) {
    await page.emulateMedia({reducedMotion:'no-preference'})
    await tabs.nth(2).evaluate(el => el.click())
    await page.waitForFunction(() => {
      const active = document.querySelector('#reflection-panel-aesthetics')
      const opacity = Number(getComputedStyle(active).opacity)
      return opacity > 0 && opacity < 1
    })
    await tabs.first().evaluate(el => el.click())
    await tabs.last().evaluate(el => el.click())
    await page.waitForFunction(() => {
      const active = document.querySelector('#reflection-panel-future')
      return active.getAttribute('aria-hidden') === 'false' && getComputedStyle(active).opacity === '1'
    })
    assert.equal(await visible.count(), 1)
    if (editor) {
      const search = page.locator('.dk-shell__search')
      await page.getByText('Reflection Navigation', {exact:true}).first().waitFor({state:'attached'})
      if (await search.isVisible()) {
        await search.fill('Reflection Navigation')
        await page.getByText('Content Offset', {exact:true}).first().waitFor({state:'attached'})
        await search.fill('')
      }
    }
  }
}

async function go() {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  const url = 'http://127.0.0.1:' + server.address().port
  const browser = await chromium.launch({ channel: 'chrome', headless: true })
  try {
    for (const width of [1440, 1280, 1024, 768, 390, 320]) {
      const mobile = width <= 900
      const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce', hasTouch: mobile })
      page.setDefaultTimeout(6500)
      console.log("Checking", width)
      const errors = []
      page.on('pageerror', error => errors.push(error.message))
      const legacySettings = width === 1440 && editor
      if (legacySettings) {
        await page.addInitScript(() => {
          localStorage.setItem('dialkit:sticky-notes', JSON.stringify({
            version: 1,
            values: {
              fontFamily: 'Arial, Helvetica, sans-serif',
              bodyWeight: 700, codeNumberWeight: 600, titleWeight: 700, keywordWeight: 400,
              fontSize: 13, lineHeight: 1.55, padding: 22,
            },
          }))
        })
      }
      await page.goto(url)
      await page.locator('main > section').nth(8).waitFor({ state: 'attached' })
      assert.equal(await page.locator('main > section').count(), 9)
      await page.evaluate(() => document.fonts.ready)
      await check(page, width, mobile)
      assert.deepEqual(errors, [])
      if (width === 1440 || width === 390) {
        const badAssets = await page.locator('main img').evaluateAll(async images => {
          return (await Promise.all(images.map(async img => {
            img.loading = 'eager'
            try { await img.decode(); return null } catch { return img.getAttribute('src') }
          }))).filter(Boolean)
        })
        assert.deepEqual(badAssets, [], 'Portfolio image loading')
      }
      const team = page.locator('.context-team__pair')
      if (await team.count()) {
        const pairs = await team.evaluateAll(rows => rows.map(row => {
          const rowBox = row.getBoundingClientRect()
          const style = getComputedStyle(row)
          return {
            width: rowBox.width,
            border: [style.borderTopWidth, style.borderTopColor, style.borderLeftWidth, style.borderRightWidth, style.borderBottomWidth],
            padding: [style.paddingTop, style.paddingBottom],
            values: [...row.children].map(cell => {
              const title = cell.querySelector('dt').getBoundingClientRect()
              const body = cell.querySelector('dd').getBoundingClientRect()
              return [cell.querySelector('.indexed__id').textContent, title.y, body.y, cell.getBoundingClientRect().x]
            }),
          }
        }))
        assert.deepEqual(pairs.map(pair => pair.values.map(value => value[0])), [['A1','RQ1'],['A2','RQ2'],['A3','RQ3'],['A4']])
        for (const [index, pair] of pairs.entries()) {
          assert.equal(pair.width, pairs[0].width)
          assert.deepEqual(pair.padding, ['28px','28px'])
          assert.deepEqual(pair.border.slice(2), ['0px','0px','0px'])
          assert.equal(pair.border[0], index === 0 ? '0px' : '1px')
          if (index > 0) assert.equal(pair.border[1], 'rgb(230, 213, 220)')
          if (pair.values.length === 2) {
            const [a,b] = pair.values
            if (width >= 1024) {
              assert.equal(a[1], b[1])
              assert.equal(a[2], b[2])
              assert.ok(b[3] > a[3])
            } else {
              assert.equal(a[3], b[3])
              assert.ok(b[1] > a[2])
            }
          }
        }
      }
      const matrix = page.locator('.participant-matrix')
      if (await matrix.count()) {
        const table = await matrix.evaluate(el => {
          const list = el.querySelector('.participants')
          const style = getComputedStyle(list)
          const caption = el.querySelector('figcaption')
          const first = list.querySelector('li')
          const id = getComputedStyle(first.querySelector('.participant__id'))
          const title = getComputedStyle(first.querySelector('h4'))
          const body = getComputedStyle(first.querySelector('p'))
          const cells = [...list.children].map(cell => {
            const box = cell.getBoundingClientRect()
            const alias = cell.querySelector('.participant__id')
            return { alias: alias.textContent, x: box.left, y: box.top, width: box.width,
              height: box.height, padding: getComputedStyle(cell).paddingTop,
              inset: alias.getBoundingClientRect().top - box.top,
              background: getComputedStyle(cell).backgroundColor,
              border: getComputedStyle(cell).borderTopWidth }
          })
          return {
            cells,
            columns: style.gridTemplateColumns.split(' ').length,
            border: [style.borderTopWidth, style.borderRightWidth, style.borderBottomWidth, style.borderLeftWidth],
            gap: style.gap,
            colors: [style.borderTopColor, style.backgroundColor],
            typography: [id.fontFamily, id.fontSize, id.fontWeight, title.fontSize, title.fontWeight, body.fontSize, body.fontWeight],
            lineHeight: parseFloat(body.lineHeight) / parseFloat(body.fontSize),
            precedingGap: el.getBoundingClientRect().top - el.previousElementSibling.getBoundingClientRect().bottom,
            attribution: caption.textContent,
            captionBelow: caption.getBoundingClientRect().top > list.getBoundingClientRect().bottom,
          }
        })
        const columns = width >= 1280 ? 3 : width >= 768 ? 2 : 1
        assert.equal(table.columns, columns)
        assert.deepEqual(table.cells.map(cell => cell.alias), ['P01','P02','P03','P04','P05','P06'])
        assert.deepEqual(table.border, ['1px','1px','1px','1px'])
        assert.equal(table.gap, '1px')
        assert.deepEqual(table.colors, ['rgb(230, 213, 220)', 'rgb(230, 213, 220)'])
        assert.ok(table.cells.every((cell, i) => cell.background === 'rgb(255, 255, 255)' &&
          cell.border === '0px' && cell.padding === '28px' && Math.abs(cell.inset - 28) < 0.1 &&
          Math.abs(cell.width - table.cells[0].width) < 0.1 &&
          Math.abs(cell.y - table.cells[Math.floor(i / columns) * columns].y) < 0.1 &&
          Math.abs(cell.height - table.cells[Math.floor(i / columns) * columns].height) < 0.1))
        assert.match(table.typography[0], /Roboto Mono/)
        assert.deepEqual(table.typography.slice(1), ['12px','400','17px','500','14.5px','400'])
        assert.ok(Math.abs(table.lineHeight - 1.55) < 0.01)
        assert.equal(table.precedingGap, 44)
        assert.equal(table.captionBelow, true)
        assert.match(table.attribution, /Participant observation · My individual work/)
      }
      const evolution = page.locator('.concept-evolution')
      if (await evolution.count()) {
        await evolution.locator('.d-connector').nth(2).waitFor({state:'attached'})
        const composition = await evolution.evaluate(el => {
          const intro = el.querySelector('.concept-evolution__intro').getBoundingClientRect()
          const diagram = el.querySelector('.concept-evolution__diagram').getBoundingClientRect()
          const svg = el.querySelector('svg')
          const nodes = [...svg.querySelectorAll('.d-node')]
          const arrows = [...svg.querySelectorAll('.d-connector .d-path')]
          const credit = svg.querySelector('.d-contributor__personal')
          return {
            gap: diagram.top - intro.bottom,
            width: svg.getBoundingClientRect().width,
            column: diagram.width,
            names: nodes.map(node => node.querySelector('.d-contributor__name').textContent),
            font: getComputedStyle(credit.nextElementSibling).fontFamily,
            weight: getComputedStyle(credit.nextElementSibling).fontWeight,
            pink: getComputedStyle(credit).fill,
            headings: nodes.map(node => node.querySelector('.d-title tspan').y.baseVal[0].value),
            arrows: arrows.map((arrow, index) => {
              const length = arrow.getTotalLength()
              const start = nodes[index].getBBox()
              const end = nodes[index + 1].getBBox()
              return [length, arrow.getPointAtLength(length / 2).x, (start.x + start.width + end.x) / 2]
            }),
            disclaimerBelow: el.querySelector('.concept-evolution__disclaimer').getBoundingClientRect().top >
              el.querySelector('figcaption').getBoundingClientRect().bottom,
            duplicated: Boolean(el.querySelector('.pipeline')),
          }
        })
        assert.equal(composition.gap, 72)
        assert.deepEqual(composition.names, ['Esther','Ruby','Ruby + Echo','Team synthesis'])
        assert.match(composition.font, /Roboto Mono/)
        assert.equal(composition.weight, '400')
        assert.equal(composition.pink, 'rgb(243, 234, 237)')
        assert.equal(composition.disclaimerBelow, true)
        assert.equal(composition.duplicated, false)
        assert.equal(composition.arrows.length, 3)
        assert.ok(composition.arrows.every(([length]) => length >= 24 && length <= 32.1))
        if (width >= 1024) {
          assert.ok(Math.abs(composition.width - composition.column) < 0.1)
          assert.ok(composition.headings.every(y => y === composition.headings[0]))
          assert.ok(composition.arrows.every(([, center, expected]) => Math.abs(center - expected) < 0.1))
        }
      }
      const mapping = page.locator('.research-to-design')
      if (await mapping.count()) {
        await mapping.locator('.d-connector').nth(3).waitFor({state:'attached'})
        await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))
        const geometry = await mapping.evaluate(el => {
          const [copy, diagram] = el.querySelector('.research-to-design__row').children
          const range = document.createRange()
          range.selectNodeContents(copy.querySelector('p'))
          const firstLine = range.getClientRects()[0]
          const titles = [...diagram.querySelectorAll('.d-title')]
          const arrows = [...diagram.querySelectorAll('.d-connector .d-path')]
          const left = copy.getBoundingClientRect()
          const right = diagram.getBoundingClientRect()
          return {
            labelBefore: el.querySelector('h3').getBoundingClientRect().bottom <= left.top,
            ratio: left.width / (left.width + right.width),
            gutter: right.left - left.right,
            textAlign: firstLine.top - titles[0].getBoundingClientRect().top,
            stacked: right.top >= left.bottom,
            titleXs: titles.map(title => title.querySelector('tspan').x.baseVal[0].value),
            arrows: arrows.map(arrow => {
              const length = arrow.getTotalLength()
              return [length, arrow.getPointAtLength(length / 2).x, parseFloat(getComputedStyle(arrow).strokeWidth)]
            }),
          }
        })
        assert.equal(geometry.labelBefore, true)
        assert.equal(geometry.titleXs.length, 8)
        assert.equal(geometry.arrows.length, 4)
        assert.ok(geometry.arrows.every(([length, , stroke]) => length >= 24 && length <= 32.1 && stroke <= 1))
        if (width >= 1024) {
          assert.ok(Math.abs(geometry.ratio - 0.4) < 0.002)
          assert.ok(Math.abs(geometry.gutter - 72) < 0.1)
          assert.ok(Math.abs(geometry.textAlign) < 1, `First rendered line alignment: ${geometry.textAlign}px`)
          const [left, right] = geometry.titleXs
          assert.ok(geometry.titleXs.every((x, i) => Math.abs(x - (i % 2 ? right : left)) < 0.1))
          assert.ok(geometry.arrows.every(([length, x]) => Math.abs(x - (right - (length + 28) / 2)) < 0.1))
        } else {
          assert.equal(geometry.stacked, true)
        }
      }
      const gallery = page.getByRole('region', {name:'Original exploration screens', exact:true})
      if (await gallery.count()) {
        const geometry = await gallery.evaluate(el => {
          const rows = [...el.querySelectorAll('.prototype-gallery__row')]
          const edges = node => node.getBoundingClientRect()
          return {
            rows: rows.map(row => Array.from(row.querySelectorAll('.figure__frame'), frame => {
              const image = frame.querySelector('img')
              const size = edges(frame)
              const img = edges(image)
              const style = getComputedStyle(frame)
              const caption = frame.closest('figure').querySelector('.figure-caption')
              const divider = frame.closest('figure').querySelector('.figure-divider')
              return [size.x, size.width, img.width / img.height, img.width, style.borderTopColor,
                [style.borderTopWidth, style.borderRightWidth, style.borderBottomWidth, style.borderLeftWidth],
                edges(divider).width, edges(caption).x, edges(divider).top - size.bottom, edges(caption).top - edges(divider).bottom]
            })),
            headingGap: edges(el).top - edges(el.previousElementSibling).bottom,
            rowGap: edges(rows[1]).top - edges(rows[0]).bottom,
            scrollable: el.scrollWidth > el.clientWidth,
          }
        })
        assert.deepEqual(geometry.rows.map(row => row.length), [5, 5])
        assert.equal(geometry.headingGap, 36)
        assert.equal(geometry.rowGap, 56)
        assert.equal(geometry.scrollable, width <= 768)
        for (const [i, frame] of geometry.rows.flat().entries()) {
          const corresponding = geometry.rows[0][i % 5]
          assert.ok(Math.abs(frame[0] - corresponding[0]) < 0.1, 'Light and dark screen columns align')
          assert.ok(Math.abs(frame[1] - geometry.rows[0][0][1]) < 0.1)
          assert.ok(Math.abs(frame[2] - 393 / 852) < 0.001)
          assert.ok(Math.abs(frame[1] - frame[3] - 2) < 0.1, 'Single 1px outer border')
          assert.equal(frame[4], 'rgb(216, 216, 216)')
          assert.deepEqual(frame[5], ['1px', '1px', '1px', '1px'])
          assert.ok(Math.abs(frame[1] - frame[6]) < 0.1 && Math.abs(frame[0] - frame[7]) < 0.1)
          assert.ok(Math.abs(frame[8] - 12) < 0.1 && Math.abs(frame[9] - 8) < 0.1)
        }
        if (width === 390) {
          await gallery.focus()
          await page.keyboard.press('ArrowRight')
          await page.waitForFunction(() => document.querySelector('.prototype-gallery__scroll').scrollLeft > 0)
        }
      }
      const iterations = page.locator('.prototype-iteration')
      if (await iterations.count()) {
        assert.equal(await iterations.count(), 2)
        for (const iteration of await iterations.all()) {
          const metrics = await iteration.evaluate(el => {
            const tags = el.querySelector('.prototype-iteration__tags')
            const copy = el.querySelector('.copy')
            const gallery = el.querySelector('.prototype-gallery__scroll')
            const label = getComputedStyle(tags.querySelector('li'))
            const width = node => node.getBoundingClientRect().width
            return {
              afterCopy: tags.getBoundingClientRect().top - copy.getBoundingClientRect().bottom,
              beforeGallery: gallery.getBoundingClientRect().top - tags.getBoundingClientRect().bottom,
              font: label.fontFamily,
              weight: label.fontWeight,
              widths: [...gallery.querySelectorAll('.figure__frame')].map(width),
              originalsOnly: !el.querySelector('img[src*="-overview"]'),
            }
          })
          assert.deepEqual([metrics.afterCopy, metrics.beforeGallery, metrics.weight], [24,44,'400'])
          assert.match(metrics.font, /Roboto Mono/)
          assert.equal(metrics.widths.length, 4)
          assert.ok(metrics.widths.every(width => Math.abs(width - metrics.widths[0]) < 0.1))
          assert.equal(metrics.originalsOnly, true)
        }
        assert.equal(await iterations.first().getByRole('link', {name:'View complete prototype flow ↗'}).count(), 1)
      }
      const captionWidths = await page.locator('#design-response .device').evaluateAll(figures =>
        figures.flatMap(figure => {
          const caption = figure.querySelector('.figure-caption')
          const frame = figure.querySelector('.figure__frame')
          return caption && frame && frame.getBoundingClientRect().width > 0
            ? [Math.abs(caption.getBoundingClientRect().width - frame.getBoundingClientRect().width)]
            : []
        }),
      )
      assert.ok(captionWidths.length > 0 && captionWidths.every(diff => diff < 1), 'Prototype captions align to the screens')
      const decisions = page.locator('#design-response .decision-layout')
      if (await decisions.count()) {
        const layout = await decisions.evaluateAll(items => items.map(item => {
          const frames = [...item.querySelectorAll('.figure__frame')]
          const [group, copy] = [...item.children].map(el => el.getBoundingClientRect())
          const style = getComputedStyle(item)
          return {
            frames: frames.map(el => {
              const box = el.getBoundingClientRect()
              return [box.x, box.width, box.height]
            }),
            left: group.left,
            width: group.width,
            right: group.right,
            top: group.top,
            bottom: group.bottom,
            textLeft: copy.left,
            textTop: copy.top,
            titleLeft: item.querySelector('h3').getBoundingClientRect().left,
            textGap: parseFloat(style.columnGap),
            internalGap: parseFloat(getComputedStyle(item.firstElementChild).columnGap),
            frameHeight: parseFloat(style.getPropertyValue('--prototype-screen-height')),
            linked: item.querySelector('.marker[href]')?.getAttribute('href') === '#' + item.lastElementChild.id,
          }
        }))
        assert.deepEqual(layout.map(row => row.frames.length), [1,2,2,1])
        for (const row of layout) {
          assert.ok(Math.abs(row.width - layout[0].width) < 0.1)
          assert.ok(Math.abs(row.textLeft - layout[0].textLeft) < 0.1)
          assert.ok(Math.abs(row.titleLeft - row.textLeft) < 0.1)
          assert.ok(Math.abs(row.frames[0][0] - row.left) < 0.1)
          assert.ok(Math.abs(row.width - row.frames[0][1] * 2 - row.internalGap) < 0.1)
          assert.equal(row.textGap, 56)
          assert.equal(row.linked, true)
          if (width >= 1024) {
            assert.ok(Math.abs(row.textLeft - row.right - row.textGap) < 0.1)
            assert.ok(Math.abs(row.top - row.textTop) < 0.1)
            assert.ok(Math.abs(row.frames[0][2] - row.frameHeight) < 1)
          } else {
            assert.ok(row.textTop >= row.bottom)
          }
        }
      }
      if (width === 1440 || width === 390) await checkPreviewFonts(page)
      if (width === 1440) await checkResearchNoteFonts(page, legacySettings)
      if (width === 1440 && editor) await page.locator('.dk-shell__search').waitFor({ state: 'attached' })
      if (width === 1440 && !editor) assert.equal(await page.locator('.dk-shell__search').count(), 0)
      if (await page.locator('.toc').count()) {
        if (width > 1024) {
          const nav = page.locator('.toc')
          assert.equal(await nav.locator('a').count(), 9)
          await nav.locator('.toc__dot').first().hover()
          assert.equal(await nav.locator('.toc__label').last().evaluate(el => getComputedStyle(el).opacity), '1')
          const conceptLink = nav.locator('a[href="#concept"]')
          await conceptLink.click()
          await page.waitForFunction(() => location.hash === '#concept')
          assert.notEqual(await page.evaluate(() => document.activeElement?.closest('section')?.id), 'concept')
          const material = await nav.evaluate(el => {
            const style = getComputedStyle(el, '::before')
            return [style.backdropFilter, style.borderRightWidth,
                    Number(getComputedStyle(el, '::after').opacity), style.backgroundColor]
          })
          assert.deepEqual(material.slice(0, 3), ['blur(28px)', '0px', 0.015])
          assert.match(material[3], /0\.45\)$/)
          await conceptLink.focus()
          await page.keyboard.press('Enter')
          await page.waitForFunction(() => document.activeElement?.closest('section')?.id === 'concept')
          assert.equal(await page.evaluate(() => getComputedStyle(document.activeElement).outlineStyle), 'none')
          assert.equal(await nav.locator('a[aria-current]').getAttribute('href'), '#concept')
          assert.deepEqual(await nav.locator('a[aria-current] .toc__dot').evaluate(el => {
            const style = getComputedStyle(el)
            return [style.backgroundColor, style.outlineStyle, style.outlineWidth]
          }), ['rgb(243, 234, 237)', 'solid', '1px'])
          await page.locator('#design-response').evaluate(el => el.scrollIntoView())
          await page.waitForFunction(() => document.querySelector('.toc [aria-current]')?.getAttribute('href') === '#design-response')
        } else {
          const button = page.getByRole('button', { name: 'Contents', exact: true })
          await button.click()
          await page.locator('#contents-menu-list a[href="#concept"]').click()
          assert.equal(await button.getAttribute('aria-expanded'), 'false')
          await page.waitForFunction(() => location.hash === '#concept')
          assert.notEqual(await page.evaluate(() => document.activeElement?.closest('section')?.id), 'concept')
        }
      }
      if ([1440, 390].includes(width)) {
        const notes = await page.locator('.collapsible-evidence').all()
        for (const evidence of notes) {
          const button = evidence.locator('.collapsible-evidence__toggle')
          await button.click()
          const geometry = await evidence.evaluate(el => {
            const edges = node => {
              const box = node.getBoundingClientRect()
              return [box.left, box.right]
            }
            const note = el.querySelector('.sticky-note')
            const finding = el.closest('.tl-finding')
            const css = getComputedStyle(note)
            return {
              note: edges(note), text: edges(finding.querySelector('.tl-finding__text')),
              parent: edges(finding), caption: edges(el.querySelector('.figure-caption')),
              box: css.boxSizing, height: css.maxHeight, overflow: css.overflowY,
            }
          })
          assert.deepEqual(geometry.note, geometry.parent)
          assert.deepEqual(geometry.note, geometry.text)
          assert.deepEqual(geometry.caption, geometry.note)
          assert.equal(geometry.box, 'border-box')
          assert.equal(geometry.height, '225px')
          assert.equal(geometry.overflow, 'auto')
          await button.click()
        }
      }
      if (width === 390 && await page.locator('.collapsible-evidence').count()) {
        const evidence = page.locator('.collapsible-evidence')
        const first = evidence.nth(0)
        const second = evidence.nth(1)
        assert.equal(await page.getByRole('button', { name: 'View research note' }).count(), 2)
        assert.equal(await page.locator('.collapsible-evidence figcaption:visible').count(), 0)
        await first.getByRole('button').focus()
        await page.keyboard.press('Enter')
        const note = first.locator('.sticky-note')
        assert.equal(await second.getByRole('button').getAttribute('aria-expanded'), 'false')
        assert.equal(await first.getByRole('button').getAttribute('aria-expanded'), 'true')
        assert.equal(await first.locator('figcaption').isVisible(), true)
        const scroll = await note.evaluate(el => {
          const style = getComputedStyle(el)
          return [el.getBoundingClientRect().height <= innerHeight / 4,
                  el.scrollHeight > el.clientHeight,
                  style.overscrollBehaviorY, style.overflowY, style.fontWeight]
        })
        assert.deepEqual(scroll, [true, true, 'contain', 'auto', '400'])
        await note.focus()
        await page.keyboard.press('ArrowDown')
        await page.waitForFunction(() => document.activeElement?.scrollTop > 0)
        await second.getByRole('button').click()
        assert.equal(await page.getByRole('button', { name: 'Hide research note' }).count(), 2)
        await first.getByRole('button').click()
        assert.equal(await first.locator('figcaption').isVisible(), false)
      }
      await checkReflectionNavigation(page, width, editor)
      await page.goto(url + '/reflection/')
      await page.locator('#cover-title').waitFor()
      assert.deepEqual(errors, [])
      await page.close()
      console.log(`${path.basename(root)} at ${width}px passed`)
    }
  } finally {
    await browser.close()
  }
}
go().catch(error => { console.error(error); process.exitCode = 1 }).finally(() => server.close())
