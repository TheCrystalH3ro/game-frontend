import { readFileSync } from 'node:fs';

const langs = ['sk', 'en', 'zh'];

const flatten = (obj, prefix = '') =>
  Object.entries(obj).flatMap(([k, v]) =>
    typeof v === 'object' && v !== null ? flatten(v, `${prefix}${k}.`) : [`${prefix}${k}`]);

const keys = Object.fromEntries(langs.map(l =>
  [l, new Set(flatten(JSON.parse(readFileSync(`public/i18n/${l}.json`, 'utf8'))))]));
const all = new Set(langs.flatMap(l => [...keys[l]]));

let ok = true;
for (const l of langs)
  for (const k of all)
    if (!keys[l].has(k)) { console.error(`${l}: chýba ${k}`); ok = false; }

process.exit(ok ? 0 : 1);
