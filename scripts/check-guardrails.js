#!/usr/bin/env node
// Garde-fous déterministes de la maintenance automatisée.
// Compare la branche courante (HEAD) à la branche de base et échoue si :
//  1. un fichier protégé a changé ;
//  2. un fichier réservé à la famille node-lts change sur une autre famille ;
//  3. une option stricte d'un tsconfig*.json est affaiblie ;
//  4. des tests disparaissent, ou des tests sont désactivés (skip, only, xit, fit) ;
//  5. le lockfile ajoute un paquet qui lance un script d'installation.
// Les nouveaux paquets sont listés pour la revue, sans faire échouer.
// Usage : node scripts/check-guardrails.js [branche-de-base]   (défaut : $BASE_REF ou origin/master)
// La famille vient de $MAINT_FAMILY, sinon du nom de la branche (ex. maint/node-lts-26).
'use strict';
const { execFileSync } = require('child_process');
const path = require('path');
process.chdir(path.join(__dirname, '..'));

// Toujours interdits à l'agent (CI, revue, harnais, configs de lint et de tests, instantané d'API).
const PROTECTED = [
  '.github/*',
  'CODEOWNERS',
  'AGENTS.md',
  'scripts/*',
  'api/*',
  '*.eslintrc*',
  '*eslint.config.*',
  '*prettier.config.*',
  '*.prettierrc*',
  '.prettierignore',
  '.commitlintrc*',
  'commitlint.config.*',
  '.husky/*',
  'eslint.rules.js',
  '*jest.config.*',
  'codecov.yml',
];
// Autorisés seulement sur une branche node-lts.
const NODE_LTS_ONLY = ['.circleci/*', '.nvmrc'];
// Fichiers de tests : ils peuvent changer, sans perdre de tests.
const TEST_FILES = ['*.test.ts', '*.spec.ts'];

const BASE = process.argv[2] || process.env.BASE_REF || 'origin/master';
const git = (...a) => execFileSync('git', a, { encoding: 'utf8', maxBuffer: 1 << 28 });
const atBase = (f) => {
  try {
    return git('show', `${BASE}:${f}`);
  } catch {
    return null;
  }
};
const atHead = (f) => {
  try {
    return git('show', `HEAD:${f}`);
  } catch {
    return null;
  }
};
const glob = (p) =>
  new RegExp(
    '^' +
      p
        .split('*')
        .map((s) => s.replace(/[.+?^${}()|[\]\\]/g, '\\$&'))
        .join('.*') +
      '$',
  );
const matches = (f, list) => list.find((p) => glob(p).test(f));

// Sur une pull request, GitHub Actions extrait un commit détaché : le nom de la branche vient de GITHUB_HEAD_REF.
const branch = process.env.GITHUB_HEAD_REF || git('rev-parse', '--abbrev-ref', 'HEAD').trim();
const family =
  process.env.MAINT_FAMILY ||
  ['security-audit', 'node-lts', 'angular-major', 'deps-major'].find((x) => branch.includes(x)) ||
  'inconnue';
const changed = git('diff', '--name-only', `${BASE}...HEAD`).split('\n').filter(Boolean);
const failures = [];
const notes = [];
console.log(`Base ${BASE}, branche ${branch}, famille ${family}, ${changed.length} fichier(s) modifié(s)`);

// 1 et 2. Chemins protégés
for (const f of changed) {
  const p = matches(f, PROTECTED);
  if (p) failures.push(`fichier protégé modifié : ${f} (motif ${p})`);
  const q = matches(f, NODE_LTS_ONLY);
  if (q && family !== 'node-lts') failures.push(`${f} ne change que dans la famille node-lts (famille ${family})`);
}

