#!/usr/bin/env node
/**
 * Test de fumée navigateur des composants sans code (W0.7) : ordre, association, menu fermé.
 *
 * Vérifie dans un vrai Chromium (ce que les tests Node ne peuvent pas prouver) :
 *  - le montage, la valeur canonique écrite dans le champ texte, l'évènement `input` ;
 *  - le clavier (Entrée/Espace sur Monter/Descendre), le focus conservé, l'annonce aria-live ;
 *  - le champ texte masqué visuellement mais présent dans le DOM ;
 *  - aucun débordement horizontal à 390 px ; contraste du texte en clair et en sombre ;
 *  - captures (clair, sombre, 390 px) dans le dossier donné en argument.
 *
 * Usage : node scripts/smoke-lab-widgets.js [dossier-captures]
 *         CHROME_BIN=/chemin/vers/chromium node scripts/smoke-lab-widgets.js
 * Code de sortie : 0 = tout vérifié ; 1 = échec ; 3 = navigateur indisponible (NON VÉRIFIÉ, jamais « réussi »).
 */
const fs = require('fs');
const http = require('http');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.resolve(process.argv[2] || fs.mkdtempSync(path.join(os.tmpdir(), 'rd-widgets-')));

function findChrome() {
  if (process.env.CHROME_BIN) return process.env.CHROME_BIN;
  for (const bin of ['chromium', 'chromium-browser', 'google-chrome']) {
    try {
      return execFileSync('which', [bin], { encoding: 'utf8' }).trim();
    } catch { /* suivant */ }
  }
  return null;
}

