import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const js = readFileSync(join(root, 'dist/c919.js'), 'utf8').replace(/<\/script/gi, '<\\/script');
const css = readFileSync(join(root, 'dist/c919.css'), 'utf8');
let html = readFileSync(join(root, 'index.html'), 'utf8');

html = html.replace(
  /\s*<link rel="stylesheet" href="\.\/dist\/c919\.css" \/>/,
  () => `\n    <style>\n${css}\n    </style>`
);
html = html.replace(
  /\s*<script src="\.\/dist\/c919\.js" defer><\/script>/,
  () => `\n    <script>\n${js}\n    </script>`
);
html = html.replace(
  '<title>C919 — Interactive Airframe Study</title>',
  '<title>C919 — Interactive Airframe Study</title>\n    <!-- Self-contained build: CSS, JavaScript and procedural artwork are inlined. -->'
);

const standalone = join(root, 'C919-3D-Study.html');
writeFileSync(standalone, html, 'utf8');

const kb = (n) => `${(n / 1024).toFixed(0)} KB`;
console.log(`dist/c919.js   ${kb(Buffer.byteLength(js))}`);
console.log(`dist/c919.css  ${kb(Buffer.byteLength(css))}`);
console.log(`C919-3D-Study.html  ${kb(Buffer.byteLength(html))} (self-contained, offline)`);