// 3. Options strictes de TypeScript et d'Angular
const STRICT_KEYS = [
  'strict',
  'noImplicitAny',
  'strictNullChecks',
  'strictFunctionTypes',
  'strictBindCallApply',
  'strictPropertyInitialization',
  'noImplicitThis',
  'alwaysStrict',
  'useUnknownInCatchVariables',
  'noImplicitReturns',
  'noImplicitOverride',
  'noFallthroughCasesInSwitch',
  'noPropertyAccessFromIndexSignature',
  'noUncheckedIndexedAccess',
  'exactOptionalPropertyTypes',
  'forceConsistentCasingInFileNames',
  'noUnusedLocals',
  'noUnusedParameters',
  'strictTemplates',
  'strictInjectionParameters',
  'strictInputAccessModifiers',
  'strictStandalone',
];
let ts = null;
try {
  ts = require('typescript');
} catch {
  /* repli ci-dessous */
}
const parseJsonc = (text) => {
  if (ts) {
    const r = ts.parseConfigFileTextToJson('tsconfig.json', text);
    if (!r.error) return r.config;
  }
  return JSON.parse(
    text.replace(/("(?:\\.|[^"\\])*")|\/\*[\s\S]*?\*\/|\/\/[^\n]*/g, (m, s) => s || '').replace(/,(\s*[}\]])/g, '$1'),
  );
};
for (const f of changed.filter((f) => /(^|\/)tsconfig[^/]*\.json$/.test(f))) {
  const b = atBase(f),
    h = atHead(f);
  if (b === null) continue;
  if (h === null) {
    failures.push(`tsconfig supprimé : ${f}`);
    continue;
  }
  const B = parseJsonc(b),
    H = parseJsonc(h);
  for (const sect of ['compilerOptions', 'angularCompilerOptions']) {
    for (const k of STRICT_KEYS) {
      if ((B[sect] || {})[k] === true && (H[sect] || {})[k] !== true)
        failures.push(`${f} : ${sect}.${k} n'est plus à true`);
    }
  }
  if ((B.compilerOptions || {}).skipLibCheck !== true && (H.compilerOptions || {}).skipLibCheck === true)
    failures.push(`${f} : skipLibCheck activé`);
}

// 4. Tests
const countTests = (s) => (s.match(/\b(it|test)\s*(\.each\s*\([^)]*\)\s*)?\(/g) || []).length;
const countOff = (s) => (s.match(/\b(xit|xtest|xdescribe|fit|fdescribe)\s*\(|\.(skip|only|todo)\s*\(/g) || []).length;
let tb = 0,
  th = 0,
  ob = 0,
  oh = 0;
for (const f of changed.filter((f) => matches(f, TEST_FILES))) {
  const b = atBase(f) || '',
    h = atHead(f) || '';
  tb += countTests(b);
  th += countTests(h);
  ob += countOff(b);
  oh += countOff(h);
}
if (th < tb) failures.push(`moins de tests dans les fichiers modifiés : ${tb} avant, ${th} après`);
if (oh > ob) failures.push(`tests désactivés ou isolés ajoutés (skip, only, xit, fit…) : ${ob} avant, ${oh} après`);

// 5. Lockfile
if (changed.includes('package-lock.json')) {
  const pkgs = (t) => (t ? JSON.parse(t).packages || {} : {});
  const B = pkgs(atBase('package-lock.json')),
    H = pkgs(atHead('package-lock.json'));
  const name = (k) => k.replace(/^.*node_modules\//, '');
  const added = Object.keys(H).filter((k) => k && !(k in B));
  if (added.length)
    notes.push(`nouveaux paquets (${added.length}) : ` + [...new Set(added.map(name))].sort().join(', '));
  for (const k of added.filter((k) => H[k].hasInstallScript))
    failures.push(`nouveau paquet avec script d'installation : ${name(k)}@${H[k].version}`);
}

for (const n of notes) console.log(`Pour la revue : ${n}`);
if (failures.length) {
  console.log(`\nÉCHEC : ${failures.length} garde-fou(s) non respecté(s)\n- ` + failures.join('\n- '));
  process.exit(1);
}
console.log('\nOK : garde-fous respectés');
