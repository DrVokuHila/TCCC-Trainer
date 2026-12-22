// Kurztest: öffnet die App wie ein Handy, klickt Lernkarten, 9-Liner und NDC an und meldet Skriptfehler.
// Aufruf: node tools/smoke.js   (Bilder landen in tools/shots/)
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ROOT = path.join(__dirname, '..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml', '.png': 'image/png', '.glb': 'model/gltf-binary' };

const server = http.createServer((req, res) => {
  const f = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]).replace(/\/$/, '/index.html'));
  if (!f.startsWith(ROOT) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});

(async () => {
  await new Promise(r => server.listen(0, r));
  const url = 'http://localhost:' + server.address().port + '/';
  fs.mkdirSync(path.join(__dirname, 'shots'), { recursive: true });
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await (await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })).newPage();
  const errs = [];
  p.on('pageerror', e => errs.push('Skriptfehler: ' + e.message));
  p.on('console', m => { if (m.type() === 'error') errs.push('Konsole: ' + m.text().slice(0, 300)); });
  const shot = async n => { await p.waitForTimeout(1500); await p.screenshot({ path: path.join(__dirname, 'shots', n + '.png') }); };
  const back = () => p.getByRole('button', { name: 'Zurück', exact: true }).click();
  try {
    await p.goto(url); await shot('1-start');
    await p.getByText('Lernkarten', { exact: true }).click(); await shot('2-lernkarten'); await back();
    await p.getByText('9-Liner MEDEVAC', { exact: true }).click(); await shot('3-9-liner'); await back();
    await p.getByText('Nadeldekompression (NDC)', { exact: true }).click(); await shot('4-ndc');
    // Lernpfad: alle Stationen bis zur 3D-Übung
    const tap = n => p.getByRole('button', { name: n }).first().click();
    await tap('Starten: Verstehen'); await shot('5-verstehen');
    // Film: letztes Kapitel anspringen, Monitor muss sich erholt haben
    await p.getByRole('button', { name: /Entlastung/ }).click(); await p.getByRole('button', { name: 'Noch einmal ansehen' }).waitFor({ timeout: 12000 });
    if (await p.locator('.vv').nth(1).innerText() !== '93') errs.push('Film: Endwert SpO2 stimmt nicht');
    await tap('Weiter: Erkennen'); await tap('Weiter: Ort finden'); await tap('Von der Seite'); await shot('6-ort');
    await tap('Weiter: Ablauf'); await tap('Weiter: Kurz-Quiz');
    for (let i = 0; i < 5; i++) { await p.locator('.nd button').first().click(); await tap(/Nächste Frage|Ergebnis ansehen/); }
    await shot('7-quiz'); await tap('Zurück');
    if (await p.locator('.nd li button[aria-label$="erledigt"]').count() !== 5) errs.push('Lernpfad: nicht alle 5 Stationen abgehakt');
    await tap('3D-Übung starten'); await p.getByText('Training: NDC').waitFor({ timeout: 5000 });
  } catch (e) { errs.push('Ablauf: ' + e.message.split('\n')[0]); }
  await b.close(); server.close();
  if (errs.length) { console.log('FEHLER\n' + errs.join('\n')); process.exit(1); }
  console.log('OK: Start, Lernkarten, 9-Liner und NDC öffnen ohne Fehler. Bilder in tools/shots/');
})();
