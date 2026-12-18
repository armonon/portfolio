import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { renderRouteHtml } from '../vite.config'

// Check the complete tag, not just a substring: malformed attribute boundaries
// can otherwise hide a truncated description behind apparently correct prices.
function expectMeta(html: string, selector: string, escapedValue: string) {
  const tags = html.match(/<meta\b[^>]*>/g) ?? []
  const found = tags.filter((tag) => tag.includes(`${selector} `))
  assert.equal(found.length, 1, `Exactly one ${selector}`)
  assert.equal(found[0], `<meta ${selector} content="${escapedValue}" />`)
}

const template = readFileSync('index.html', 'utf8')
const text = 'Websites $150 & "Studio" — projects $1,500+; $1 $& $`'
const escapedText = 'Websites $150 &amp; &quot;Studio&quot; — projects $1,500+; $1 $&amp; $`'
const body = '<p>Package $150 / $1,500+ / $&amp; / $1 / $`.</p>'
const html = renderRouteHtml(template, {
  path: '/test-$150',
  title: text,
  description: text,
  heading: text,
  image: '/offers/$150.png?name="studio"&version=1',
  imageWidth: 1254,
  imageHeight: 1254,
  body,
})

for (const selector of ['name="description"', 'property="og:description"', 'name="twitter:description"', 'property="og:title"', 'name="twitter:title"']) {
  expectMeta(html, selector, escapedText)
}
for (const selector of ['property="og:image"', 'name="twitter:image"']) {
  expectMeta(html, selector, 'https://armonnasiri.com/offers/$150.png?name=&quot;studio&quot;&amp;version=1')
}
expectMeta(html, 'property="og:url"', 'https://armonnasiri.com/test-$150')
expectMeta(html, 'property="og:image:width"', '1254')
expectMeta(html, 'property="og:image:height"', '1254')
assert.ok(html.includes(`<title>${escapedText}</title>`))
assert.ok(html.includes(`<h1>${escapedText}</h1>${body}`))
assert.equal((html.match(/<div id="root">/g) ?? []).length, 1)
console.log('✓ Route HTML preserves literal prices, replacement tokens, quotes, and ampersands')

if (process.argv.includes('--built')) {
  const services = readFileSync('dist/services.html', 'utf8')
  const description = 'Website, online store, SEO and app packages by Armon Nasiri, from a focused three-page site to complex builds. Scope and quote agreed together.'
  for (const selector of ['name="description"', 'property="og:description"', 'name="twitter:description"']) {
    expectMeta(services, selector, description)
  }
  for (const selector of ['property="og:title"', 'name="twitter:title"']) {
    expectMeta(services, selector, 'Website, App &amp; SEO Packages — Armon Nasiri')
  }
  assert.ok(services.includes('<title>Website, App &amp; SEO Packages — Armon Nasiri</title>'))
  assert.ok(services.includes('<h3>Three-page website</h3>'))
  assert.ok(services.includes('<h3>Complex projects</h3>'))
  // No prices anywhere on the built site's pages
  for (const file of ['index.html', 'services.html', 'work.html', 'hire.html', 'apps.html']) {
    const page = readFileSync(`dist/${file}`, 'utf8').replace(/<script[\s\S]*?<\/script>/g, '')
    assert.ok(!/\$\s?\d/.test(page), `${file} still shows a price`)
  }
  console.log('✓ Built services HTML has complete package metadata, escaped titles and no prices')
}
