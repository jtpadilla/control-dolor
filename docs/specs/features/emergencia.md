# Feature: sección de emergencia

**Estado:** implementada (pestaña «Emergencia» en `src/index.html`, ejercicios en `src/rig.js`).

## Objetivo

Tener a mano, sin buscar en el catálogo, el grupo de contingencia de `domain/ejercicios.md`: estiramientos de glúteo para cuando se bloquea el lado derecho.

## Comportamiento

1. **Pestaña «Emergencia»:** tercera pestaña, junto a «Ejercicios» y «Plan». Se recuerda en `sessionStorage` como las otras.
2. **Texto de entrada:** para qué es, cómo hacerlo (empezar por el lado derecho, entrar despacio, soltar el aire largo, sin rebotes) y cuándo dejarlo y pedir atención médica.
3. **Lista:** los ejercicios de la categoría «Emergencia», en el orden del catálogo. Cada uno lo selecciona en el visor.
4. **Secuencia:** al elegir desde aquí, «Siguiente» recorre solo estos ejercicios («1 de 6 · Emergencia») y «Volver a emergencia» devuelve a la lista (ver «Secuencia» en `visor-3d.md`).
5. **Catálogo:** los mismos ejercicios aparecen también en «Ejercicios», como última categoría.

## Decisiones tomadas

- **Fuera del plan:** no entra en «Hoy» ni en la semana. Es a demanda.
- **Sin registro:** no se anota cuándo se usa.

## Pendiente o ideas

- Anotar las noches de bloqueo para verlas junto a la molestia semanal.
- Elegir el lado bloqueado (hoy es fijo: el derecho).
