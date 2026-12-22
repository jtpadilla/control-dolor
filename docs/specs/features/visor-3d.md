# Feature: visor 3D de ejercicios

**Estado:** implementada (`src/index.html`, `src/rig.js`). Publicada como artifact privado en claude.ai.

## Comportamiento

- **Animación:** lista de 27 ejercicios agrupados por categoría (ver `domain/ejercicios.md`). Al elegir uno, el monigote lo hace en bucle.
- **Fase actual:** etiqueta arriba a la izquierda. Leyenda "Zona T12" arriba a la derecha, con el marcador amarillo en la base de `sp2`.
- **Ficha:** categoría, nombre, dosis, pasos numerados y, si el ejercicio tiene `warn`, un aviso debajo de los pasos.
- **Controles:** anterior, reproducir/pausar, siguiente, velocidad 1× / 0,5× y recentrar la vista. Las flechas ← → del teclado cambian de ejercicio.
- **Cámara orbital:**
  - Arrastre horizontal: girar. Arrastre vertical: inclinación (solo con ratón; en táctil, `touch-action: pan-y` deja hacer scroll).
  - Pellizco o rueda: zoom.
  - Encuadre automático: Box3 de todas las fases y del accesorio. Ángulo inicial en `view: [azimut, elevación]` de cada ejercicio.
- **Accesorios:**
  - `band`: poste delante y banda hasta las manos, actualizada en cada fotograma.
  - `stool`: taburete bajo la pelvis.
  - `roller`: rodillo bajo `scap`.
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
