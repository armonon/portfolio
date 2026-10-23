#!/usr/bin/env python3
"""Deterministic static additions. No framework, external service, or model call."""
from pathlib import Path
from html import escape as e
import json
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'public/software';OUT.mkdir(exist_ok=True)
data=json.loads((ROOT/'content/software.json').read_text());products=data['products'];byid={p['slug']:p for p in products}
def shell(title,description,path,body):
 return f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#f3f2ec"><title>{e(title)} — Armon Nasiri</title><meta name="description" content="{e(description,quote=True)}"><link rel="canonical" href="https://armonnasiri.com{path}"><meta property="og:type" content="website"><meta property="og:title" content="{e(title,quote=True)} — Armon Nasiri"><meta property="og:description" content="{e(description,quote=True)}"><meta property="og:url" content="https://armonnasiri.com{path}"><meta name="twitter:card" content="summary"><link rel="icon" href="/favicon.svg"><link rel="stylesheet" href="/software/software.css">{'<link rel="stylesheet" href="/software/breakthyrule/feature.css">' if path=='/software/breakthyrule/' else ''}</head>
<body{' class="btr-page"' if path=='/software/breakthyrule/' else ''}><a class="skip" href="#main">Skip to content</a><header><a class="brand" href="/"><span class="mark" aria-hidden="true">a</span> Armon Nasiri</a><nav aria-label="Main"><a href="/">Portfolio</a><a href="/software/" {'aria-current="page"' if path=='/software/' else ''}>Software</a><a href="/#/product-radar">Product Radar</a></nav></header><main id="main">{body}</main><footer><p>Independent software by Armon Nasiri.</p><a href="/software/">Software directory</a><a href="/">Back to portfolio ↗</a><p class="fine">Status reviewed 23 October 2026. Development projects are labeled individually.</p></footer></body></html>'''
def component(x):
 slug=x['slug'];target=slug if slug in byid else ('sattari-'+slug if 'sattari-'+slug in byid else None)
 name=e(x['name'].replace('${kind}','FX / Instrument'))
 return f'<li id="component-{slug}">'+(f'<a href="/software/{target}/">{name}</a>' if target else name)+'</li>'
def card(p):
 return f'''<article class="card" data-family="{e(p['family'])}" data-status="{e(p['status'])}" data-search="{e((p['name']+' '+p['summary']+' '+p['family']).lower(),quote=True)}"><div class="card-top"><span>{e(p['family'])}</span><span class="status">{e(p['status'])}</span></div><h2><a href="/software/{p['slug']}/">{e(p['name'])}<span aria-hidden="true"> ↗</span></a></h2><p>{e(p['summary'])}</p><div class="card-foot">{e(' · '.join(p['platforms']) or 'In preparation')}</div></article>'''
filters=''.join(f'<option>{e(s)}</option>' for s in sorted({p['status'] for p in products}))
families=''.join(f'<option>{e(s)}</option>' for s in sorted({p['family'] for p in products}))
body=f'''<section class="hero"><p class="eyebrow">Independent tools / an evolving body of work</p><h1>Made for the<br><em>work you make.</em></h1><div class="intro"><p>Creative tools, audio experiments and focused utilities. Explore what each project does today, and what is still being built.</p><p class="note">A working catalog, with clear boundaries.<br>Beta, internal build, local prototype and concept are different stages.</p></div></section><section aria-labelledby="directory"><div class="section-heading"><h2 id="directory">The software directory</h2><span class="mono">Design / sound / everyday</span></div><form class="filters" role="search" onsubmit="return false"><label>Find a tool<input id="search" type="search" placeholder="Try tuning, layers, books…" autocomplete="off"></label><label>Family<select id="family"><option value="">All families</option>{families}</select></label><label>Stage<select id="stage"><option value="">All stages</option>{filters}</select></label><button type="reset">Clear filters</button></form><p class="fine" id="results" role="status" aria-live="polite">Browse all listed projects.</p><div class="grid">{''.join(card(p) for p in products)}</div><p id="empty" hidden>No matching projects. Try another term or clear the filters.</p></section><aside class="catalog-note"><h2>One family. Many connected tools.</h2><p>Small tools and shared audio processors live with their parent product. The Sattari family page maps its source components without treating every wrapper as a separate released app.</p><a class="button" href="/software/sattari-audio/">Explore Sattari Audio ↗</a><p class="fine">This directory covers the projects reviewed so far. Older experiments and products with unresolved ownership or source evidence are still being reconciled.</p></aside><script src="/software/directory.js" defer></script>'''
(OUT/'index.html').write_text(shell('Software','Creative software, audio tools and prototypes by Armon Nasiri. Explore verified features and honest development status.','/software/',body))
for p in products:
 path=f"/software/{p['slug']}/";folder=OUT/p['slug'];folder.mkdir(exist_ok=True)
 bespoke=ROOT/'content/pages'/f"{p['slug']}.html"
 if bespoke.exists():
  (folder/'index.html').write_text(bespoke.read_text())
  continue
 features=''.join(f'<li>{e(f)}</li>' for f in p['features'])
 relations=[byid[s] for s in p['related'] if s in byid]
 if p['family']=='Sattari' and p['slug']!='sattari-audio' and not any(x['slug']=='sattari-audio' for x in relations):relations.append(byid['sattari-audio'])
 if p['slug']=='sattari-audio':relations=[x for x in products if x['family']=='Sattari' and x['slug']!='sattari-audio']
 related='<section class="related"><h2>In the same family</h2><div class="grid">'+''.join(card(x) for x in relations)+'</div></section>' if relations else ''
 capture=(f'<figure class="capture"><img src="{e(p["screenshot"],quote=True)}" alt="{e(p["name"],quote=True)} interface" width="1440" loading="lazy"><figcaption>{e(p["caption"])}</figcaption></figure>' if p.get('screenshot') else '')
 live=(f'<a class="button" href="{e(p["live"],quote=True)}">Open current web edition ↗</a>' if p.get('live') else '')
 audio=(f'<section class="demo"><h2>Hear the prototype</h2><p>Original synthetic MIDI rendered offline by this build. This is not a recording of live DAW performance.</p><audio controls preload="none" src="{e(p["audio"],quote=True)}" aria-label="{e(p["name"],quote=True)} offline prototype demo"></audio></section>' if p.get('audio') else '')
 components=''
 if p['slug']=='sattari-audio':
  components='<section><h2>Shared components & wrappers</h2><p class="measure">These names identify source components. Some reuse shared engines or exist as rack presets; this is not a list of separately released installers.</p><ul class="components">'+''.join(component(x) for x in data['components'])+'</ul></section>'
 body=f'''<a class="back" href="/software/">← All software</a><section class="product-hero"><div class="eyebrow">{e(p['family'])} / <span class="status">{e(p['status'])}</span></div><h1>{e(p['name'])}</h1><p class="subtitle">{e(p['summary'])}</p><div class="platforms">{e(' · '.join(p['platforms']) or 'Formats not yet qualified')}{(' / '+e(p['version'])) if p['version'] else ''}</div>{live}</section>{capture}<div class="product-body"><section class="feature-list"><p class="eyebrow">The current scope</p><h2>{'The direction' if p['status']=='Concept' else 'What is in this project'}</h2><ul>{features}</ul></section><aside class="boundary"><p class="eyebrow">Where it stands</p><h2>{e(p['status'])}</h2><p>{e(p['limits'])}</p><p class="fine">No new public download is offered on this page.</p></aside></div>{audio}{components}{related}'''
 if p['slug']=='breakthyrule':body=(ROOT/'content/breakthyrule.html').read_text()
 (folder/'index.html').write_text(shell(p['name'],p['summary'],path,body))
(OUT/'directory.js').write_text('''const search = document.querySelector('#search');
const family = document.querySelector('#family');
const stage = document.querySelector('#stage');
const cards = [...document.querySelectorAll('.card')];
function filter() {
 const term = search.value.trim().toLocaleLowerCase();
 let count = 0;
 for (const card of cards) {
  card.hidden = !(card.dataset.search.includes(term) && (!family.value || card.dataset.family === family.value) && (!stage.value || card.dataset.status === stage.value));
  if (!card.hidden) count++;
 }
 document.querySelector('#results').textContent = `${count} ${count === 1 ? 'project' : 'projects'} shown`;
 document.querySelector('#empty').hidden = count !== 0;
}
search.addEventListener('input', filter);
family.addEventListener('change', filter);
stage.addEventListener('change', filter);
document.querySelector('form').addEventListener('reset', () => setTimeout(filter, 0));
filter();
search.addEventListener('keydown', (e) => {
 if (e.key === 'Escape') {
  e.preventDefault();
  search.value = '';
  filter();
 }
});
''')
print(f'Generated {len(products)} product pages and one directory.')

(OUT/'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+''.join('<url><loc>https://armonnasiri.com/software/'+slug+'</loc></url>' for slug in ['',*[p['slug']+'/' for p in products]])+'</urlset>')
