'use strict';

/**
 * Vague 2 (b1-linux Ch.3) : commandes de manipulation du terminal simulé (mkdir, touch, cp, mv, rm, cat, ln -s, find, ls -a)
 * et redirections > et >>.
 * Pour chaque commande : cas nominal, messages d'erreur au format de bash (français), codes de sortie, états limites (cible absente,
 * cible déjà existante, dossier sans -r, soi-même...), aucune E/S réelle (l'arbre ne vit qu'en mémoire), liste blanche par exercice.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ShellSim = require('../assets/js/engines/shell-sim-engine');
const { checkState } = require('../server/exercises/state-check');

const dir = { type: 'dir' };
const text = (content) => ({ type: 'file', content });

const FS = {
  '/': dir, '/home': dir, '/tmp': dir, '/home/awa': dir,
  '/home/awa/.bashrc': text(''), '/home/awa/notes.txt': text('une\ndeux\n'), '/home/awa/vide.txt': text(''),
  '/home/awa/projet': dir, '/home/awa/projet/main.txt': text('code\n'), '/home/awa/projet/sous': dir,
  '/home/awa/projet/sous/deep.txt': text('profond\n'), '/home/awa/archives': dir
};
const ALL = ['pwd', 'ls', 'cd', 'mkdir', 'touch', 'cp', 'mv', 'rm', 'cat', 'ln', 'find', 'echo'];
const OPTIONS = { fs: FS, allow: ALL, redirect: true };
const run = (script, extra) => ShellSim.execute(script, '', { ...OPTIONS, ...(extra || {}) });

test('mkdir : crée un dossier, plusieurs à la suite ; l\'état est lu par le test par état', async () => {
  const r = await run('mkdir a b\nls');
  assert.equal(r.exitCode, 0);
  assert.equal(r.stdout, 'a archives b notes.txt projet vide.txt\n');
  assert.equal(r.fsState['/home/awa/a'].type, 'dir');
  assert.deepEqual(checkState(r, { expectFs: [{ path: '/home/awa/b', type: 'dir' }, { path: '/home/awa/c', exists: false }] }), { ok: true, failures: [] });
});

test('mkdir : nom déjà pris, parent absent, parent qui est un fichier, sans opérande, option refusée', async () => {
  const exists = await run('mkdir projet');
  assert.equal(exists.stderr, "mkdir: impossible de créer le répertoire 'projet': Le fichier existe\n");
  assert.equal(exists.exitCode, 1);
  const file = await run('mkdir notes.txt');
  assert.match(file.stderr, /Le fichier existe/);
  const missing = await run('mkdir absent/sous');
  assert.equal(missing.stderr, "mkdir: impossible de créer le répertoire 'absent/sous': Aucun fichier ou dossier de ce type\n");
  assert.equal(missing.fsState['/home/awa/absent'], undefined);
  const notDir = await run('mkdir notes.txt/x');
  assert.match(notDir.stderr, /N'est pas un dossier/);
  const none = await run('mkdir');
  assert.match(none.stderr, /^mkdir: opérande manquant\nSaisissez « mkdir --help »/);
  assert.equal(none.exitCode, 1);
  const opt = await run('mkdir -p a/b');
  assert.equal(opt.stderr, 'mkdir: option non prise en charge dans ce cours : -p\n');
  assert.equal(opt.exitCode, 2);
  assert.equal(opt.fsState['/home/awa/a'], undefined);
  // Une erreur n'empêche pas les autres noms d'être créés ; le code de sortie reste 1.
  const partial = await run('mkdir projet neuf');
  assert.equal(partial.exitCode, 1);
  assert.equal(partial.fsState['/home/awa/neuf'].type, 'dir');
});

test('touch : crée un fichier vide, ne modifie pas un fichier existant, accepte plusieurs noms', async () => {
  const r = await run('touch a.txt b.txt notes.txt');
  assert.equal(r.exitCode, 0);
  assert.equal(r.fsState['/home/awa/a.txt'].content, '');
  assert.equal(r.fsState['/home/awa/b.txt'].type, 'file');
  assert.equal(r.fsState['/home/awa/notes.txt'].content, 'une\ndeux\n', 'le contenu existant est conservé');
  assert.equal((await run('touch projet')).fsState['/home/awa/projet'].type, 'dir', 'touch sur un dossier existant ne change rien');
});

test('touch : dossier parent absent, sans opérande, option refusée', async () => {
  const missing = await run('touch absent/f.txt');
  assert.equal(missing.stderr, "touch: impossible de faire un touch sur 'absent/f.txt': Aucun fichier ou dossier de ce type\n");
  assert.equal(missing.exitCode, 1);
  const none = await run('touch');
  assert.match(none.stderr, /^touch: opérande de fichier manquant/);
  assert.equal((await run('touch -a f')).exitCode, 2);
});

test('cp : fichier vers un nom, vers un dossier existant, écrasement silencieux, l\'original reste', async () => {
  const toName = await run('cp notes.txt copie.txt');
  assert.equal(toName.fsState['/home/awa/copie.txt'].content, 'une\ndeux\n');
  assert.equal(toName.fsState['/home/awa/notes.txt'].content, 'une\ndeux\n');
  const toDir = await run('cp notes.txt archives');
  assert.equal(toDir.fsState['/home/awa/archives/notes.txt'].content, 'une\ndeux\n');
  const overwrite = await run('cp notes.txt vide.txt');
  assert.equal(overwrite.exitCode, 0);
  assert.equal(overwrite.stderr, '');
  assert.equal(overwrite.fsState['/home/awa/vide.txt'].content, 'une\ndeux\n');
  const several = await run('cp notes.txt vide.txt archives');
  assert.ok(several.fsState['/home/awa/archives/notes.txt'] && several.fsState['/home/awa/archives/vide.txt']);
});

test('cp : un dossier exige -r (message de bash), -r copie tout le contenu et laisse la source', async () => {
  const bare = await run('cp projet copie');
  assert.equal(bare.stderr, "cp: -r non spécifié ; omission du répertoire 'projet'\n");
  assert.equal(bare.exitCode, 1);
  assert.equal(bare.fsState['/home/awa/copie'], undefined);
  const rec = await run('cp -r projet archives');
  assert.equal(rec.exitCode, 0);
  for (const path of ['/home/awa/archives/projet', '/home/awa/archives/projet/main.txt', '/home/awa/archives/projet/sous', '/home/awa/archives/projet/sous/deep.txt']) {
    assert.ok(rec.fsState[path], path);
  }
  assert.ok(rec.fsState['/home/awa/projet/sous/deep.txt'], 'la source est intacte');
  const asName = await run('cp -R projet neuf');
  assert.ok(asName.fsState['/home/awa/neuf/sous/deep.txt']);
});

test('cp : source absente, destination dont le parent est absent, même fichier, dossier dans lui-même, cible non dossier, opérandes manquants', async () => {
  const noSource = await run('cp absent archives');
  assert.equal(noSource.stderr, "cp: impossible d'évaluer 'absent': Aucun fichier ou dossier de ce type\n");
  assert.equal(noSource.exitCode, 1);
  const noParent = await run('cp notes.txt absent/x.txt');
  assert.match(noParent.stderr, /cp: impossible de créer le fichier standard 'absent\/x\.txt': Aucun fichier ou dossier de ce type/);
  const same = await run('cp notes.txt notes.txt');
  assert.equal(same.stderr, "cp: 'notes.txt' et 'notes.txt' sont le même fichier\n");
  const itself = await run('cp -r projet projet/sous');
  assert.match(itself.stderr, /impossible de copier un répertoire 'projet' dans lui-même/);
  const target = await run('cp notes.txt vide.txt projet/main.txt');
  assert.equal(target.stderr, "cp: la cible 'projet/main.txt' n'est pas un répertoire\n");
  const dirOnFile = await run('cp -r projet notes.txt');
  assert.match(dirOnFile.stderr, /impossible d'écraser le non-répertoire 'notes\.txt' avec le répertoire 'projet'/);
  assert.match((await run('cp')).stderr, /^cp: opérande de fichier manquant/);
  assert.match((await run('cp notes.txt')).stderr, /^cp: opérande de fichier cible manquant après 'notes\.txt'/);
  assert.equal((await run('cp -x a b')).exitCode, 2);
});

test('mv : renommer, déplacer dans un dossier, déplacer un dossier avec son contenu ; la source disparaît', async () => {
  const rename = await run('mv notes.txt memo.txt');
  assert.equal(rename.fsState['/home/awa/memo.txt'].content, 'une\ndeux\n');
  assert.equal(rename.fsState['/home/awa/notes.txt'], undefined);
  const into = await run('mv notes.txt archives');
  assert.ok(into.fsState['/home/awa/archives/notes.txt']);
  assert.equal(into.fsState['/home/awa/notes.txt'], undefined);
  const tree = await run('mv projet archives');
  assert.ok(tree.fsState['/home/awa/archives/projet/sous/deep.txt']);
  assert.equal(tree.fsState['/home/awa/projet'], undefined);
  assert.equal(tree.fsState['/home/awa/projet/main.txt'], undefined);
  const many = await run('mv notes.txt vide.txt archives');
  assert.ok(many.fsState['/home/awa/archives/notes.txt'] && many.fsState['/home/awa/archives/vide.txt']);
});

test('mv : écrase silencieusement un fichier existant ; erreurs au format de bash pour source absente, conflits, soi-même', async () => {
  const over = await run('mv notes.txt vide.txt');
  assert.equal(over.exitCode, 0);
  assert.equal(over.fsState['/home/awa/vide.txt'].content, 'une\ndeux\n');
  const noSource = await run('mv absent archives');
  assert.equal(noSource.stderr, "mv: impossible d'évaluer 'absent': Aucun fichier ou dossier de ce type\n");
  assert.equal(noSource.exitCode, 1);
  const noParent = await run('mv notes.txt absent/x');
  assert.equal(noParent.stderr, "mv: impossible de déplacer 'notes.txt' vers 'absent/x': Aucun fichier ou dossier de ce type\n");
  assert.ok(noParent.fsState['/home/awa/notes.txt'], 'la source reste en place après un échec');
  const same = await run('mv notes.txt ./notes.txt');
  assert.equal(same.stderr, "mv: 'notes.txt' et './notes.txt' sont le même fichier\n");
  const inside = await run('mv projet projet/sous');
  assert.match(inside.stderr, /impossible de déplacer 'projet' vers un sous-répertoire de lui-même/);
  const dirOnFile = await run('mv projet notes.txt');
  assert.match(dirOnFile.stderr, /impossible d'écraser le non-répertoire 'notes\.txt' avec le répertoire 'projet'/);
  const fileOnDir = await run('mv notes.txt projet/sous/../sous\nls');
  assert.equal(fileOnDir.exitCode, 0, 'un dossier existant reçoit le fichier');
  const target = await run('mv notes.txt vide.txt projet/main.txt');
  assert.match(target.stderr, /mv: la cible 'projet\/main\.txt' n'est pas un répertoire/);
  assert.match((await run('mv')).stderr, /^mv: opérande de fichier manquant/);
  assert.match((await run('mv notes.txt')).stderr, /^mv: opérande de fichier cible manquant après 'notes\.txt'/);
});

test('mv : un dossier sur un dossier non vide est refusé ; le dossier courant ne se déplace pas', async () => {
  const full = await run('mkdir archives/projet\ntouch archives/projet/x\nmv projet archives');
  assert.match(full.stderr, /impossible de déplacer 'projet' vers 'archives\/projet': Le dossier n'est pas vide/);
  assert.ok(full.fsState['/home/awa/projet/main.txt'], 'la source reste en place');
  const cwd = await run('cd projet\nmv ../projet ../archives');
  assert.match(cwd.stderr, /déplacer le dossier courant ou l'un de ses parents n'est pas pris en charge/);
  assert.ok(cwd.fsState['/home/awa/projet']);
});

test('rm : supprime un fichier ; un dossier sans -r est refusé ; -r supprime tout ; la suppression ne touche que la cible', async () => {
  const file = await run('rm notes.txt');
  assert.equal(file.exitCode, 0);
  assert.equal(file.fsState['/home/awa/notes.txt'], undefined);
  assert.ok(file.fsState['/home/awa/vide.txt']);
  const bare = await run('rm projet');
  assert.equal(bare.stderr, "rm: impossible de supprimer 'projet': est un dossier\n");
  assert.equal(bare.exitCode, 1);
  assert.ok(bare.fsState['/home/awa/projet/main.txt']);
  const rec = await run('rm -r projet');
  assert.equal(rec.exitCode, 0);
  for (const key of Object.keys(rec.fsState)) assert.ok(!key.startsWith('/home/awa/projet'), key + ' devrait avoir disparu');
  assert.ok(rec.fsState['/home/awa/notes.txt'] && rec.fsState['/home/awa/archives'], 'les voisins sont intacts');
  assert.equal((await run('rm -R projet')).exitCode, 0);
});

test('rm : cible absente (message, et silence avec -f), sans opérande, « . », « / », dossier courant, option refusée', async () => {
  const missing = await run('rm absent');
  assert.equal(missing.stderr, "rm: impossible de supprimer 'absent': Aucun fichier ou dossier de ce type\n");
  assert.equal(missing.exitCode, 1);
  const forced = await run('rm -f absent');
  assert.equal(forced.stderr, '');
  assert.equal(forced.exitCode, 0);
  assert.match((await run('rm')).stderr, /^rm: opérande manquant/);
  assert.equal((await run('rm -f')).exitCode, 0);
  const dot = await run('rm -r .');
  assert.match(dot.stderr, /refus de supprimer le répertoire '\.' ou '\.\.'/);
  assert.equal(dot.exitCode, 1);
  const root = await run('rm -rf /');
  assert.match(root.stderr, /il est dangereux d'opérer récursivement sur '\/'/);
  assert.ok(root.fsState['/home/awa/notes.txt'], 'rien n\'est supprimé');
  const parent = await run('cd projet\nrm -r /home/awa/projet');
  assert.match(parent.stderr, /supprimer le dossier courant ou l'un de ses parents n'est pas pris en charge/);
  assert.ok(parent.fsState['/home/awa/projet/main.txt']);
  assert.equal((await run('rm -i notes.txt')).exitCode, 2);
  assert.equal((await run('rm -rf archives')).fsState['/home/awa/archives'], undefined);
});

test('cat : un ou plusieurs fichiers, à travers un lien ; absent, dossier, sans opérande : messages de bash', async () => {
  assert.equal((await run('cat notes.txt')).stdout, 'une\ndeux\n');
  assert.equal((await run('cat notes.txt projet/main.txt')).stdout, 'une\ndeux\ncode\n');
  assert.equal((await run('ln -s notes.txt l\ncat l')).stdout, 'une\ndeux\n');
  const missing = await run('cat absent notes.txt');
  assert.equal(missing.stderr, 'cat: absent: Aucun fichier ou dossier de ce type\n');
  assert.equal(missing.stdout, 'une\ndeux\n', 'les fichiers suivants sont tout de même lus');
  assert.equal(missing.exitCode, 1);
  assert.equal((await run('cat projet')).stderr, 'cat: projet: est un dossier\n');
  const none = await run('cat');
  assert.match(none.stderr, /lecture de l'entrée standard non prise en charge/);
  assert.equal(none.exitCode, 2);
  assert.equal((await run('cat -n notes.txt')).exitCode, 2);
});

test('ln -s : crée un lien qui reflète la cible ; cible relative lue depuis le dossier du lien ; lien cassé possible', async () => {
  const r = await run('ln -s notes.txt raccourci\ncat raccourci\necho trois >> notes.txt\ncat raccourci');
  assert.equal(r.stdout, 'une\ndeux\nune\ndeux\ntrois\n');
  assert.equal(r.fsState['/home/awa/raccourci'].type, 'link');
  assert.equal(r.fsState['/home/awa/raccourci'].linkTo, 'notes.txt');
  assert.deepEqual(checkState(r, { expectFs: [{ path: '/home/awa/raccourci', type: 'link', linkTo: 'notes.txt' }] }), { ok: true, failures: [] });
  // Cible relative lue depuis le dossier du lien (/tmp), pas depuis le dossier courant.
  const relative = await run('ln -s notes.txt /tmp/lien\ncat /tmp/lien');
  assert.equal(relative.stdout, '');
  assert.equal(relative.stderr, 'cat: /tmp/lien: Aucun fichier ou dossier de ce type\n');
  const absolute = await run('ln -s /home/awa/notes.txt /tmp/lien\ncat /tmp/lien');
  assert.equal(absolute.stdout, 'une\ndeux\n');
  // Cible renommée : le lien est cassé.
  const renamed = await run('ln -s notes.txt l\nmv notes.txt anciennes-notes.txt\ncat l');
  assert.match(renamed.stderr, /cat: l: Aucun fichier ou dossier de ce type/);
  // Lien vers une cible absente : autorisé.
  assert.equal((await run('ln -s inexistant l')).exitCode, 0);
  // Lien vers un dossier : cd et ls le suivent.
  const dirLink = await run('ln -s projet p\ncd p\npwd\nls');
  assert.equal(dirLink.stdout, '/home/awa/projet\nmain.txt sous\n');
});

test('ln : nom déjà pris, dossier existant comme destination, lien physique non simulé, opérandes manquants, option refusée', async () => {
  const exists = await run('ln -s notes.txt vide.txt');
  assert.equal(exists.stderr, "ln: impossible de créer le lien symbolique 'vide.txt': Le fichier existe\n");
  assert.equal(exists.exitCode, 1);
  assert.equal(exists.fsState['/home/awa/vide.txt'].type, 'file', 'rien n\'est écrasé');
  const inDir = await run('ln -s /home/awa/notes.txt archives');
  assert.equal(inDir.fsState['/home/awa/archives/notes.txt'].type, 'link');
  const noParent = await run('ln -s notes.txt absent/l');
  assert.match(noParent.stderr, /Aucun fichier ou dossier de ce type/);
  const hard = await run('ln notes.txt dur');
  assert.match(hard.stderr, /liens physiques non pris en charge dans ce simulateur/);
  assert.equal(hard.exitCode, 2);
  assert.equal(hard.fsState['/home/awa/dur'], undefined);
  assert.match((await run('ln -s')).stderr, /^ln: opérande de fichier manquant/);
  assert.equal((await run('ln -sf a b')).exitCode, 2);
  const loop = await run('ln -s b a\nln -s a b\ncat a');
  assert.match(loop.stderr, /Trop de niveaux de liens symboliques/);
});

test('find : -name (jokers * et ?), -type f / d / l, départ explicite ou implicite, chemins affichés tels que donnés, tri alphabétique', async () => {
  assert.equal((await run('find projet')).stdout, 'projet\nprojet/main.txt\nprojet/sous\nprojet/sous/deep.txt\n');
  assert.equal((await run('find projet -name "*.txt"')).stdout, 'projet/main.txt\nprojet/sous/deep.txt\n');
  assert.equal((await run('find projet -name "ma?n.txt"')).stdout, 'projet/main.txt\n');
  assert.equal((await run('find projet -type d')).stdout, 'projet\nprojet/sous\n');
  assert.equal((await run('find projet -type f -name "d*"')).stdout, 'projet/sous/deep.txt\n', 'les critères se cumulent');
  assert.equal((await run('find . -name "*.txt"')).stdout.split('\n')[0], './notes.txt');
  assert.equal((await run('find -type d')).stdout.split('\n')[0], '.', 'sans chemin : le dossier courant');
  assert.equal((await run('find /home/awa/projet -name "main.txt"')).stdout, '/home/awa/projet/main.txt\n');
  assert.equal((await run('find projet -name "MAIN.TXT"')).stdout, '', '-name distingue les majuscules');
  assert.equal((await run('find projet -name "*.pdf"')).stdout, '');
  const links = await run('ln -s notes.txt l1\nln -s projet l2\nfind . -type l');
  assert.equal(links.stdout, './l1\n./l2\n', 'les liens ne sont pas suivis : un lien vers un dossier est une feuille');
  assert.equal((await run('find /home/awa/.bashrc')).stdout, '/home/awa/.bashrc\n');
  const afterRm = await run('rm projet/main.txt\nfind projet -name "*.txt"');
  assert.equal(afterRm.stdout, 'projet/sous/deep.txt\n');
});

test('find : chemin absent, argument manquant, type invalide, critère ou motif non pris en charge', async () => {
  const missing = await run('find absent');
  assert.equal(missing.stderr, "find: 'absent': Aucun fichier ou dossier de ce type\n");
  assert.equal(missing.exitCode, 1);
  const partial = await run('find absent projet -type d');
  assert.equal(partial.stdout, 'projet\nprojet/sous\n', 'les autres chemins sont tout de même parcourus');
  assert.equal(partial.exitCode, 1);
  assert.match((await run('find . -name')).stderr, /find: argument manquant pour « -name »/);
  assert.match((await run('find . -type x')).stderr, /find: argument invalide pour -type : 'x'/);
  const size = await run('find . -size 1');
  assert.equal(size.stderr, 'find: critère non pris en charge dans ce cours : -size\n');
  assert.equal(size.exitCode, 2);
  assert.equal((await run('find . -name "[ab]*"')).exitCode, 2);
  // Une étoile non protégée est refusée par le terminal simulé (le shell la développerait avant find).
  const bare = await run('find . -name *.txt');
  assert.match(bare.stderr, /syntaxe non prise en charge dans ce cours : \*/);
  assert.deepEqual(bare.cmdLog, []);
});

