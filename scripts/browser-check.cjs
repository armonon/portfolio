// End-to-end browser check for the built site. Needs Playwright with Chromium.
//   npx vite preview --port 4173 &   then   NODE_PATH=$(npm root -g) node scripts/browser-check.cjs [baseUrl]
// Nothing is ever sent: /api/contact is intercepted.
const { chromium, devices } = require('playwright');

const BASE = process.argv[2] || 'http://localhost:4173';
let pass = 0, fail = 0;
const ok = (cond, msg, extra = '') => { cond ? pass++ : fail++; console.log(`${cond ? '✓' : '✗'} ${msg}${!cond && extra ? '  — ' + extra : ''}`); };
const blockPreviewToolbar = (ctx) => ctx.route(/app\.netlify\.com|cdn\.segment\.com|bugsnag\.com|\/\.netlify\/scripts\/cdp/, (r) => r.abort());

// Homepage sections, top to bottom, with the number each must show (null = unnumbered).
const HOME = [
  ['hero', null], ['plugins', '01'], ['sattari', '02'], ['reel', null], ['work', '03'], ['evidence', '04'],
  ['social', '05'], ['tools', '06'], ['websites', '07'], ['ai-video', '08'], ['agents', '09'], ['expertise', '10'], ['pricing', null], ['services', '11'],
  ['process', '12'], ['about', '13'], ['contact', '14']
];
const ROUTES = ['/', '/work', '/work/music-plugins', '/work/breakthyrule-eden', '/work/sattari', '/work/skybound', '/work/synthesis', '/apps', '/tools', '/services', '/hire'];

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await blockPreviewToolbar(ctx);
  await ctx.route('**/api/contact', (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' }));
  const p = await ctx.newPage();
  const errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  p.on('console', (m) => m.type() === 'error' && !/net::ERR_FAILED|status of 404/.test(m.text()) && errors.push(m.text()));

  await p.goto(BASE + '/', { waitUntil: 'load' });
  await p.waitForTimeout(1500);

  // 1. Every homepage section exists, in order, with its number.
  const tops = await p.evaluate((ids) => ids.map((id) => { const el = document.getElementById(id); return el ? el.getBoundingClientRect().top + scrollY : null; }), HOME.map(([id]) => id));
  HOME.forEach(([id], i) => ok(tops[i] !== null, `homepage has #${id}`));
  ok(tops.every((t, i) => i === 0 || (t !== null && tops[i - 1] !== null && t > tops[i - 1])), 'homepage sections are in the intended order');
  for (const [id, n] of HOME.filter(([, n]) => n)) {
    const shown = await p.evaluate((id) => {
      const sec = document.getElementById(id);
      const span = [...(sec?.querySelectorAll('span') || [])].find((s) => /^\d\d$/.test(s.textContent.trim()) && s.nextElementSibling?.textContent.trim() === '/');
      return span ? span.textContent.trim() : null;
    }, id);
    ok(shown === n, `#${id} is numbered ${n}`, String(shown));
  }

  // 2. Restored sections show their real content.
  const has = async (sel, text) => (await p.locator(sel).filter({ hasText: text }).count()) > 0;
  ok(await has('#social', 'The Circle'), 'Social & messaging: The Circle + NOW');
  ok(await p.locator('#tools input[type="search"], #tools input').count() > 0, 'Free tools: search box');
  ok(await has('#websites', 'BREAKTHYRULE') && (await has('#websites', 'Synthesis')), 'Websites: BREAKTHYRULE Eden + Synthesis walkthroughs');
  ok(await p.locator('#sattari button[aria-pressed]').count() >= 3, 'Sattari: tabbed showcase');
  ok(await p.locator('section[aria-label="More work"] a[href="/work"]').count() === 1, 'All-work band');
  ok(await p.locator('#plugins li').count() === 11, 'Music plugins: all 11 plugins');
  ok(await p.locator('#plugins img[src^="/photos/plugins/"]').count() === 11, 'Music plugins: every plugin window image');
  ok(await has('#ai-video', 'generated'), 'AI video ad + art gallery');
  ok(await has('#agents', 'agent'), 'Local AI agents');
  ok(await p.locator('#services li button[aria-expanded]').count() >= 5, 'Services: full expandable list');
  ok(await p.locator('#about .rail h3').count() >= 6, 'About: capabilities grid');
  ok(await p.locator('#about').filter({ hasText: 'Founder' }).count() > 0, 'About: experience');
  ok(await p.locator('#work .rail > article').count() === 6, 'Selected work: six projects');
  ok(await p.locator('#full-apps').count() === 1, 'Evidence: full apps band');
  ok(await p.locator('#pricing article').count() >= 2, 'Services & pricing packages');

  // 3. New BREAKTHYRULE screens in the Eden walkthrough.
  const edenRooms = await p.locator('#websites article').filter({ hasText: 'BREAKTHYRULE' }).first().locator('button[aria-pressed]').allInnerTexts();
  for (const room of ['Codex', 'Shop', 'Garment Lab', 'Eden', 'Walk', 'Beyond Eden', 'Modes']) ok(edenRooms.includes(room), `Eden walkthrough has "${room}"`, edenRooms.join(','));
  const lab = p.locator('#websites article').filter({ hasText: 'BREAKTHYRULE' }).first().getByRole('button', { name: 'Garment Lab', exact: true });
  await lab.click();
  await p.waitForTimeout(1200);
  ok(await p.locator('#websites img[src="/photos/walkthrough/btr-garment-lab.jpg"]').evaluate((i) => i.complete && i.naturalWidth > 0).catch(() => false), 'Garment Lab screenshot loads');

  // 4. Old single-page anchors land on the homepage sections again.
  for (const id of ['websites', 'social', 'tools', 'sattari', 'agents', 'services', 'ai-video']) {
    await p.goto(`${BASE}/#${id}`, { waitUntil: 'load' });
    // Same-page hash changes smooth-scroll natively, which takes longer for far sections: wait for arrival.
    const inView = await p.waitForFunction((id) => { const r = document.getElementById(id)?.getBoundingClientRect(); return !!r && r.top < innerHeight && r.bottom > 0 && r.top > -200; }, id, { timeout: 4000 }).then(() => true, () => false);
    ok(new URL(p.url()).pathname === '/' && inView, `/#${id} scrolls to the homepage section`);
  }

  // 5. Nav highlights the right item while scrolling the homepage.
  await p.goto(BASE + '/', { waitUntil: 'load' });
  for (const [id, label] of [['websites', 'Work'], ['services', 'Services'], ['about', 'About']]) {
    await p.evaluate((id) => document.getElementById(id).scrollIntoView({ behavior: 'instant' }), id);
    await p.waitForTimeout(600);
    const cur = await p.locator('nav[aria-label=Main] [aria-current]').allInnerTexts();
    ok(cur.includes(label), `nav marks "${label}" at #${id}`, cur.join(','));
  }

  // 6. Every route: one h1, no skipped heading levels, no horizontal overflow (5 widths).
  for (const width of [360, 390, 768, 1024, 1440]) {
    const c = await browser.newContext({ viewport: { width, height: 900 } });
    await blockPreviewToolbar(c);
    const pg = await c.newPage();
    pg.on('pageerror', (e) => errors.push(`${width}: ${e.message}`));
    for (const r of width === 1440 || width === 390 ? ROUTES : ['/', '/work/breakthyrule-eden']) {
      await pg.goto(BASE + r, { waitUntil: 'load' });
      await pg.waitForTimeout(500);
      const info = await pg.evaluate(() => {
        const hs = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter((h) => h.offsetParent || h.classList.contains('sr-only')).map((h) => +h.tagName[1]);
        let skip = null;
        for (let i = 1; i < hs.length; i++) if (hs[i] > hs[i - 1] + 1) { skip = `h${hs[i - 1]}→h${hs[i]}`; break; }
        return { h1: document.querySelectorAll('h1').length, skip, over: document.documentElement.scrollWidth - innerWidth };
      });
      ok(info.h1 === 1 && !info.skip && info.over <= 0, `${width}px ${r}: one h1, heading order, no overflow`, JSON.stringify(info));
    }
    await c.close();
  }

  // 7. Every internal link on the main pages resolves to a real page.
  const seen = new Set();
  for (const r of ['/', '/work', '/services', '/hire']) {
    await p.goto(BASE + r, { waitUntil: 'load' });
    (await p.evaluate(() => [...document.querySelectorAll('a[href^="/"]')].map((a) => a.getAttribute('href')))).forEach((h) => seen.add(h.split('#')[0] || '/'));
  }
  const broken = [];
  for (const h of seen) {
    if (/\.(pdf|mp4|jpg|png|zip|dmg)$/.test(h) || h.startsWith('/downloads/')) { const res = await p.request.head(BASE + h); if (!res.ok()) broken.push(`${h} ${res.status()}`); continue; }
    await p.goto(BASE + h, { waitUntil: 'domcontentloaded' });
    await p.waitForTimeout(250);
    if ((await p.locator('h1').first().innerText().catch(() => '')).includes('doesn’t exist')) broken.push(h);
  }
  ok(broken.length === 0, `${seen.size} internal links resolve`, broken.join(', '));

  ok(errors.length === 0, 'no page or console errors', errors.slice(0, 3).join(' ; '));
  await browser.close();
  console.log(`\n${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})();
