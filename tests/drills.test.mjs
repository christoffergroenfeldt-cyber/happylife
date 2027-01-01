// Database tests for Øvelser (drills + attempts) against schema.sql in PGlite.
// Run: npm i --no-save @electric-sql/pglite && node --test tests/drills.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { PGlite } from '@electric-sql/pglite';

const db = new PGlite();
await db.exec(`
  create role anon; create role authenticated; create role service_role;
  create schema auth;
  create table auth.users (id uuid primary key);
  create function auth.uid() returns uuid language sql stable as
    $$ select nullif(current_setting('test.uid', true), '')::uuid $$;
  grant usage on schema auth to authenticated, anon; grant execute on function auth.uid() to authenticated, anon;
`);
await db.exec(readFileSync(new URL('../schema.sql', import.meta.url), 'utf8'));
await db.exec(`grant usage on schema public to authenticated, anon;`);
const DAD = '00000000-0000-0000-0000-00000000000d', KID = '00000000-0000-0000-0000-00000000000c', KID2 = '00000000-0000-0000-0000-0000000000c2', OTHER = '00000000-0000-0000-0000-0000000000ff';
for (const u of [DAD, KID, KID2, OTHER]) await db.query('insert into auth.users values ($1)', [u]);
async function as(user, sql, params = []) {
  await db.exec(`set test.uid = '${user}'`); await db.exec('set role authenticated');
  try { return (await db.query(sql, params)).rows; } finally { await db.exec('reset role'); }
}
const fam = (await as(DAD, `select * from create_family('G', 'Dad', '{father}')`))[0];
await as(KID, `select join_family($1, 'Carl', '{child}')`, [fam.invite_code]);
await as(KID2, `select join_family($1, 'Victor', '{child}')`, [fam.invite_code]);
await as(OTHER, `select * from create_family('X', 'Other', '{father}')`);
const set = JSON.parse(readFileSync(new URL('../school/drills-dansk.json', import.meta.url), 'utf8')).sets[0];
const [{ id: DRILL }] = (await db.query(`insert into drills(family_id, ext_id, area, title, items) values ($1, $2, $3, $4, $5) returning id`,
  [fam.id, set.ext, set.area, set.title, JSON.stringify(set.items)])).rows;

test('family reads drills, others do not, nobody writes them', async () => {
  assert.equal((await as(KID, 'select id from drills')).length, 1);
  assert.equal((await as(OTHER, 'select id from drills')).length, 0);
  await assert.rejects(as(DAD, `insert into drills(ext_id, area, title, items) values ('x','x','x','[]')`));
});

test('a child saves its own attempts; parents see all, siblings do not', async () => {
  await as(KID, `insert into drill_attempts(drill_id, score, total, by_area) values ($1, 9, 12, '{"nutids-r":[9,12]}')`, [DRILL]);
  await assert.rejects(as(KID, `insert into drill_attempts(drill_id, user_id, score, total) values ($1, $2, 12, 12)`, [DRILL, KID2]));
  await assert.rejects(as(KID, `insert into drill_attempts(drill_id, score, total) values ($1, 13, 12)`, [DRILL]));
  await assert.rejects(as(OTHER, `insert into drill_attempts(drill_id, score, total) values ($1, 1, 12)`, [DRILL]));
  assert.equal((await as(DAD, 'select * from drill_attempts')).length, 1);
  assert.equal((await as(KID, 'select * from drill_attempts')).length, 1);
  assert.equal((await as(KID2, 'select * from drill_attempts')).length, 0);
  await assert.rejects(as(KID, `update drill_attempts set score = 12`));
});

test('every exercise has a right answer and distinct options', () => {
  const all = JSON.parse(readFileSync(new URL('../school/drills-dansk.json', import.meta.url), 'utf8'));
  for (const s of all.sets) for (const it of s.items) {
    assert.ok(it.o.length >= 2 && new Set(it.o).size === it.o.length, it.q);
    if (s.kind === 'check') assert.ok(all.areas[it.a], `area ${it.a}`);
  }
});

test('Lektier chat: parents and that child only; read marks', async () => {
  await as(DAD, `insert into lesson_msgs(child, subject, body) values ($1, 'Dansk', 'Flot komma!')`, [KID]);
  await as(KID, `insert into lesson_msgs(child, subject, body) values ($1, 'Dansk', 'Tak')`, [KID]);
  await assert.rejects(as(KID, `insert into lesson_msgs(child, subject, body) values ($1, 'Dansk', 'hej')`, [KID2]));
  await assert.rejects(as(KID, `insert into lesson_msgs(child, subject, body, author) values ($1, 'Dansk', 'x', $2)`, [KID, DAD]));
  await assert.rejects(as(OTHER, `insert into lesson_msgs(child, subject, body) values ($1, 'Dansk', 'x')`, [KID]));
  await assert.rejects(as(DAD, `insert into lesson_msgs(child, subject, body) values ($1, 'Dansk', '  ')`, [KID]));
  assert.equal((await as(DAD, 'select * from lesson_msgs')).length, 2);
  assert.equal((await as(KID, 'select * from lesson_msgs')).length, 2);
  assert.equal((await as(KID2, 'select * from lesson_msgs')).length, 0);
  assert.equal((await as(OTHER, 'select * from lesson_msgs')).length, 0);
  await assert.rejects(as(KID, `update lesson_msgs set body = 'x'`));
  assert.equal((await as(KID, `select lesson_read($1, 'Dansk') n`, [KID]))[0].n, 1);
  assert.equal((await as(KID2, `select lesson_read($1, 'Dansk') n`, [KID]))[0].n, 0);
  assert.equal((await as(DAD, `select lesson_read($1, 'Dansk') n`, [KID]))[0].n, 1);
  assert.equal((await as(DAD, `select lesson_read($1, 'Dansk') n`, [KID]))[0].n, 0);
});

test('task answers: the child writes its own, parents read, siblings do not', async () => {
  await db.exec('grant select on tasks to authenticated'); // as on Supabase
  const [{ id: TASK }] = (await db.query(`insert into tasks(family_id, title, recurrence, assignees) values ($1, 'Diktat', 'once', $2) returning id`, [fam.id, [KID]])).rows;
  await as(KID, `insert into task_answers(task_id, body) values ($1, 'Jeg løber hurtigt.')`, [TASK]);
  await as(KID, `update task_answers set body = 'Jeg løber meget hurtigt.', updated_at = now() where task_id = $1`, [TASK]);
  await assert.rejects(as(KID, `insert into task_answers(task_id, user_id, body) values ($1, $2, 'x')`, [TASK, KID2]));
  await assert.rejects(as(OTHER, `insert into task_answers(task_id, body) values ($1, 'x')`, [TASK]));
  assert.equal((await as(DAD, 'select body from task_answers'))[0].body, 'Jeg løber meget hurtigt.');
  assert.equal((await as(KID2, 'select * from task_answers')).length, 0);
  assert.equal((await as(DAD, `update task_answers set body = 'x' returning 1`)).length, 0);
  await as(KID, `insert into drill_attempts(drill_id, score, total, answers) values ($1, 1, 2, '[{"q":"a","chosen":"b","right":"b","ok":true}]')`, [DRILL]);
});
