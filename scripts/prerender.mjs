import { readFile, writeFile } from 'node:fs/promises'
import { render } from '../.ssr/entry-server.js'

const distDirectory = new URL('../dist/', import.meta.url)
const outputPath = new URL('index.html', distDirectory)
let template = await readFile(outputPath, 'utf8')
const stylesheet = template.match(/<link rel="stylesheet" crossorigin href="([^"]+)">/)
const moduleScript = template.match(/<script type="module" crossorigin src="([^"]+)"><\/script>/)

if (stylesheet) {
  const criticalCss = await readFile(new URL('../src/styles/critical.css', import.meta.url), 'utf8')
  const criticalLoaderCss = await readFile(new URL('../src/styles/critical-loader.css', import.meta.url), 'utf8')
  template = template.replace(
    stylesheet[0],
    `<style>${criticalLoaderCss}${criticalCss}</style><link id="deferred-styles" rel="preload" as="style" href="${stylesheet[1]}"><noscript>${stylesheet[0]}</noscript>`,
  )
}

if (moduleScript) {
  template = template.replace(
    moduleScript[0],
    `<link rel="modulepreload" crossorigin href="${moduleScript[1]}">`,
  )
  template = template.replace(
    '</body>',
    `<script>requestAnimationFrame(()=>requestAnimationFrame(()=>{const s=document.getElementById('deferred-styles');if(s)s.rel='stylesheet';import('${moduleScript[1]}')}))</script></body>`,
  )
}

const appHtml = render('/')
const html = template.replace(
  '<div id="root"></div>',
  `<div id="root" data-route="/">${appHtml}</div>`,
)

await writeFile(outputPath, html)
