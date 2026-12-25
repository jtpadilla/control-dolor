# Feature: plan de recuperación y calendario semanal

**Estado:** implementada (`src/plan.js` para las reglas, pestaña «Plan» en `src/index.html`).

## Objetivo

Convertir `domain/plan-recuperacion.md` en una vista de la app que diga qué toca hoy.

## Comportamiento

1. **Fase actual:** dos selectores independientes. Espalda: 1, 2, 3 o mantenimiento. Cadera: no, 1, 2 o 3. El cambio es manual, porque se avanza por síntomas y no por fecha. Debajo se muestra el nombre de la fase y el criterio para avanzar.
2. **Días de estabilidad y fuerza:** siete botones L–D. Por defecto lunes, miércoles y viernes.
3. **Hoy:** lista «Todos los días» y, si toca, «Hoy toca estabilidad y fuerza». Cada ejercicio lo selecciona en el visor (`#id`); en móvil la página sube hasta el visor. Desde ahí, «Siguiente» recorre solo los ejercicios de hoy, y «Volver al plan» devuelve a este punto de la lista (ver «Secuencia» en `visor-3d.md`). Se recuerda caminar 20–30 minutos en todas las fases y, si toca fuerza, descansar 30–60 s entre series.
4. **Semana:** tabla L–D con el resumen de cada día. El día de hoy va en negrita.
5. **Registro:** nota semanal de molestia de 0 a 10 (una por semana, la del lunes de esa semana; pulsar el mismo número la borra) y un gráfico de línea con las últimas 12 semanas. Se guardan 26 como máximo.
6. **Avisos según las reglas de dominio:**
   - «Peor» en «Cómo estás hoy respecto a ayer» → sugiere volver a la fase anterior unos días. En la fase 1 sugiere reducir recorrido y repeticiones. La marca solo vale para el día en que se pulsa.
   - Con cuatro notas o más, si la última no es menor que la de tres notas antes (y no es 0) → recomienda fisio.
7. **Micropausas:** botón «He hecho la pausa». Muestra los minutos desde la última; a los 30 dice «Toca pausa» y a los 45 lo remarca. Sin notificaciones del sistema; se actualiza cada 30 s mientras la pestaña Plan está visible. Enlaza a `extension-pie`, `traslado-peso` y `retraccion`.

## Combinación de espalda y cadera

- Las listas de las dos rutinas se unen sin repetir ejercicios.
- Con la cadera activa se omite `nino-lateral` (flexión profunda de cadera).
- Los ejercicios de fuerza y estabilidad de cadera se hacen los días de fuerza. Si la espalda también tiene, se alternan según `domain/plan-recuperacion.md`: el título de la lista dice si hoy toca espalda o cadera, y la tabla semanal lo marca en cada día.
- En los días de cadera, la abducción de lado y la almeja se turnan.

## Decisiones tomadas

- **Persistencia:** `localStorage` (clave `rutina-plan`). Un solo dispositivo y navegador; puede perderse al borrar los datos del sitio. Si `localStorage` no está disponible, el estado dura lo que la página. La pestaña abierta se recuerda en `sessionStorage`.
- **Navegación:** pestañas «Ejercicios / Plan / Emergencia» debajo de la ficha (la tercera, en `emergencia.md`). El visor y la ficha siguen visibles en las dos.

## Pendiente o ideas

- Sincronizar entre dispositivos (almacenamiento del artifact).
- Marcar ejercicios como hechos en el día.
- Exportar el registro de molestia.
