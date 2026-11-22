#!/usr/bin/env node
/**
 * Audit EN LECTURE SEULE : des élèves existants ont-ils de la progression sur les exercices retirés ou déplacés par le pilote
 * (Vague 1) ? À lancer contre la base voulue : `DATABASE_URL=... node scripts/audit-progress-aliases.js`
 * (sans variable, lit .env ; ne se connecte à rien d'autre).
 *
 * Garanties : transaction `READ ONLY` annulée à la fin ; aucun identifiant d'élève ni aucun code n'est affiché, seulement des
 * comptes. Code de sortie : 0 = audit fait ; 2 = connexion impossible (NON VÉRIFIÉ).
 */
const path = require('path');

try { require('dotenv').config({ path: path.join(__dirname, '..', '.env') }); } catch { /* dotenv facultatif */ }
const { Client } = require('pg');
const { RETIRED_EXERCISES } = require('../server/exercises/aliases');

const MOVED = ['lx-c1-e1', 'lx-c1-e2', 'lx-c1-e3']; // même énoncé, passés du Ch.1 au Ch.2 (identifiants conservés)
const RETIRED = Object.keys(RETIRED_EXERCISES);

async function main() {
  const client = new Client({ connectionString: process.env.DATABASE_URL, connectionTimeoutMillis: 8000, ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : undefined });
  try { await client.connect(); } catch (error) {
    process.stdout.write('NON VÉRIFIÉ : connexion impossible (' + (error.code || error.message) + ')\n');
    return 2;
  }
  try {
    await client.query('BEGIN READ ONLY');
    const host = (() => { try { return new URL(process.env.DATABASE_URL).hostname; } catch { return '?'; } })();
    process.stdout.write('Base interrogée (hôte) : ' + host + '\n\n');

    const ids = RETIRED.concat(MOVED);
    const attempts = await client.query(
      `SELECT exercise_id, COUNT(DISTINCT user_id)::int AS eleves, COALESCE(SUM(CASE WHEN solved THEN 1 ELSE 0 END), 0)::int AS resolus,
              COALESCE(SUM(attempts_count), 0)::int AS essais, COALESCE(SUM(CASE WHEN solution_revealed THEN 1 ELSE 0 END), 0)::int AS corriges_vus
         FROM user_exercise_attempts WHERE exercise_id = ANY($1) GROUP BY exercise_id ORDER BY exercise_id`, [ids]);
    process.stdout.write('Exercices retirés (b1-algo) et déplacés (b1-linux Ch.1 -> Ch.2) :\n');
    for (const id of ids) {
      const row = attempts.rows.find(r => r.exercise_id === id) || { eleves: 0, resolus: 0, essais: 0, corriges_vus: 0 };
      const kind = RETIRED.includes(id) ? 'RETIRÉ ' + (RETIRED_EXERCISES[id].carriesProgress ? '(report -> ' + RETIRED_EXERCISES[id].replacedBy + ')' : '(sans report)') : 'DÉPLACÉ (même énoncé)';
      process.stdout.write('  ' + id.padEnd(11) + kind.padEnd(34) + row.eleves + ' élève(s), ' + row.resolus + ' résolu(s), ' + row.essais + ' essai(s), ' + row.corriges_vus + ' corrigé(s) vu(s)\n');
    }

    const mastery = await client.query(
      `SELECT course_id, chapter_num, COUNT(DISTINCT user_id)::int AS eleves FROM user_chapter_progress
        WHERE mastery_checked = TRUE AND ((course_id = 'b1-algo' AND chapter_num = 1) OR (course_id = 'b1-linux' AND chapter_num IN (1, 2)))
        GROUP BY course_id, chapter_num ORDER BY course_id, chapter_num`);
    process.stdout.write('\nCase « maîtrise » cochée (sur l\'ancien contenu pour b1-algo Ch.1 et b1-linux Ch.1) :\n');
    if (!mastery.rows.length) process.stdout.write('  aucune\n');
    for (const row of mastery.rows) process.stdout.write('  ' + row.course_id + ' Ch.' + row.chapter_num + ' : ' + row.eleves + ' élève(s)\n');

    const total = await client.query('SELECT COUNT(DISTINCT user_id)::int AS eleves FROM user_exercise_attempts');
    process.stdout.write('\nÉlèves ayant au moins une tentative (toute la base) : ' + total.rows[0].eleves + '\n');
    await client.query('ROLLBACK');
  } finally {
    await client.end();
  }
  return 0;
}

main().then(code => { process.exitCode = code; }, error => { process.stderr.write(String(error && error.message || error) + '\n'); process.exitCode = 1; });
