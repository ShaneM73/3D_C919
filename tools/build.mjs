import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
process.chdir(root);

function findFile(dir, targetName, depth = 0) {
  if (depth > 6 || !existsSync(dir)) return null;
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    let st;
    try {
      st = statSync(full);
    } catch {
      continue;
    }
    if (st.isDirectory()) {
      const hit = findFile(full, targetName, depth + 1);
      if (hit) return hit;
    } else if (entry === targetName) {
      return full;
    }
  }
  return null;
}

if (!process.env.ESBUILD_BINARY_PATH) {
  const localExe = findFile(join(root, 'node_modules', '.pnpm'), 'esbuild.exe');
  if (localExe) process.env.ESBUILD_BINARY_PATH = localExe;
}

const esbuild = await import('esbuild');
mkdirSync(join(root, 'dist'), { recursive: true });

const common = {
  bundle: true,
  minify: true,
  target: ['es2020'],
  logLevel: 'info',
  legalComments: 'eof',
  charset: 'utf8',
};

await esbuild.build({
  ...common,
  entryPoints: ['src/main.js'],
  format: 'iife',
  outfile: 'dist/c919.js',
  banner: { js: '/* C919 Interactive Airframe Study — procedural Three.js viewer. Built from src/. */' },
});

await esbuild.build({
  ...common,
  entryPoints: ['src/styles.css'],
  outfile: 'dist/c919.css',
});

// Produce a truly self-contained single file: no runtime network requests, opens from file://.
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
console.log(`built dist/c919.js  ${kb(Buffer.byteLength(js))}`);
console.log(`built dist/c919.css ${kb(Buffer.byteLength(css))}`);
console.log(`built C919-3D-Study.html ${kb(Buffer.byteLength(html))} (standalone, offline)`);