test('ls -a : « . » et « .. » en tête, fichiers cachés inclus ; sans -a, rien de caché ; autres options toujours refusées', async () => {
  // Ordre des locales UTF-8 (fr_FR, en_US) : le point initial est ignoré, « archives » précède donc « .bashrc ».
  assert.equal((await run('ls -a')).stdout, '. .. archives .bashrc notes.txt projet vide.txt\n');
  assert.equal((await run('ls')).stdout, 'archives notes.txt projet vide.txt\n');
  assert.equal((await run('ls -a projet')).stdout, '. .. main.txt sous\n');
  assert.equal((await run('ls -a notes.txt')).stdout, 'notes.txt\n');
  assert.equal((await run('ls -a absent')).exitCode, 2);
  const long = await run('ls -l');
  assert.match(long.stderr, /ls: option non prise en charge dans ce cours : -l/);
  assert.equal((await run('ls -al')).exitCode, 2, '-al n\'est pas pris en charge');
  const hidden = await run('mkdir .cache\ntouch .alpha\nls -a');
  assert.equal(hidden.stdout, '. .. .alpha archives .bashrc .cache notes.txt projet vide.txt\n', 'ordre des locales : le point initial est ignoré');
});

test('redirections : > crée ou écrase, >> ajoute ; la sortie standard seule va dans le fichier, l\'erreur reste affichée', async () => {
  const r = await run('echo un > f\necho deux >> f\necho trois >> f\ncat f\necho remplace > f\ncat f');
  assert.equal(r.stdout, 'un\ndeux\ntrois\nremplace\n');
  assert.equal(r.fsState['/home/awa/f'].content, 'remplace\n');
  const append = await run('echo fin >> notes.txt');
  assert.equal(append.fsState['/home/awa/notes.txt'].content, 'une\ndeux\nfin\n');
  assert.equal(append.stdout, '', 'rien n\'est affiché : la sortie est dans le fichier');
  const overwrite = await run('echo seul > notes.txt');
  assert.equal(overwrite.fsState['/home/awa/notes.txt'].content, 'seul\n');
  const created = await run('echo x >> nouveau');
  assert.equal(created.fsState['/home/awa/nouveau'].content, 'x\n', '>> crée aussi le fichier');
  const stderrStays = await run('cat absent > f');
  assert.equal(stderrStays.stderr, 'cat: absent: Aucun fichier ou dossier de ce type\n');
  assert.equal(stderrStays.fsState['/home/awa/f'].content, '', 'le fichier est créé (et vidé) avant la commande, comme dans bash');
  assert.equal(stderrStays.exitCode, 1);
  const fromLs = await run('ls > liste.txt\ncat liste.txt');
  assert.equal(fromLs.stdout, 'archives liste.txt notes.txt projet vide.txt\n', 'le fichier existe déjà au moment de ls');
  const glued = await run('echo a>g\necho b>>g\ncat g');
  assert.equal(glued.stdout, 'a\nb\n');
  assert.equal((await run('echo "a  b" > g\ncat g')).stdout, 'a  b\n');
});

