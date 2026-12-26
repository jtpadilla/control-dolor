# Rutina T12 y cadera

Aplicación web estática con un monigote 3D animado que enseña una rutina de ejercicios para molestias en la zona dorsolumbar (vértebra T12), causadas por muchas horas sentado programando. Incluye también ejercicios de cadera. Espalda y cadera forman un único plan por fases.

Specs en dos niveles:

- `docs/specs/domain/`: qué es verdad en el dominio (ejercicios, clasificación, plan de recuperación, convenciones del monigote).
- `docs/specs/features/`: qué hace la app, con estado (`implementada`, `propuesta`).

Lee la spec de dominio antes de tocar una feature. Si cambias el comportamiento, actualiza primero la spec y después el código.

## Estructura

```
src/index.html        UI, escena Three.js, cámara orbital, línea de tiempo y pestaña Plan
src/planes.html       Explicación del plan con esquemas (se dibuja con plan.js y rig.js)
src/rig.js            Monigote (FK), posturas base y catálogo de ejercicios (EX)
src/plan.js           Plan por fases: qué toca cada día, avisos y micropausas (sin DOM)
tools/check-poses.js  Alturas y posiciones de las articulaciones en cada fase (Node)
tools/check-collisions.js  Partes del cuerpo que se cruzan en cada fase (Node)
tools/screenshots.js  Capturas en móvil con Chrome headless (puppeteer-core)
docs/specs/...        Specs
```

## Ejecutar

Es estático y no tiene build. Sirve `src/` con cualquier servidor (`npx serve src`, `python3 -m http.server -d src`) y abre `index.html`. Three.js r128 se carga desde cdnjs.

## Verificar

```
npm i three@0.128.0 puppeteer-core
node tools/check-poses.js          # apoyos: manos/rodillas/pies a ~0.04 m del suelo
node tools/check-collisions.js     # cruces de más de 3 cm entre partes del cuerpo (no debe listar nada)
node tools/screenshots.js psoas    # una captura por fase en tools/out/
```

Al cambiar una postura, comprueba con `check-poses.js` que los puntos de apoyo quedan en el suelo (alrededor de 0.04–0.05 m, que es el radio del punto) y que nada atraviesa el suelo (valores negativos). El cuerpo tiene volumen: comprueba también con `check-collisions.js` que no se cruzan brazos, piernas y tronco. Luego revísala con capturas.

## Reglas

- Diseño sobrio: blanco y negro, suelo gris hormigón y Hanken Grotesk. El amarillo `#ffe600` se reserva para el marcador T12. Nada de píldoras, badges ni tarjetas decoradas.
- Toda la interfaz en español.
- No es consejo médico. Mantén la nota de señales de alarma en la UI.
- Cadera: no añadas ejercicios con flexión profunda de cadera, ni con flexión combinada con aducción y rotación interna. Excepción ya decidida: `rodilla-pecho` y `paloma` en el grupo de emergencia, con aviso (`warn`).
- Mobile first: el visor ocupa unos 58vh en el móvil. A partir de 900 px pasa a dos columnas con el visor fijo.
- Código plano, sin bundler, legible para editar.
- Versión de los scripts: `index.html` y `planes.html` cargan `rig.js?v=N` y `plan.js?v=N`. Al cambiar cualquiera de los dos scripts, sube `N` en las dos páginas, para que el navegador no mezcle un `index.html` nuevo con un script viejo en caché.