const PAGE = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>widgets</title><link rel="stylesheet" href="/assets/css/tokens.css"><link rel="stylesheet" href="/assets/css/base.css">
<style>body{margin:0;padding:16px;background:var(--color-bg,#fff);color:var(--color-text,#111)}section{margin:0 0 24px}</style></head><body>
<section id="s-order"><h2>Ordre</h2><div id="c-order"><textarea id="t-order" rows="2"></textarea></div></section>
<section id="s-assoc"><h2>Association</h2><div id="c-assoc"><textarea id="t-assoc" rows="2"></textarea></div></section>
<section id="s-select"><h2>Menu</h2><div id="c-select"><textarea id="t-select" rows="2"></textarea></div></section>
<script src="/assets/js/lab-widgets.js"></script></body></html>`;

function serve() {
  const types = { '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' };
  const server = http.createServer((req, res) => {
    const url = decodeURIComponent(req.url.split('?')[0]);
    if (url === '/favicon.ico') { res.statusCode = 204; res.end(); return; }
    if (url === '/') { res.setHeader('content-type', 'text/html; charset=utf-8'); res.end(PAGE); return; }
    const file = path.join(ROOT, url);
    if (!file.startsWith(ROOT + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) { res.statusCode = 404; res.end(); return; }
    res.setHeader('content-type', types[path.extname(file)] || 'application/octet-stream');
    fs.createReadStream(file).pipe(res);
  });
  return new Promise(resolve => server.listen(0, '127.0.0.1', () => resolve(server)));
}

const results = [];
function check(name, ok, detail) {
  results.push({ name, ok: Boolean(ok), detail });
  process.stdout.write((ok ? 'OK    ' : 'ÉCHEC ') + name + (ok || !detail ? '' : ' — ' + detail) + '\n');
}

function luminance(rgb) {
  const [r, g, b] = rgb.map(v => { const c = v / 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

async function main() {
  const chrome = findChrome();
  if (!chrome) { process.stdout.write('NON VÉRIFIÉ : aucun navigateur (CHROME_BIN)\n'); return 3; }
  const { chromium } = require('playwright-core');
  fs.mkdirSync(OUT, { recursive: true });
  const server = await serve();
  const base = 'http://127.0.0.1:' + server.address().port + '/';
  const browser = await chromium.launch({ executablePath: chrome, args: ['--no-sandbox'] });
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 900 } });
    const errors = [];
    page.on('pageerror', e => errors.push(String(e)));
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    await page.goto(base);

    await page.evaluate(() => {
      const L = window.LabWidgets;
      const inputs = [];
      for (const id of ['order', 'assoc', 'select']) document.getElementById('t-' + id).addEventListener('input', () => inputs.push(id));
      window.__inputs = inputs;
      L.mount(document.getElementById('c-order'), document.getElementById('t-order'), 'order',
        { items: ['Les clients appellent', 'Le réseau achemine', 'Le serveur répond'] });
      L.mount(document.getElementById('c-assoc'), document.getElementById('t-assoc'), 'assoc',
        { left: ['Thompson et Ritchie', 'Stallman', 'Torvalds'], right: ['GNU', 'Noyau Linux', 'UNIX', 'Python'], allowNone: true });
      L.mount(document.getElementById('c-select'), document.getElementById('t-select'), 'select',
        { options: ['Stallman en 1984', 'Torvalds en 1991', 'Thompson en 1969'], placeholder: 'Choisir la correction' });
    });

    // Ordre : valeur initiale = permutation affichée, déplacement au clavier, focus conservé.
    check('ordre : permutation initiale écrite dans le champ', await page.inputValue('#t-order') === '1 2 3');
    const down1 = page.getByRole('button', { name: /^Descendre : Les clients appellent/ });
    await down1.focus();
    await page.keyboard.press('Enter');
    check('ordre : Entrée sur « Descendre » déplace l\'élément (2 1 3)', await page.inputValue('#t-order') === '2 1 3', await page.inputValue('#t-order'));
    const focusedLabel = await page.evaluate(() => document.activeElement && document.activeElement.getAttribute('aria-label'));
    check('ordre : le focus reste sur le bouton pressé', /Les clients appellent/.test(focusedLabel || ''), focusedLabel);
    await page.keyboard.press('Space');
    check('ordre : Espace déplace encore (2 3 1)', await page.inputValue('#t-order') === '2 3 1', await page.inputValue('#t-order'));
    const live = await page.evaluate(() => (document.querySelector('[aria-live="polite"]') || {}).textContent || '');
    check('ordre : annonce aria-live de la position', /position/.test(live), live);

    // Association et menu.
    const selects = page.locator('#c-assoc select');
    check('association : une liste par élément de gauche', await selects.count() === 3, String(await selects.count()));
    await selects.nth(0).selectOption({ label: 'UNIX' });
    await selects.nth(1).selectOption({ label: 'GNU' });
    await selects.nth(2).selectOption({ label: 'Noyau Linux' });
    check('association : valeur canonique (1=3 2=1 3=2)', await page.inputValue('#t-assoc') === '1=3 2=1 3=2', await page.inputValue('#t-assoc'));
    await page.locator('#c-select select').selectOption({ label: 'Torvalds en 1991' });
    check('menu : valeur = texte exact de l\'option', await page.inputValue('#t-select') === 'Torvalds en 1991', await page.inputValue('#t-select'));
    check('évènements input déclenchés sur les trois champs', await page.evaluate(() => ['order', 'assoc', 'select'].every(k => window.__inputs.includes(k))));

    // Revue W0.7 : montage idempotent (R-01) et brouillon périmé resynchronisé (R-02).
    const robust = await page.evaluate(() => {
      const L = window.LabWidgets;
      const box = document.createElement('div');
      const ta = document.createElement('textarea');
      ta.value = 'garbage';
      box.appendChild(ta);
      document.body.appendChild(box);
      const spec = { options: ['A', 'B'] };
      L.mount(box, ta, 'select', spec);
      L.mount(box, ta, 'select', spec);
      const result = { widgets: box.querySelectorAll('.lab-widget').length, value: ta.value };
      box.remove();
      return result;
    });
    check('R-01 : deux montages successifs = un seul composant', robust.widgets === 1, JSON.stringify(robust));
    check('R-02 : un brouillon périmé caché est vidé au montage', robust.value === '', JSON.stringify(robust));

    // Champ texte masqué visuellement mais présent dans le DOM.
    const hidden = await page.evaluate(() => {
      const t = document.getElementById('t-order');
      const r = t.getBoundingClientRect();
      return { inDom: Boolean(t), tiny: r.width <= 2 && r.height <= 2, hiddenAttr: t.hidden, display: getComputedStyle(t).display };
    });
    check('champ texte : masqué visuellement, présent, sans attribut hidden', hidden.inDom && hidden.tiny && !hidden.hiddenAttr && hidden.display !== 'none', JSON.stringify(hidden));

    // Cibles tactiles et débordement.
    const geometry = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      small: Array.from(document.querySelectorAll('.lab-widget button, .lab-widget select')).filter(e => e.getBoundingClientRect().height < 44).length
    }));
    check('390 px : aucun débordement horizontal', geometry.overflow <= 0, String(geometry.overflow));
    check('cibles tactiles >= 44 px de haut', geometry.small === 0, String(geometry.small) + ' contrôle(s) plus petit(s)');

    for (const theme of ['light', 'dark']) {
      await page.evaluate(t => document.documentElement.setAttribute('data-theme', t), theme);
      await page.waitForTimeout(400); // laisse finir les transitions de fond avant de mesurer les couleurs
      const colors = await page.evaluate(() => {
        const parse = c => (c.match(/[\d.]+/g) || []).slice(0, 3).map(Number);
        const pairs = [];
        for (const sel of ['.lab-widget__item', '.lab-widget__btn', '.lab-widget select']) {
          const e = document.querySelector(sel);
          if (!e) continue;
          let bg = getComputedStyle(e).backgroundColor;
          let p = e;
          while ((bg === 'rgba(0, 0, 0, 0)' || bg === 'transparent') && p.parentElement) { p = p.parentElement; bg = getComputedStyle(p).backgroundColor; }
          pairs.push({ sel, fg: parse(getComputedStyle(e).color), bg: parse(bg) });
        }
        return pairs;
      });
      for (const c of colors) {
        const ratio = contrast(c.fg, c.bg);
        check('contraste ' + theme + ' ' + c.sel + ' >= 4,5:1 (' + ratio.toFixed(2) + ')', ratio >= 4.5);
      }
      await page.screenshot({ path: path.join(OUT, 'widgets-' + theme + '-390.png'), fullPage: true });
    }
    await page.setViewportSize({ width: 1100, height: 900 });
    await page.evaluate(() => document.documentElement.setAttribute('data-theme', 'light'));
    await page.screenshot({ path: path.join(OUT, 'widgets-light-1100.png'), fullPage: true });

    check('aucune erreur console ni exception', errors.length === 0, errors.join(' | '));
  } finally {
    await browser.close();
    server.close();
  }
  const failed = results.filter(r => !r.ok).length;
  process.stdout.write(`\n${results.length - failed}/${results.length} vérifications réussies ; captures : ${OUT}\n`);
  return failed ? 1 : 0;
}

main().then(code => { process.exitCode = code; }, err => { process.stderr.write(String(err && err.stack || err) + '\n'); process.exitCode = 1; });