test('redirections : cible dossier, parent absent, lien (suivi, ou cible pendante créée), fichier lu = fichier écrit', async () => {
  const toDir = await run('echo x > projet');
  assert.equal(toDir.stderr, 'bash: projet: est un dossier\n');
  assert.equal(toDir.exitCode, 1);
  const noParent = await run('echo x > absent/f');
  assert.equal(noParent.stderr, 'bash: absent/f: Aucun fichier ou dossier de ce type\n');
  assert.equal(noParent.fsState['/home/awa/absent'], undefined);
  const viaLink = await run('ln -s notes.txt l\necho trois >> l\ncat notes.txt');
  assert.equal(viaLink.stdout, 'une\ndeux\ntrois\n');
  assert.equal(viaLink.fsState['/home/awa/l'].type, 'link', 'le lien reste un lien');
  const dangling = await run('ln -s futur l\necho x > l\ncat futur');
  assert.equal(dangling.stdout, 'x\n');
  const same = await run('cat notes.txt > notes.txt');
  assert.equal(same.stderr, "cat: notes.txt: le fichier d'entrée est aussi le fichier de sortie\n");
  assert.equal(same.exitCode, 1);
  const empty = await run('echo x > ""');
  assert.match(empty.stderr, /^bash: : Aucun fichier ou dossier de ce type/);
  const tilde = await run('echo salut > ~/tilde.txt');
  assert.match(tilde.stderr, /syntaxe non prise en charge dans ce cours : ~/, 'le tilde reste refusé tant que la machine ne l\'a pas enseigné');
  assert.equal(tilde.fsState['/home/awa/tilde.txt'], undefined);
  const taught = await run('echo salut > ~/tilde.txt\ncat tilde.txt', { tilde: true });
  assert.equal(taught.stdout, 'salut\n');
});

