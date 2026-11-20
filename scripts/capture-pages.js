#!/usr/bin/env node
/**
 * Banc de captures G4 (W0.9) : page de cours, page d'exercice (atelier de code avec Monaco) et QCM,
 * en clair, en sombre et à 390 px, dans un vrai Chromium.
 *
 * Pages :
 *  - `test-chapitre` : chapitre de test du gabarit V2 (rendu hors dépôt par scripts/render-test-chapter.js) ;
 *  - `b1-algo-ch1`   : chapitre 1 du cours de pseudo-code (coloration statique + atelier Monaco pseudo-code) ;
 *  - `b1-linux-ch1`  : chapitre 1 du cours Linux (atelier).
 * Chaque page est cadrée en entier ; un fichier .json résume pour chaque page : erreurs console, débordement horizontal
 * à 390 px, présence de l'éditeur Monaco, nombre de `.lab`.
 *
 * Usage : node scripts/capture-pages.js [dossier-sortie]      (défaut : STEP3_LOG/captures)
 *         CHROME_BIN=/chemin/vers/chromium node scripts/capture-pages.js
 * Code de sortie : 0 = captures produites sans anomalie ; 1 = anomalie ; 3 = navigateur indisponible (NON VÉRIFIÉ).
 */
const fs = require('fs');
const http = require('http');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.resolve(process.argv[2] || path.join(ROOT, 'STEP3_LOG', 'captures'));
const TEST_CHAPTER_DIR = path.join(os.tmpdir(), 'rd-test-chapter-captures');

const PAGES = [
  { name: 'test-chapitre', url: '/__test-chapter/index.html', labs: 0 },
  { name: 'b1-algo-ch1', url: '/b1-algo/chapitres/chapitre1.html', labs: 3 },
  { name: 'b1-linux-ch1', url: '/b1-linux/chapitres/chapitre1.html', labs: 3 }
];
const VIEWPORTS = [
  { label: '1100', width: 1100, height: 900 },
  { label: '390', width: 390, height: 844 }
];
const THEMES = ['light', 'dark'];
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf',
  '.wasm': 'application/wasm', '.png': 'image/png', '.ico': 'image/x-icon'
};

function findChrome() {
  if (process.env.CHROME_BIN) return process.env.CHROME_BIN;
  for (const bin of ['chromium', 'chromium-browser', 'google-chrome']) {
    try { return execFileSync('which', [bin], { encoding: 'utf8' }).trim(); } catch { /* suivant */ }
  }
  return null;
}

function serve() {
  const server = http.createServer((req, res) => {
    const url = decodeURIComponent(req.url.split('?')[0]);
    if (url === '/favicon.ico') { res.statusCode = 204; res.end(); return; }
    let base = ROOT;
    let rel = url;
    if (url.startsWith('/__test-chapter/')) { base = TEST_CHAPTER_DIR; rel = url.slice('/__test-chapter'.length); }
    let file = path.join(base, rel);
    if (!file.startsWith(base + path.sep)) { res.statusCode = 403; res.end(); return; }
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
    if (!fs.existsSync(file) || !fs.statSync(file).isFile()) { res.statusCode = 404; res.end(); return; }
    res.setHeader('content-type', TYPES[path.extname(file)] || 'application/octet-stream');
    fs.createReadStream(file).pipe(res);
  });
  return new Promise(resolve => server.listen(0, '127.0.0.1', () => resolve(server)));
}

async function main() {
  const chrome = findChrome();
  if (!chrome) { process.stdout.write('NON VÉRIFIÉ : aucun navigateur (CHROME_BIN)\n'); return 3; }
  execFileSync(process.execPath, [path.join(__dirname, 'render-test-chapter.js'), TEST_CHAPTER_DIR], { stdio: 'ignore' });
  fs.mkdirSync(OUT, { recursive: true });
  const { chromium } = require('playwright-core');
  const server = await serve();
  const base = 'http://127.0.0.1:' + server.address().port;
  const browser = await chromium.launch({ executablePath: chrome, args: ['--no-sandbox'] });
  const summary = [];
  let anomalies = 0;
  try {
    for (const spec of PAGES) {
      for (const theme of THEMES) {
        for (const vp of VIEWPORTS) {
          const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, colorScheme: theme });
          await context.addInitScript(t => {
            try { localStorage.setItem('theme', t); localStorage.setItem('rd-theme', t); } catch { /* stockage indisponible */ }
          }, theme);
          const page = await context.newPage();
          const errors = [];
          page.on('pageerror', e => errors.push(String(e)));
          page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push(m.text()); });
          page.on('requestfailed', r => errors.push('requête échouée : ' + r.url()));
          // Revue W0.9 R-04 : une ressource ou une page en 404/500 est une anomalie (le message console « Failed to load resource » est filtré).
          page.on('response', r => { if (r.status() >= 400 && !/favicon/.test(r.url())) errors.push('HTTP ' + r.status() + ' : ' + r.url()); });
          const nav = await page.goto(base + spec.url, { waitUntil: 'load' });
          if (!nav || !nav.ok()) errors.push('page principale en erreur : ' + (nav ? nav.status() : 'aucune réponse'));
          await page.evaluate(t => document.documentElement.setAttribute('data-theme', t), theme);
          if (spec.labs > 0) {
            await page.waitForSelector('.monaco-editor', { timeout: 25000 }).catch(() => {});
          }
          await page.waitForTimeout(700);
          const metrics = await page.evaluate(() => ({
            overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
            labs: document.querySelectorAll('.lab').length,
            monaco: document.querySelectorAll('.monaco-editor').length,
            qcm: document.querySelectorAll('.qcm, .q').length,
            theme: document.documentElement.getAttribute('data-theme')
          }));
          const file = spec.name + '-' + theme + '-' + vp.label + '.png';
          await page.screenshot({ path: path.join(OUT, file), fullPage: true });
          const problems = [];
          if (errors.length) problems.push('erreurs : ' + errors.slice(0, 3).join(' | '));
          if (vp.width === 390 && metrics.overflow > 0) problems.push('débordement horizontal de ' + metrics.overflow + ' px');
          if (spec.labs > 0 && metrics.labs < spec.labs) problems.push('labs attendus ' + spec.labs + ', trouvés ' + metrics.labs);
          if (spec.labs > 0 && metrics.monaco === 0) problems.push('Monaco non monté');
          if (problems.length) anomalies++;
          summary.push(Object.assign({ page: spec.name, file, problems }, metrics));
          process.stdout.write((problems.length ? 'ANOMALIE ' : 'OK       ') + file + ' (labs ' + metrics.labs + ', monaco ' + metrics.monaco + ', débord. ' + metrics.overflow + ')' + (problems.length ? ' — ' + problems.join(' ; ') : '') + '\n');
          await context.close();
        }
      }
    }
  } finally {
    await browser.close();
    server.close();
    fs.rmSync(TEST_CHAPTER_DIR, { recursive: true, force: true });
  }
  fs.writeFileSync(path.join(OUT, 'resume-captures.json'), JSON.stringify(summary, null, 2) + '\n');
  process.stdout.write('\n' + (summary.length - anomalies) + '/' + summary.length + ' captures sans anomalie ; dossier : ' + OUT + '\n');
  return anomalies ? 1 : 0;
}

main().then(code => { process.exitCode = code; }, err => { process.stderr.write(String(err && err.stack || err) + '\n'); process.exitCode = 1; });
