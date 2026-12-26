# Feature: explicación de los planes

**Estado:** implementada (`src/planes.html`).

## Objetivo

Una página para repasar cuando haga falta cómo funcionan los dos planes de `domain/plan-recuperacion.md`: qué se hace en cada fase, cómo se reparte en la semana y cuándo se cambia de fase. Con esquemas, no solo texto.

## Comportamiento

Página aparte, sin visor 3D, para que los esquemas ocupen toda la pantalla. Se abre desde el enlace «Cómo funcionan los planes» de la pestaña Plan y tiene un enlace de vuelta a la rutina.

1. **La regla:** el tipo de ejercicio decide cada cuánto se hace; la fase decide qué tipos están activos. Esquema de una semana L–D con una fila por tipo.
2. **Plan de espalda:** la secuencia de objetivos (recuperar movimiento, estabilizar, fortalecer, mantener) y una matriz de ejercicios por fase. Cada casilla dice si el ejercicio es diario (cuadro lleno), de los días de estabilidad y fuerza (cuadro rayado) o no se hace (vacío). Debajo, el criterio para pasar de cada fase.
3. **Plan de cadera:** lo mismo con sus tres fases.
4. **La semana:** dos semanas seguidas (esta y la siguiente) con los ajustes guardados en la pestaña Plan: lo diario y, en los días de fuerza, si toca espalda (E) o cadera (C). Si con esos ajustes no hay alternancia, se añade un ejemplo con espalda en fase 3 y cadera en fase 2.
5. **Avanzar, seguir o retroceder:** escala de molestia de 0 a 10 con el límite en 3 y las cuatro reglas (seguir, avanzar, retroceder, fisio).
6. **Siempre:** caminar, pausas y la rutina de emergencia, que queda fuera de los planes.

Los nombres de los ejercicios enlazan a su ficha en la rutina (`index.html#id`).

## Decisiones tomadas

- **Sin datos duplicados:** las matrices y las semanas se dibujan a partir de `plan.js` y `rig.js`. Si cambia el plan, la página cambia sola. Solo los textos explicativos están escritos en la página.
- **Esquemas en HTML y CSS**, en blanco y negro: cuadro lleno, cuadro rayado y vacío. Sin colores ni librerías.
- **Solo lectura:** lee los ajustes de `localStorage` (clave `rutina-plan`) y no los modifica.
- Mantiene la nota de señales de alarma.
