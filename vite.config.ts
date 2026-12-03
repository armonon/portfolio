import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { caseStudies } from './src/cases'
import { appCatalogue } from './src/showcase'
import { caseDetails } from './src/caseDetails'
import { families, services } from './src/services'
import { pricingNote, pricingPackages } from './src/pricing'
import { entry, STATUS } from './src/registry'

const SITE = 'https://armonnasiri.com'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

type RouteMeta = { path: string; title: string; description: string; image: string; imageWidth?: number; imageHeight?: number; heading: string; body: string; ld?: object }

// One static HTML file per route, so link previews and search engines see the right
// title, description and share image for every page (the app still renders client-side).
function routeMeta(): RouteMeta[] {
  const routes: RouteMeta[] = [
    {
      path: '/work',
      title: 'Work — Armon Nasiri',
      description: `${caseStudies.length} step-by-step walkthroughs recorded live from real apps, websites and tools, plus every other project and client site.`,
      image: '/og/work.jpg',
      heading: 'All the work',
      body: caseStudies.map((c) => `<li><a href="/work/${c.slug}">${esc(c.title)}</a> — ${esc(c.kind)}</li>`).join('')
    },
    {
      path: '/apps',
      title: `${appCatalogue.length} apps — Armon Nasiri`,
      description: `${appCatalogue.length} apps designed and built by Armon Nasiri: creative tools, audio, productivity, community and AI. Most run free in the browser.`,
      image: '/og/apps.jpg',
      heading: `${appCatalogue.length} apps and counting`,
      body: appCatalogue.map((a) => `<li>${esc(a.name)} — ${esc(a.line)}${entry(a.name) ? ` (${STATUS[entry(a.name)!.status].label})` : ''}</li>`).join('')
    },
    {
      path: '/services',
      title: 'Website, App & SEO Packages — Armon Nasiri',
      description: 'Three-page websites $150; larger sites around $500; ecommerce $700; SEO $150; apps $1,000; complex projects $1,500+. Explore packages with Armon Nasiri.',
      image: '/photos/services/websites-apps-offer.png',
      imageWidth: 1254,
      imageHeight: 1254,
      heading: 'Website, app & SEO packages',
      body: '<section id="pricing"><h2>Services &amp; pricing</h2>' + pricingPackages.map((offer) => `<article><h3>${esc(offer.title)} — ${esc(offer.price)}</h3><p>${esc(offer.qualifier)}. ${esc(offer.description)}</p><ul>${offer.includes.map((item) => `<li>${esc(item)}</li>`).join('')}</ul></article>`).join('') + `<p>${esc(pricingNote)}</p><p><a href="#contact">Discuss your project</a></p></section>` + families.map((f) => `<h2>${esc(f.title)}</h2><p>${esc(f.line)}</p><ul>${f.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`).join('') +
        `<h2>Everything else</h2><ul>${services.map((x) => `<li>${esc(x.title)}</li>`).join('')}</ul>`
    },
    {
      path: '/tools',
      title: 'Free tools — Armon Nasiri',
      description: 'Free browser tools built by Armon Nasiri: file conversion, background removal, captions, stem separation and more. Files stay on your device.',
      image: '/og/converter.jpg',
      heading: 'Free tools',
      body: '<p>Converter, Cutout, Captions, Split and more, free in the browser.</p>'
    },
    {
      path: '/hire',
      title: 'For engineering teams — Armon Nasiri',
      description: 'Background, specialties, engineering case studies and public repositories of Armon Nasiri, a product designer and engineer in Los Angeles.',
      image: '/og-image.jpg',
      heading: 'For engineering teams',
      body: '<p>Product engineer working across TypeScript and React, Rust and C++, serverless back-ends and on-device AI.</p><h2>Core skills</h2><p>TypeScript, JavaScript, Python, SQL, Rust, C++, React, Next.js, Tailwind CSS, three.js, REST APIs, Node.js serverless functions, Stripe, PostgreSQL, SQLite, LLM integration, AI agents, pandas, scikit-learn, TensorFlow, Tauri, Electron, automated testing, CI/CD.</p><h2>TrackFlow · Talent Pipeline Tracker</h2><p>Applicant-tracking dashboard built with Next.js, React 19, TypeScript and Tailwind CSS, with full REST API CRUD (4Geeks Academy project).</p><p><a href="https://github.com/armonon/talent-pipeline-tracker">TrackFlow source</a> · <a href="https://github.com/armonon">GitHub</a></p>'
    }
  ]
  for (const c of caseStudies) {
    const desc = c.summary.length > 158 ? c.summary.slice(0, 155).replace(/\s+\S*$/, '') + '…' : c.summary
    routes.push({
      path: `/work/${c.slug}`,
      title: `${c.title} — Armon Nasiri`,
      description: desc,
      image: `/og/${c.slug}.jpg`,
      heading: c.title,
      body: `<p>${esc(c.kind)}</p><p>${esc(c.summary)}</p>${caseDetails[c.slug] ? `<h2>The problem</h2><p>${esc(caseDetails[c.slug].problem)}</p>` : ''}<ul>${c.features.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>${c.url ? `<p><a href="${esc(c.url)}">${esc(c.urlLabel ?? 'Open it live')}</a></p>` : ''}`,
      ld: caseLd(c.slug, c.title, desc, c.url)
    })
  }
  return routes
}

