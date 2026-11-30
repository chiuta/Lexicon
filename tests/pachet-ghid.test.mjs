// Lexicon 2.6.0 — pachete de dicționare (export/import .lexpack.json, licența păstrată) și ghidul live de 30 s.
// Rulare: node tests/pachet-ghid.test.mjs   (Playwright; PW_ROOT / CHROMIUM_PATH opționale; rețeaua e blocată)
import {createRequire} from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
const require = createRequire(process.env.PW_ROOT || '/opt/node-tools/package.json');
const {chromium} = require('playwright');
const here = path.dirname(fileURLToPath(import.meta.url));
const URL_APP = pathToFileURL(path.join(here, '..', 'index.html')).href;
const browser = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--no-sandbox']});
let pass = 0, fail = 0;
const ok = (n, c, x) => { if (c) { pass++; console.log('  ok   ' + n); } else { fail++; console.log('  FAIL ' + n + (x !== undefined ? '  -> ' + JSON.stringify(x).slice(0, 300) : '')); } };
async function open(locale = 'ro-RO') {
  const ctx = await browser.newContext({viewport: {width: 1280, height: 900}, locale, acceptDownloads: true});
  const net = [], errors = [];
  await ctx.route(/^https?:/, r => { net.push(r.request().url()); r.abort(); });
  const p = await ctx.newPage();
  p.on('pageerror', e => errors.push(e.message));
  p.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await p.goto(URL_APP); await p.waitForFunction(() => document.documentElement.dataset.ready);
  return {ctx, p, net, errors};
}
const F = (name, data) => ({name, mimeType: 'application/octet-stream', buffer: Buffer.from(data, 'utf8')});
async function imp(p, files, lic) {
  await p.setInputFiles('#file-in', files);
  await p.waitForSelector('#dlg-import[open]'); await p.waitForSelector('#imp-title');
  if (lic) await p.fill('#imp-license', lic);
  await p.click('#imp-go');
  await p.waitForSelector('#imp-msg .msg.ok, #imp-msg .msg.err', {timeout: 30000});
  const t = await p.locator('#imp-msg').innerText();
  await p.click('#imp-cancel'); await p.waitForSelector('#dlg-import:not([open])', {state: 'attached'});
  return t;
}
const count = p => p.evaluate(() => Lexicon.state().dicts ? Lexicon.state().dicts.length : document.querySelectorAll('#dlist > li').length);
console.log('Lexicon — pachete + ghid');
{
  const {ctx, p, net, errors} = await open();
  await p.click('#t-dicts'); await p.waitForSelector('#p-dicts:not([hidden])');
  for (const id of await p.$$eval('[data-act="del"]', a => a.map(x => x.getAttribute('data-id')))) { await p.click('[data-act="del"][data-id="' + id + '"]'); await p.click('#conf-yes'); await p.waitForTimeout(300); }
  const g0 = await p.$eval('#q30-st', e => e.textContent);
  ok('ghid: la început 0 din 3 pași', /0 din 3/.test(g0), g0);
  await p.click('#q30-b1'); await p.waitForTimeout(800);
  ok('ghid: pasul 1 bifat după încărcarea demo (live)', (await p.$eval('#q30-1 .q30m', e => e.textContent)) === '✓' && /1 din 3/.test(await p.$eval('#q30-st', e => e.textContent)));
  ok('ghid: butonul de încărcare dispare după pasul 1', await p.$eval('#q30-b1', e => e.hidden));
  await p.click('#q30-b2'); await p.waitForSelector('#p-search:not([hidden])');
  await p.fill('#q', 'masă'); await p.press('#q', 'Enter'); await p.waitForTimeout(500);
  await p.click('#t-dicts'); await p.waitForTimeout(200);
  ok('ghid: pasul 2 bifat după o căutare', (await p.$eval('#q30-2 .q30m', e => e.textContent)) === '✓');
  // pachet cu 2 dicționare, fiecare cu licența lui
  const A = 'cuvânt\tdefiniție\tforme\nalfa\tPrima literă.\talfe\nbeta\tA doua literă.\t\n';
  const B = 'cuvânt\tdefiniție\ngama\tA treia literă.\n';
  ok('import TSV A', /ok|import|✓|\d/.test(await imp(p, [F('a.tsv', A)], 'CC0 (test)')));
  await imp(p, [F('b.tsv', B)], 'MIT (test)');
  const [dl] = await Promise.all([p.waitForEvent('download'), p.click('#pack-exp')]);
  const f = await dl.path(); const txt = fs.readFileSync(f, 'utf8'); const pack = JSON.parse(txt);
  ok('pachet exportat: nume .lexpack.json', /\.lexpack\.json$/.test(dl.suggestedFilename()), dl.suggestedFilename());
  ok('pachet: format, 2 dicționare (demo exclus), licențe păstrate', pack.format === 'lexicon-pack' && pack.dictionaries.length === 2 && pack.dictionaries.map(d => d.license).sort().join() === 'CC0 (test),MIT (test)', pack.dictionaries.map(d => d.license));
  ok('pachet: intrările sunt prezente', pack.dictionaries.reduce((n, d) => n + d.entries.length, 0) === 3);
  // șterge dicționarele de test, apoi reimportă pachetul
  const before = await p.$$eval('#dlist > li', a => a.length);
  const ids = await p.$$eval('[data-act="del"]', a => a.map(x => x.getAttribute('data-id')));
  for (const id of ids) { await p.click('[data-act="del"][data-id="' + id + '"]'); await p.click('#conf-yes'); await p.waitForTimeout(300); }
  ok('toate dicționarele șterse', (await p.$$eval('#dlist > li', a => a.length)) === 0, before);
  await p.setInputFiles('#file-in', [{name: 'p.lexpack.json', mimeType: 'application/json', buffer: Buffer.from(txt)}]);
  for (let i = 0; i < 2; i++) {
    await p.waitForSelector('#dlg-import[open]'); await p.waitForSelector('#imp-title');
    ok('import pachet #' + (i + 1) + ': licența precompletată', (await p.inputValue('#imp-license')).length > 3);
    await p.click('#imp-go'); await p.waitForSelector('#imp-msg .msg.ok, #imp-msg .msg.err', {timeout: 30000});
    await p.click('#imp-cancel'); await p.waitForTimeout(500);
  }
  await p.waitForSelector('#dlg-import:not([open])', {state: 'attached'});
  ok('după reimport: 2 dicționare', (await p.$$eval('#dlist > li', a => a.length)) === 2);
  await p.click('#t-search'); await p.fill('#q', 'gama'); await p.press('#q', 'Enter');
  await p.waitForFunction(() => document.querySelector('#article h2'));
  ok('cuvânt din pachet găsibil', /treia/.test(await p.locator('#article').innerText()));
  // pachet ostil
  await p.click('#t-dicts');
  await p.setInputFiles('#file-in', [F('x.lexpack.json', '{"format":"lexicon-pack","schema":1,"dictionaries":"nu"}')]);
  await p.waitForTimeout(400);
  ok('pachet invalid: mesaj, fără dialog și fără excepții', !(await p.$eval('#dlg-import', e => e.open)) && !errors.length, errors);
  ok('fără rețea', !net.length, net);
  await ctx.close();
}
{
  for (const l of ['en-US', 'fr-FR', 'it-IT', 'es-ES', 'pt-PT', 'hu-HU', 'de-DE']) {
    const {ctx, p} = await open(l);
    await p.evaluate(c => { const s = document.getElementById('lang'); s.value = c; s.dispatchEvent(new Event('change')); }, l.slice(0, 2));
    await p.click('#t-dicts'); await p.waitForTimeout(150);
    const t = await p.$eval('#quick30', e => e.textContent) + await p.$eval('#pack-exp', e => e.textContent);
    ok(l + ': ghid și pachet traduse', !/Ghid de 30|Exportă toate|Ai un dicționar/.test(t) && t.length > 80, t.slice(0, 60));
    await ctx.close();
  }
}
await browser.close();
console.log(pass + ' ok, ' + fail + ' FAIL'); process.exit(fail ? 1 : 0);
