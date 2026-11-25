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

// `action` : interaction jouée avant la capture ; `shot` : sélecteur de l'élément cadré (sinon page entière).
const ACTIONS = {
  // QCM répondu : une MAUVAISE réponse à la question 1, la BONNE à la question 2 ; les explications et réfutations doivent apparaître.
  async qcm(page) {
    const qs = page.locator('.q');
    await qs.nth(0).locator('.opt:not([data-correct="1"])').first().click();
    await qs.nth(1).locator('.opt[data-correct="1"]').first().click();
    await page.waitForTimeout(400);
    const state = await page.evaluate(() => ({
      wrong: document.querySelectorAll('.opt.is-wrong').length,
      correct: document.querySelectorAll('.opt.is-correct').length,
      explanations: [...document.querySelectorAll('.q__exp')].filter(e => e.offsetParent !== null && e.textContent.trim().length > 10).length
    }));
    const problems = [];
    if (state.wrong < 1) problems.push('aucune mauvaise réponse marquée');
    if (state.correct < 2) problems.push('bonnes réponses non marquées (' + state.correct + ')');
    if (state.explanations < 2) problems.push('explications non visibles (' + state.explanations + ')');
    // Les options sont mélangées et sans lettre : une réfutation ne doit jamais renvoyer à « A/B/C/D » mais citer le début de l'option.
    const labels = await page.evaluate(() => [...document.querySelectorAll('.q__refut-label')].filter(e => e.offsetParent !== null).map(e => e.textContent.trim()));
    if (labels.length < 4) problems.push('libellés de réfutation visibles : ' + labels.length + ' (attendu >= 4)');
    const lettered = labels.filter(text => /^[A-D]$/.test(text) || !/^«.+»$/.test(text));
    if (lettered.length) problems.push('libellé de réfutation sans citation d’option : ' + JSON.stringify(lettered.slice(0, 3)));
    // Contraste texte/fond de l'explication (WCAG AA = 4,5:1) : un fond clair fixe sous un texte clair en sombre était illisible (~1,1:1).
    const ratio = await page.evaluate(() => {
      const chan = c => { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
      const lum = css => { const [r, g, b] = css.match(/[\d.]+/g).slice(0, 3).map(Number); return 0.2126 * chan(r) + 0.7152 * chan(g) + 0.0722 * chan(b); };
      const solid = el => {
        for (let e = el, over = null; e; e = e.parentElement) {
          const m = getComputedStyle(e).backgroundColor.match(/[\d.]+/g) || [];
          const a = m.length > 3 ? +m[3] : 1;
          if (a > 0.95) return over ? over(m) : 'rgb(' + m.slice(0, 3).join(',') + ')';
          if (a > 0) { const prev = over; over = base => { const mixed = [0, 1, 2].map(i => Math.round(m[i] * a + base[i] * (1 - a))); return prev ? prev(mixed) : 'rgb(' + mixed.join(',') + ')'; }; }
        }
        return 'rgb(255,255,255)';
      };
      const el = [...document.querySelectorAll('.q__exp')].find(e => e.offsetParent !== null);
      const a = lum(getComputedStyle(el).color), b = lum(solid(el));
      return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
    });
    if (ratio < 4.5) problems.push('contraste de l’explication insuffisant (' + ratio.toFixed(2) + ':1)');
    return problems;
  },
  // Terminal simulé : une commande hors programme (rm) doit être refusée avec l'aide pédagogique, sans état interne affiché.
  async terminal(page) {
    const lab = page.locator('[data-exercise="lx-c1-e6"]');
    await lab.scrollIntoViewIfNeeded();
    await lab.locator('.monaco-editor').first().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.type('whoami\nrm -rf cours');
    await lab.getByRole('button', { name: /Exécuter/ }).first().click();
    await page.waitForTimeout(1800);
    const text = (await lab.innerText()).replace(/\s+/g, ' ');
    const problems = [];
    // `rm` existe sous Linux : le simulateur ne doit PAS dire « commande introuvable » mais « pas disponible / pas encore étudiée ».
    if (/commande introuvable/.test(text)) problems.push('« commande introuvable » affiché pour une commande qui existe (rm)');
    if (!/« rm » est une vraie commande Linux/.test(text)) problems.push('message « vraie commande Linux » absent');
    if (!/pas disponible dans ce simulateur ou pas encore étudiée/.test(text)) problems.push('« pas disponible dans ce simulateur ou pas encore étudiée » absent');
    if (/fsState|cmdLog/.test(text)) problems.push('état interne affiché');
    // Terminal simulé : pas d'« entrée standard du programme » à saisir, le panneau ne doit pas être visible.
    if (/Entrée du programme \(ce que le programme lira\)/.test(text)) problems.push('panneau « Entrée du programme » visible sur un terminal simulé');
    const stdinVisible = await lab.locator('.lab__stdin').first().isVisible().catch(() => false);
    if (stdinVisible) problems.push('.lab__stdin visible sur un terminal simulé');
    return problems;
  }
};
// Pseudo-code : le panneau « Entrée du programme » reste affiché (seul le terminal simulé le masque).
ACTIONS.stdinPseudo = async function (page) {
  const lab = page.locator('[data-exercise="algo-c1-e10"]');
  const problems = [];
  const visible = await lab.locator('.lab__stdin').first().isVisible().catch(() => false);
  if (!visible) problems.push('panneau « Entrée du programme » absent sur un exercice de pseudo-code');
  return problems;
};
const PAGES = [
  { name: 'test-chapitre', url: '/__test-chapter/index.html', labs: 0 },
  { name: 'b1-algo-ch1-entree-pseudo', url: '/b1-algo/chapitres/chapitre1.html', labs: 9, action: 'stdinPseudo', shot: '[data-exercise="algo-c1-e10"]' },
  { name: 'b1-algo-ch1', url: '/b1-algo/chapitres/chapitre1.html', labs: 9 },
  { name: 'b1-algo-ch2', url: '/b1-algo/chapitres/chapitre2.html', labs: 9 },
  { name: 'b1-algo-ch5', url: '/b1-algo/chapitres/chapitre5.html', labs: 9 },
  { name: 'b1-algo-ch10', url: '/b1-algo/chapitres/chapitre10.html', labs: 8 },
  { name: 'b1-python-ch1', url: '/b1-python/chapitres/chapitre1.html', labs: 8 },
  { name: 'b1-python-ch3', url: '/b1-python/chapitres/chapitre3.html', labs: 8 },
  { name: 'b1-python-ch5', url: '/b1-python/chapitres/chapitre5.html', labs: 8 },
  { name: 'b1-python-ch6', url: '/b1-python/chapitres/chapitre6.html', labs: 8 },
  { name: 'b1-droit-ch1', url: '/b1-droit/chapitres/chapitre1.html', labs: 6, noMonaco: true },
  { name: 'b1-droit-ch6', url: '/b1-droit/chapitres/chapitre6.html', labs: 6, noMonaco: true },
  { name: 'b1-linux-ch1', url: '/b1-linux/chapitres/chapitre1.html', labs: 9 },
  { name: 'b1-linux-ch2', url: '/b1-linux/chapitres/chapitre2.html', labs: 11 },
  { name: 'b1-linux-ch3', url: '/b1-linux/chapitres/chapitre3.html', labs: 12 },
  { name: 'b1-linux-ch4', url: '/b1-linux/chapitres/chapitre4.html', labs: 10 },
  { name: 'b1-linux-ch5', url: '/b1-linux/chapitres/chapitre5.html', labs: 10 },
  { name: 'b1-linux-ch6', url: '/b1-linux/chapitres/chapitre6.html', labs: 10 },
  { name: 'b1-algo-ch1-qcm-repondu', url: '/b1-algo/chapitres/chapitre1.html', labs: 9, action: 'qcm', shot: '.qcm' },
  { name: 'b1-algo-ch2-qcm-repondu', url: '/b1-algo/chapitres/chapitre2.html', labs: 9, action: 'qcm', shot: '.q >> xpath=..' },
  { name: 'b1-python-ch1-qcm-repondu', url: '/b1-python/chapitres/chapitre1.html', labs: 8, action: 'qcm', shot: '.q >> xpath=..' },
  { name: 'b1-python-ch5-qcm-repondu', url: '/b1-python/chapitres/chapitre5.html', labs: 8, action: 'qcm', shot: '.q >> xpath=..' },
  { name: 'b1-droit-ch1-qcm-repondu', url: '/b1-droit/chapitres/chapitre1.html', labs: 6, noMonaco: true, action: 'qcm', shot: '.q >> xpath=..' },
  { name: 'b1-linux-ch1-qcm-repondu', url: '/b1-linux/chapitres/chapitre1.html', labs: 9, action: 'qcm', shot: '.q >> xpath=..' },
  { name: 'b1-linux-ch2-qcm-repondu', url: '/b1-linux/chapitres/chapitre2.html', labs: 11, action: 'qcm', shot: '.q >> xpath=..' },
  { name: 'b1-linux-ch3-qcm-repondu', url: '/b1-linux/chapitres/chapitre3.html', labs: 12, action: 'qcm', shot: '.q >> xpath=..' },
  { name: 'b1-linux-ch4-qcm-repondu', url: '/b1-linux/chapitres/chapitre4.html', labs: 10, action: 'qcm', shot: '.q >> xpath=..' },
  { name: 'b1-linux-ch5-qcm-repondu', url: '/b1-linux/chapitres/chapitre5.html', labs: 10, action: 'qcm', shot: '.q >> xpath=..' },
  { name: 'b1-linux-ch6-qcm-repondu', url: '/b1-linux/chapitres/chapitre6.html', labs: 10, action: 'qcm', shot: '.q >> xpath=..' },
  { name: 'b1-linux-ch1-terminal-commande-refusee', url: '/b1-linux/chapitres/chapitre1.html', labs: 9, action: 'terminal', shot: '[data-exercise="lx-c1-e6"]' },
  { name: 'b3-linux-ch1', url: '/b3-linux/chapitres/chapitre1.html', labs: 7 },
  { name: 'b3-linux-ch2', url: '/b3-linux/chapitres/chapitre2.html', labs: 7 },
  { name: 'b3-linux-ch1-qcm-repondu', url: '/b3-linux/chapitres/chapitre1.html', labs: 7, action: 'qcm', shot: '.q >> xpath=..' },
  { name: 'b3-veille-ch1', url: '/b3-veille/chapitres/chapitre1.html', labs: 6, noMonaco: true },
  { name: 'b3-veille-ch2', url: '/b3-veille/chapitres/chapitre2.html', labs: 6, noMonaco: true },
  { name: 'b3-veille-ch3', url: '/b3-veille/chapitres/chapitre3.html', labs: 6, noMonaco: true },
  { name: 'b3-veille-ch1-qcm-repondu', url: '/b3-veille/chapitres/chapitre1.html', labs: 6, noMonaco: true, action: 'qcm', shot: '.q >> xpath=..' },
  { name: 'b3-veille-exercices', url: '/b3-veille/chapitres/exercices.html', labs: 0, noMonaco: true },
  { name: 'masterclass-apprendre-examens', url: '/masterclass-apprendre/chapitres/examens.html', labs: 0, noMonaco: true },
  { name: 'b3-virtualisation-ch1', url: '/b3-virtualisation/chapitres/chapitre1.html', labs: 3, noMonaco: true },
  { name: 'b3-windows-server-ch1', url: '/b3-windows-server/chapitres/chapitre1.html', labs: 6, noMonaco: true },
  { name: 'b3-windows-server-ch2', url: '/b3-windows-server/chapitres/chapitre2.html', labs: 6, noMonaco: true },
  { name: 'b3-windows-server-ch3', url: '/b3-windows-server/chapitres/chapitre3.html', labs: 6, noMonaco: true },
  { name: 'b3-windows-server-ch1-qcm-repondu', url: '/b3-windows-server/chapitres/chapitre1.html', labs: 6, noMonaco: true, action: 'qcm', shot: '.q >> xpath=..' }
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
          if (spec.labs > 0 && !spec.noMonaco) {
            await page.waitForSelector('.monaco-editor', { timeout: 25000 }).catch(() => {});
          }
          const expectedWidgets = await page.evaluate(() => {
            let closed = 0, numbers = 0;
            for (const s of document.querySelectorAll('script[data-lab-starter]')) {
              const txt = s.textContent || '';
              closed += (txt.match(/^#\s*@widget:(?:select|assoc|order)\b/gmi) || []).length;
              numbers += (txt.match(/^#\s*@widget:number\b/gmi) || []).length;
            }
            return { closed, numbers };
          });
          if (expectedWidgets.closed > 0) {
            await page.waitForSelector('.lab-widget', { timeout: 10000 }).catch(() => {});
          }
          await page.waitForTimeout(700);
          const problems = [];
          if (spec.action) problems.push(...await ACTIONS[spec.action](page).catch(e => ['action en échec : ' + String(e).split('\n')[0]]));
          const metrics = await page.evaluate(() => ({
            overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
            labs: document.querySelectorAll('.lab').length,
            monaco: document.querySelectorAll('.monaco-editor').length,
            widgets: document.querySelectorAll('.lab-widget').length,
            numberInputs: document.querySelectorAll('.lab__case-input--number').length,
            qcm: document.querySelectorAll('.qcm, .q').length,
            theme: document.documentElement.getAttribute('data-theme')
          }));
          const file = spec.name + '-' + theme + '-' + vp.label + '.png';
          if (spec.shot) await page.locator(spec.shot).first().screenshot({ path: path.join(OUT, file) });
          else await page.screenshot({ path: path.join(OUT, file), fullPage: true });
          if (errors.length) problems.push('erreurs : ' + errors.slice(0, 3).join(' | '));
          if (vp.width === 390 && metrics.overflow > 0) problems.push('débordement horizontal de ' + metrics.overflow + ' px');
          if (spec.labs > 0 && metrics.labs < spec.labs) problems.push('labs attendus ' + spec.labs + ', trouvés ' + metrics.labs);
          if (spec.labs > 0 && !spec.noMonaco && metrics.monaco === 0) problems.push('Monaco non monté');
          if (spec.noMonaco && metrics.monaco > 0) problems.push('éditeur Monaco inattendu sur une page sans éditeur de code (' + metrics.monaco + ')');
          if (expectedWidgets.closed > 0 && metrics.widgets < expectedWidgets.closed) {
            problems.push('widgets fermés attendus ' + expectedWidgets.closed + ', montés ' + metrics.widgets);
          }
          if (expectedWidgets.numbers > 0 && metrics.numberInputs < expectedWidgets.numbers) {
            problems.push('champs numériques attendus ' + expectedWidgets.numbers + ', rendus ' + metrics.numberInputs);
          }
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
