#!/usr/bin/env node
/* verify.cjs – Instrumenten. Kontrollerar innehåll, ljud, röst och regler. */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const PUB = path.join(__dirname, 'public');
const read = (p) => fs.readFileSync(path.join(PUB, p), 'utf8');

let fel = 0, kontroller = 0;
function ok(namn, villkor, extra) {
  kontroller++;
  if (!villkor) { fel++; console.log('FEL: ' + namn + (extra ? ' — ' + extra : '')); }
}

/* ---------- data ---------- */
const sandbox = { window: {} };
vm.runInNewContext(read('data.js'), sandbox);
const D = sandbox.window.INST;
ok('data.js finns', !!D);
ok('15 rundor', D.rundor.length === 15, 'fick ' + D.rundor.length);
ok('3 nivåer', D.nivaer.length === 3);
[1, 2, 3].forEach((n) => {
  const antal = D.rundor.filter((r) => r.niva === n).length;
  ok('nivå ' + n + ' har 5 frågor', antal === 5, 'fick ' + antal);
});

const sedda = new Set();
D.rundor.forEach((r, i) => {
  const id = 'r' + (i + 1);
  ok(id + ' har frågetext', typeof r.fraga === 'string' && r.fraga.length > 0);
  ok(id + ' har talad fråga', typeof r.talaFraga === 'string' && r.talaFraga.endsWith('?'));
  ok(id + ' har rätt svar', typeof r.ratt === 'string' && r.ratt.length > 0);
  ok(id + ' har beröm', typeof r.rattText === 'string' && r.rattText.length > 10);
  ok(id + ' har ledtråd', typeof r.hint === 'string' && r.hint.length > 10);
  ok(id + ' har ljud', typeof r.ljud === 'string' && r.ljud.length > 0);
  ok(id + ' har 2–3 kort', r.kort.length >= 2 && r.kort.length <= 3, 'fick ' + r.kort.length);
  const rits = r.kort.map((k) => k.rit);
  ok(id + ' har exakt ett rätt kort', rits.filter((x) => x === r.ratt).length === 1, rits.join(','));
  ok(id + ' har unika kort', new Set(rits).size === rits.length, rits.join(','));
  ok(id + ' har rätt kort i listan', rits.includes(r.ratt));
  r.kort.forEach((k) => ok(id + ' kortet ' + k.rit + ' har ord', typeof k.ord === 'string' && k.ord.length > 0));
  const nyckel = r.ljud + '|' + r.kort.map((k) => k.rit).join(',');
  ok(id + ' är inte en dubblett', !sedda.has(nyckel), nyckel);
  sedda.add(nyckel);
  ok(id + ' har en nivå 1–3', [1, 2, 3].includes(r.niva));
});
ok('FEL1 finns', typeof D.FEL1 === 'string' && D.FEL1.length > 5);
ok('SLUT finns', typeof D.SLUT === 'string' && D.SLUT.length > 5);

/* ---------- app.js ---------- */
const app = read('app.js');
ok('ingen talsyntes i app.js', !/speechSynthesis/.test(app));
ok('ingen talsyntes i data.js', !/speechSynthesis/.test(read('data.js')));
ok('ingen talsyntes i index.html', !/speechSynthesis/.test(read('index.html')));
ok('rösten anropas via __rost', /window\.__rost/.test(app));
ok('testkrok finns', /window\.__INST_test/.test(app));
ok('kotten.js med', /skolappar\.org\/kotten\.js/.test(read('index.html')));
ok('prefers-reduced-motion', /prefers-reduced-motion/.test(read('styles.css')));
ok('ingen scroll (100dvh)', /100dvh/.test(read('styles.css')));

/* varje ljud måste ha en syntes */
const ljudBlock = app.slice(app.indexOf('const LJUD = {'));
Object.keys(Object.fromEntries(D.rundor.map((r) => [r.ljud, 1]))).forEach((l) => {
  ok('ljudet ' + l + ' är implementerat', new RegExp('\\n    ' + l + ': function').test(ljudBlock));
});

