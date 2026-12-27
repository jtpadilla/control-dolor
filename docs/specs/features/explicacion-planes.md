# Feature: explicación del plan

**Estado:** implementada (`src/planes.html`).

## Objetivo

Una página para repasar cuando haga falta cómo funciona el plan de `domain/plan-recuperacion.md`: qué se hace en cada fase, cómo se reparte en la semana y cuándo se cambia de fase. Con esquemas, no solo texto.

## Comportamiento

Página aparte, sin visor 3D, para que los esquemas ocupen toda la pantalla. Se abre desde el enlace «Cómo funciona el plan» de la pestaña Plan y tiene un enlace de vuelta a la rutina.

1. **La regla de la semana:** el tipo de ejercicio decide cada cuánto se hace; la fase decide qué tipos están activos. Esquema de una semana L–D con una fila por tipo.
2. **Las fases:** la secuencia de las cuatro fases y una matriz de ejercicios por fase. Cada casilla dice si el ejercicio es diario (cuadro lleno), de los días de bloque (cuadro rayado) o no se hace (vacío). Debajo de cada ejercicio va su zona. Después, el criterio para pasar de cada fase.
3. **Los días de bloque:** explica que no hay días fijos y que se eligen en la pestaña Plan. Un ejemplo de dos semanas seguidas con tres bloques (lunes, miércoles y viernes) que alternan espalda (E) y cadera (C). Después, la semana actual con los bloques elegidos en la pestaña Plan; los días que no han llegado salen vacíos.
4. **Avanzar, seguir o retroceder:** escala de molestia de 0 a 10 con el límite en 3 y las cuatro reglas (seguir, avanzar, retroceder, fisio).
5. **Siempre:** caminar, pausas y la rutina de emergencia, que queda fuera del plan.

Los nombres de los ejercicios enlazan a su ficha en la rutina (`index.html#id`).

## Decisiones tomadas

- **Sin datos duplicados:** la matriz y las semanas se dibujan a partir de `plan.js` y `rig.js`. Si cambia el plan, la página cambia sola. Solo los textos explicativos están escritos en la página.
- **Esquemas en HTML y CSS**, en blanco y negro: cuadro lleno, cuadro rayado y vacío. Sin colores ni librerías.
- **Solo lectura:** lee la fase y los bloques elegidos de `localStorage` (clave `rutina-plan`) y no los modifica.
- Mantiene la nota de señales de alarma.
