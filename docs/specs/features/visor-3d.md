# Feature: visor 3D de ejercicios

**Estado:** implementada (`src/index.html`, `src/rig.js`). Publicada como artifact privado en claude.ai.

## Comportamiento

- **Animación:** lista de 33 ejercicios agrupados por categoría (ver `domain/ejercicios.md`). Al elegir uno, el monigote lo hace en bucle.
- **Fase actual:** etiqueta arriba a la izquierda. Leyenda "Zona T12" arriba a la derecha, con el marcador amarillo en la base de `sp2`.
- **Ficha:** categoría y, si el ejercicio está en alguna fase del plan, su zona («Estabilidad · Espalda y cadera»; ver «Zona de cada ejercicio» en `domain/plan-recuperacion.md`). Los que quedan fuera del plan (emergencia, pausas y opcionales) solo llevan la categoría. Después nombre, dosis, pasos numerados y, si el ejercicio tiene `warn`, un aviso debajo de los pasos.
- **Controles:** anterior, reproducir/pausar, siguiente, velocidad 1× / 0,5× y recentrar la vista. Las flechas ← → del teclado cambian de ejercicio.
- **Secuencia:** anterior y siguiente recorren la secuencia activa, que es la lista desde la que se eligió el ejercicio: el catálogo entero («Todos»), la lista de hoy del plan («Hoy»), la de la pausa («Pausa») o la de emergencia («Emergencia»). Es circular. Si se llega a un ejercicio que no está en la secuencia (por el hash de la URL), vuelve a ser el catálogo. No se conserva al recargar.
- **Barra de secuencia:** entre el visor y la ficha, para no tener que bajar a la lista.
  - «Siguiente» con el nombre del ejercicio que viene.
  - «Volver a la lista» (o «Volver al plan», o «Volver a emergencia») con la posición, por ejemplo «2 de 5 · Hoy». Abre la pestaña de origen si hace falta, lleva la página hasta el ejercicio actual dentro de su lista y le da el foco.
- **Ejercicio actual:** se marca en negrita en todas las listas donde aparece, también en las del plan.
- **Cámara orbital:**
  - Arrastre horizontal: girar. Arrastre vertical: inclinación (solo con ratón; en táctil, `touch-action: pan-y` deja hacer scroll).
  - Pellizco o rueda: zoom.
  - Encuadre automático: Box3 de todas las fases y del accesorio. Ángulo inicial en `view: [azimut, elevación]` de cada ejercicio.
- **Accesorios:**
  - `band`: poste delante y banda hasta las manos, actualizada en cada fotograma.
  - `stool`: taburete bajo la pelvis.
  - `roller`: rodillo bajo `scap`.
  - `ball`: pelota en el suelo bajo la cadera derecha.
  - `tether: { pt, dir, len, key }`: banda de tracción desde un punto del cuerpo hasta un poste fijo. `dir` es un vector o `'leg'` (dirección cadera derecha → punto); `key` es la fase con la que se coloca el poste.
  - `loop: [a, b]`: miniband dibujada como una línea entre dos puntos (las rodillas).
- **Esterilla:** en los ejercicios de suelo. Los de pie la ocultan con `noMat: true`.
- **Estado:**
  - El hash de la URL (`#gato-vaca`) selecciona el ejercicio.
  - `claude.hot` conserva el ejercicio y el tiempo al recargar.
  - Con `prefers-reduced-motion` arranca en pausa, mostrando la fase principal.
- **Tema:** claro y oscuro. Se leen los colores calculados de CSS y se reaplican al cambiar `data-theme`.
- **Nota de seguridad:** al pie de la lista.

## Render

- **Three.js r128** (cdnjs).
- **Suelo:** `MeshBasicMaterial` del color de fondo, más un plano `ShadowMaterial` para las sombras. Así no se ve el horizonte.
- **Luces:** hemisférica y direccional con PCFSoftShadowMap 1024.

## Pendiente o ideas

- IK de dos huesos para apoyos fijos (pies, rodillas, manos).
- Vista "espejo" de cada ejercicio para el otro lado.
- Contador de repeticiones o temporizador de mantenimiento según la dosis.