/* varje ritning måste finnas */
const rits = [...new Set(D.rundor.flatMap((r) => r.kort.map((k) => k.rit)))];
const bildBlock = app.slice(app.indexOf('const BILD = {'), app.indexOf('function ritaBild'));
rits.forEach((k) => {
  ok('bilden ' + k + ' är ritad', new RegExp('\\n    ' + k + ': function').test(bildBlock));
});

/* ---------- röst ---------- */
const mapSandbox = { window: {} };
vm.runInNewContext(read('ljud/lines.js'), mapSandbox);
const MAP = mapSandbox.window.__ROST || {};
const talade = [];
D.nivaer.forEach((n) => talade.push(n.tala));
D.rundor.forEach((r) => talade.push(r.talaFraga, r.rattText, r.hint));
talade.push(D.FEL1, D.SLUT);
const unika = [...new Set(talade)];
const saknas = unika.filter((t) => !MAP[t]);
ok('alla ' + unika.length + ' repliker har mp3', saknas.length === 0, saknas.slice(0, 3).join(' | '));
const filer = fs.readdirSync(path.join(PUB, 'ljud')).filter((f) => f.endsWith('.mp3'));
ok('mp3-filer matchar lines.js', filer.length === Object.keys(MAP).length, filer.length + ' filer, ' + Object.keys(MAP).length + ' nycklar');
Object.entries(MAP).forEach(([text, id]) => {
  const p = path.join(PUB, 'ljud', id + '.mp3');
  ok('filen ' + id + ' finns', fs.existsSync(p), text.slice(0, 40));
  if (fs.existsSync(p)) ok('filen ' + id + ' har innehåll', fs.statSync(p).size > 4000, fs.statSync(p).size + ' B');
});
ok('attribution finns', fs.existsSync(path.join(PUB, 'ljud/ATTRIBUTION.txt')) && read('ljud/ATTRIBUTION.txt').length > 50);
ok('attribution nämner rösten', /OmniVoice/.test(read('ljud/ATTRIBUTION.txt')));
ok('rosten.js finns', /Audio/.test(read('ljud/rosten.js')));

/* ---------- ikoner och manifest ---------- */
['favicon.svg', 'favicon-48.png', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'site.webmanifest'].forEach((f) => {
  ok('filen ' + f + ' finns', fs.existsSync(path.join(PUB, f)));
});
const mani = JSON.parse(read('site.webmanifest'));
ok('manifest har ikoner', mani.icons.length >= 2);
ok('manifest är på svenska', /Instrumenten/.test(mani.name));
ok('manifest theme', mani.theme_color === '#FBF7EF');

/* ---------- katalogregler ---------- */
const html = read('index.html');
ok('lang=sv', /<html lang="sv">/.test(html));
ok('viewport-fit=cover', /viewport-fit=cover/.test(html));
ok('titel', /<title>Instrumenten/.test(html));
ok('kotten i hörnet deklarerad', /skolappar:kotten/.test(html));
/* canonical, og:url och delningsbild (appens egen adress och katalogens bild) och länken till katalogsidan är metadata och länkar, inget som laddas */
const DELNING = /(href|content)="https:\/\/(instrumenten|www)\.skolappar\.org\/[^"]*"/g;
const externa = [...html.replace(DELNING, '').matchAll(/https?:\/\/[^"']+/g)].map((m) => m[0]);
ok('bara kotten.js är extern', externa.every((u) => u.startsWith('https://www.skolappar.org/kotten.js')), externa.join(' '));
ok('hör igen-knappen finns', /id="horIgen"/.test(html) && /hor-igen/.test(read('styles.css')));
ok('ljudknapp finns', /id="ljudknapp"/.test(html));

console.log(kontroller + ' kontroller, ' + fel + ' fel');
process.exit(fel ? 1 : 0);
