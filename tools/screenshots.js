// Capturas del visor en móvil (390×560) para revisar las posturas.
// Uso: CHROME=/ruta/a/chrome node tools/screenshots.js gato-vaca puente-miniband ...
// Sin argumentos captura todos los ejercicios. Salida en tools/out/.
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
  for (const id of ids) {
    await p.goto(page + '#' + id);
    await new Promise(r => setTimeout(r, 2900));
    await p.screenshot({ path: path.join(out, `${id}-a.png`), clip: { x: 0, y: 0, width: 390, height: 560 } });
    await new Promise(r => setTimeout(r, 2400));
    await p.screenshot({ path: path.join(out, `${id}-b.png`), clip: { x: 0, y: 0, width: 390, height: 560 } });
  }
  await b.close();
})();
