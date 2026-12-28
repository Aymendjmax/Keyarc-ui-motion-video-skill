// Puts the rendered page into dist/index.html so it shows before JavaScript runs.
import { readFileSync, rmSync, writeFileSync } from 'node:fs'
const { render } = await import('./dist-ssr/ssr.js')
const file = 'dist/index.html'
writeFileSync(file, readFileSync(file, 'utf8').replace('<div id="root"></div>', () => `<div id="root">${render()}</div>`))
rmSync('dist-ssr', { recursive: true })