test('redirections : refusées par défaut ; les formes non simulées (2>, >&, <, |, plusieurs, cible absente) le restent', async () => {
  const refused = await ShellSim.execute('echo x > f', '', { allow: ALL });
  assert.equal(refused.stderr, 'bash: syntaxe non prise en charge dans ce cours : >\n');
  assert.equal(refused.exitCode, 2);
  assert.deepEqual(refused.cmdLog, []);
  for (const [line, token] of [['echo x 2> f', '2>'], ['echo x >& f', '>&'], ['echo x >| f', '>|'], ['echo x > f > g', '>'], ['cat < f', '<'], ['echo x | cat', '|'], ['> f', '>']]) {
    const r = await run(line);
    assert.equal(r.stderr, `bash: syntaxe non prise en charge dans ce cours : ${token}\n`, line);
    assert.equal(r.exitCode, 2, line);
    assert.deepEqual(r.cmdLog, [], line);
  }
  const noTarget = await run('echo x >');
  assert.equal(noTarget.stderr, 'bash: erreur de syntaxe près du symbole inattendu « newline »\n');
  assert.equal(noTarget.exitCode, 2);
  const beforeSeparator = await run('echo x > ; pwd');
  assert.match(beforeSeparator.stderr, /erreur de syntaxe près du symbole inattendu « ; »/);
  // Séparateurs : la redirection ne concerne que sa commande.
  const separated = await run('echo a > f; echo b\ncat f');
  assert.equal(separated.stdout, 'b\na\n');
});