// CreativeWork / SoftwareApplication data for case-study pages. Statuses come from the registry.
function caseLd(slug: string, title: string, description: string, url?: string) {
  const reg = entry(slug) ?? entry(title)
  const isApp = reg?.type === 'app'
  const d = caseDetails[slug]
  return {
    '@context': 'https://schema.org',
    '@type': isApp ? 'SoftwareApplication' : 'CreativeWork',
    name: title,
    description,
    url: `${SITE}/work/${slug}`,
    image: `${SITE}/og/${slug}.jpg`,
    author: { '@type': 'Person', name: 'Armon Nasiri', url: `${SITE}/` },
    ...(isApp ? { applicationCategory: 'MultimediaApplication' } : {}),
    ...(url ? { sameAs: url } : {}),
    ...(d?.source ? { codeRepository: d.source.href } : {}),
    ...(d?.tech ? { keywords: d.tech.join(', ') } : {})
  }
}

// Callback replacements preserve literal dollar sequences in prices and copy.
// A replacement string would interpret "$1", "$&", and similar text as match tokens.
export function renderRouteHtml(template: string, r: RouteMeta) {
  const url = SITE + r.path
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${esc(r.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, (_match, before, after) => `${before}${esc(r.description)}${after}`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, (_match, before, after) => `${before}${esc(url)}${after}`)
          // The homepage hero image is preloaded in index.html; other pages don't show it
          .replace(/\s*<link rel="preload" as="image"[^>]*>/, '')
    .replace(/(<meta property="og:url" content=")[^"]*(")/, (_match, before, after) => `${before}${esc(url)}${after}`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, (_match, before, after) => `${before}${esc(r.title)}${after}`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, (_match, before, after) => `${before}${esc(r.description)}${after}`)
    .replace(/(<meta property="og:image" content=")[^"]*(")/, (_match, before, after) => `${before}${esc(SITE + r.image)}${after}`)
    .replace(/(<meta property="og:image:width" content=")[^"]*(")/, (_match, before, after) => `${before}${r.imageWidth ?? 1200}${after}`)
    .replace(/(<meta property="og:image:height" content=")[^"]*(")/, (_match, before, after) => `${before}${r.imageHeight ?? 630}${after}`)
    .replace(/(<meta name="twitter:title" content=")[^"]*(")/, (_match, before, after) => `${before}${esc(r.title)}${after}`)
    .replace(/(<meta name="twitter:description" content=")[^"]*(")/, (_match, before, after) => `${before}${esc(r.description)}${after}`)
    .replace(/(<meta name="twitter:image" content=")[^"]*(")/, (_match, before, after) => `${before}${esc(SITE + r.image)}${after}`)
    // Case studies get their own structured data; other pages keep the site-wide graph
    .replace(/<script type="application\/ld\+json" id="ld-site">[\s\S]*?<\/script>/, (m) => (r.ld ? `<script type="application/ld+json">${JSON.stringify(r.ld).replace(/</g, '\\u003c')}</script>` : m))
  html = html.replace(
    /<div id="root">[\s\S]*?<\/div>\s*(?=<\/body>|<script)/,
    () => `<div id="root"><main style="font-family:system-ui,sans-serif;max-width:40rem;margin:0 auto;padding:4rem 1.25rem"><p><a href="/">Armon Nasiri</a></p><h1>${esc(r.heading)}</h1>${r.body.startsWith('<li>') ? `<ul>${r.body}</ul>` : r.body}</main></div>\n    `
  )
  return html
}

function seoPages(): Plugin {
  let outDir = 'dist'
  return {
    name: 'seo-pages',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir
    },
    closeBundle() {
      const template = readFileSync(join(outDir, 'index.html'), 'utf8')
      const routes = routeMeta()
      for (const r of routes) {
        const html = renderRouteHtml(template, r)
        // Flat files (work/sattari.html, not work/sattari/index.html): Netlify serves them at
        // the clean URL with no trailing-slash redirect, matching the canonical address.
        const file = join(outDir, `${r.path.slice(1)}.html`)
        mkdirSync(dirname(file), { recursive: true })
        writeFileSync(file, html)
      }
      // Netlify serves 404.html (with a 404 status) for unknown URLs; the app then shows its own not-found page.
      writeFileSync(
        join(outDir, '404.html'),
        template
          .replace(/<title>[\s\S]*?<\/title>/, '<title>Page not found — Armon Nasiri</title>')
          .replace(/<link rel="canonical"[^>]*>/, '<meta name="robots" content="noindex" />')
      )
      const today = new Date().toISOString().slice(0, 10)
      const urls = ['/', ...routes.map((r) => r.path)]
      writeFileSync(
        join(outDir, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
          .map((u) => `  <url><loc>${SITE}${u === '/' ? '/' : u}</loc><lastmod>${today}</lastmod><priority>${u === '/' ? '1.0' : u.startsWith('/work/') ? '0.7' : '0.8'}</priority></url>`)
          .join('\n')}\n</urlset>\n`
      )
    }
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), seoPages()],
  define: { __HAS_RESUME__: JSON.stringify(existsSync('public/resume.pdf')) },
  server: process.env.PORT ? { port: Number(process.env.PORT), strictPort: true } : undefined,
})
