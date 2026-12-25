// Capturas del visor en móvil (390×560), una por fase de cada ejercicio, para revisar las posturas.
// Uso: CHROME=/ruta/a/chrome node tools/screenshots.js gato-vaca puente-miniband ...
// Sin argumentos captura todos los ejercicios. Salida en tools/out/<id>-<fase>.png (fase desde 0).
const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');
const T = require('../src/rig.js');

(async () => {
  const out = path.join(__dirname, 'out');
  fs.mkdirSync(out, { recursive: true });
  const ids = process.argv.slice(2).length ? process.argv.slice(2) : T.EX.map(e => e.id);
  const b = await puppeteer.launch({
    executablePath: process.env.CHROME || '/usr/bin/google-chrome',
    args: ['--no-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']
  });
  const p = await b.newPage();
  await p.setViewport({ width: 390, height: 800, deviceScaleFactor: 1 });
  await p.setRequestInterception(true);
  p.on('request', r => {
    const u = r.url();
    // Three.js r128 desde node_modules en lugar del CDN
    if (u.includes('three.min.js')) return r.respond({ contentType: 'application/javascript', body: fs.readFileSync(require.resolve('three/build/three.min.js')) });
    if (u.includes('fonts.g')) return r.respond({ status: 200, contentType: 'text/css', body: '' });
    r.continue();
  });
  p.on('pageerror', e => console.log('ERR', e.message));
  const page = 'file://' + path.resolve(__dirname, '../src/index.html');
  await p.goto(page);
  await new Promise(r => setTimeout(r, 1200));
  for (const id of ids) {
    const ex = T.EX.find(e => e.id === id);
    if (!ex) { console.log('No existe', id); continue; }
    await p.evaluate(i => NAV.go(i), id);
    let t = 0;
    for (let i = 0; i < ex.keys.length; i++) {
      // Mitad del tiempo en que se mantiene la fase
      t += ex.keys[i].t;
      await p.evaluate(s => NAV.seek(s), t + ex.keys[i].h / 2);
      await new Promise(r => setTimeout(r, 120));
      await p.screenshot({ path: path.join(out, `${id}-${i}.png`), clip: { x: 0, y: 0, width: 390, height: 560 } });
      t += ex.keys[i].h;
    }
  }
  await b.close();
})();