test('liste blanche : une commande non autorisée est refusée avec le message « vraie commande », sans effet sur l\'arbre', async () => {
  for (const name of ['mkdir x', 'touch x', 'cp notes.txt x', 'mv notes.txt x', 'rm notes.txt', 'cat notes.txt', 'ln -s a b', 'find .']) {
    const r = await ShellSim.execute(name, '', { fs: FS, allow: ['pwd', 'ls'] });
    assert.match(r.stderr, /« [a-z]+ » est une vraie commande Linux, mais elle n'est pas disponible/, name);
    assert.equal(r.exitCode, 127, name);
    assert.deepEqual(Object.keys(r.fsState).sort(), Object.keys(FS).sort(), name);
  }
  // Par défaut (liste historique : whoami, pwd, echo, uname, ls), aucune commande de manipulation n'est ouverte.
  const byDefault = await ShellSim.execute('mkdir x', '');
  assert.equal(byDefault.exitCode, 127);
  // Une faute de frappe reste « commande introuvable ».
  assert.match((await run('mkdirr x')).stderr, /commande introuvable/);
});

test('aucune E/S réelle : l\'arbre est en mémoire, la machine fournie n\'est pas modifiée, deux exécutions indépendantes', async () => {
  const before = JSON.stringify(FS);
  const first = await run('mkdir nouveau\ntouch nouveau/a\nrm notes.txt');
  assert.ok(first.fsState['/home/awa/nouveau/a']);
  assert.equal(JSON.stringify(FS), before, 'l\'objet fs passé en option n\'est pas modifié');
  const second = await run('ls');
  assert.ok(second.stdout.includes('notes.txt'), 'une nouvelle exécution repart de la machine d\'origine');
  // Des chemins de l'hôte ne sont jamais touchés : « /etc/passwd » n'existe que s'il est dans la machine.
  const host = await ShellSim.execute('cat /etc/hostname', '', { fs: { '/': dir, '/home': dir, '/home/awa': dir }, allow: ALL });
  assert.match(host.stderr, /Aucun fichier ou dossier de ce type/);
  const source = fs.readFileSync(require.resolve('../assets/js/engines/shell-sim-engine'), 'utf8');
  assert.doesNotMatch(source, /require\(['"](?:node:)?(?:fs|child_process|net|http|https|os)['"]\)/, 'le moteur ne charge aucun module d\'E/S');
});

test('limites : 300 entrées et 20000 caractères par fichier ; la limite est signalée, jamais ignorée en silence', async () => {
  let script = '';
  for (let i = 0; i < 300; i++) script += 'touch f' + i + (i % 20 === 19 ? '\n' : '; ');
  const full = await run(script, { fs: { '/': dir, '/home': dir, '/home/awa': dir } });
  assert.match(full.stderr, /limite de 300 entrées atteinte/);
  assert.ok(Object.keys(full.fsState).length <= 300);
  assert.equal(full.exitCode, 1);
  let big = 'echo "' + 'x'.repeat(1900) + '" > gros\n';
  for (let i = 0; i < 12; i++) big += 'echo "' + 'x'.repeat(1900) + '" >> gros\n';
  const huge = await run(big);
  assert.match(huge.stderr, /Fichier trop grand pour le terminal simulé/);
  assert.ok(huge.fsState['/home/awa/gros'].content.length <= 20000);
});

test('session interactive : l\'état (cwd, fichiers, journal des commandes) est conservé d\'une ligne à l\'autre', () => {
  const session = ShellSim.createSession(OPTIONS);
  assert.equal(session.exec('mkdir devoirs').exitCode, 0);
  assert.equal(session.exec('cd devoirs').prompt, 'awa@debian:~/devoirs$ ');
  assert.equal(session.exec('echo bonjour > a.txt').exitCode, 0);
  assert.equal(session.exec('cat a.txt').stdout, 'bonjour\n');
  assert.equal(session.exec('rm dossier-absent').exitCode, 1);
  const state = session.state();
  assert.equal(state.cwd, '/home/awa/devoirs');
  assert.equal(state.fs['/home/awa/devoirs/a.txt'].content, 'bonjour\n');
  assert.deepEqual(state.cmdLog, ['mkdir devoirs', 'cd devoirs', 'echo bonjour > a.txt', 'cat a.txt', 'rm dossier-absent']);
});

test('test par état : expectFs voit les créations, copies, déplacements et suppressions ; une mauvaise séance est refusée', async () => {
  const good = await run('mkdir devoirs\ncp notes.txt devoirs\nmv vide.txt devoirs/v.txt\nrm -r projet');
  assert.deepEqual(checkState(good, { expectFs: [
    { path: '/home/awa/devoirs', type: 'dir' },
    { path: '/home/awa/devoirs/notes.txt', type: 'file', content: 'une\ndeux\n' },
    { path: '/home/awa/devoirs/v.txt', type: 'file' },
    { path: '/home/awa/vide.txt', exists: false },
    { path: '/home/awa/projet', exists: false }
  ] }), { ok: true, failures: [] });
  const bad = await run('mkdir devoirs\ncp notes.txt devoirs');
  const verdict = checkState(bad, { expectFs: [{ path: '/home/awa/projet', exists: false }, { path: '/home/awa/devoirs/v.txt', type: 'file' }] });
  assert.equal(verdict.ok, false);
  assert.deepEqual(verdict.failures, ['fs:/home/awa/projet:present', 'fs:/home/awa/devoirs/v.txt:absent']);
});
