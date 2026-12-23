// Checks the graphics and links between files. Run: node tools/check.mjs
import { existsSync, readFileSync, readdirSync } from 'node:fs';

const problems = [];
const root = new URL('../', import.meta.url);
const read = path => readFileSync(new URL(path, root), 'utf8');

for (const name of readdirSync(new URL('assets/', root)).filter(f => f.endsWith('.svg'))) {
  const svg = read(`assets/${name}`), open = [];
  const body = svg.replace(/<!--[\s\S]*?-->/g, '').replace(/<style>[\s\S]*?<\/style>/g, '');
  for (const [, close, tag, self] of body.matchAll(/<(\/?)([a-zA-Z][\w:-]*)(?:"[^"]*"|'[^']*'|[^'">])*?(\/?)>/g)) {
    if (close) { if (open.pop() !== tag) { problems.push(`${name}: </${tag}> has no matching opening tag`); break; } }
    else if (!self) open.push(tag);
  }
  if (open.length) problems.push(`${name}: <${open.at(-1)}> is never closed`);
  if (/<script|\son\w+=|javascript:/i.test(svg)) problems.push(`${name}: scripts are not allowed in graphics`);
  if (!svg.includes('<title')) problems.push(`${name}: add a <title> for screen readers`);
  if (svg.includes('@keyframes') && !svg.includes('prefers-reduced-motion')) problems.push(`${name}: add a prefers-reduced-motion rule`);
  const twin = name.replace(/-(light|dark)\.svg$/, (_, mode) => `-${mode === 'light' ? 'dark' : 'light'}.svg`);
  if (!existsSync(new URL(`assets/${twin}`, root))) problems.push(`${name}: ${twin} is missing`);
}

for (const file of ['README.md', 'index.html']) {
  const text = read(file);
  const paths = [...text.matchAll(/(?:src|srcset|href)="([^":#$]+)"/g)].map(m => m[1]);
  for (const [, graphic] of text.matchAll(/data-svg="(\w+)"/g)) paths.push(`assets/${graphic}-light.svg`, `assets/${graphic}-dark.svg`);
  for (const path of new Set(paths)) if (!existsSync(new URL(path, root))) problems.push(`${file}: ${path} is missing`);
}

if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log('All graphics and links are fine.');
