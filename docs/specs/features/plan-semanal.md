# Feature: plan de recuperación y semana

**Estado:** implementada (`src/plan.js` para las reglas, pestaña «Plan» en `src/index.html`).

## Objetivo

Convertir `domain/plan-recuperacion.md` en una vista de la app que diga qué toca hoy.

## Comportamiento

La pestaña se lee de arriba abajo en el orden en que se usa: primero lo que toca hoy, después el resto. Los cuatro bloques llevan un título grande; lo de dentro, títulos pequeños.

1. **Hoy:** el título dice el día y qué clase de día es («Hoy, lunes: bloque de espalda», «Hoy, martes: solo lo diario»; en una fase sin días de bloque, solo «Hoy, martes»). Debajo van los dos selectores y el enlace «Cómo funciona el plan» (ver `explicacion-planes.md`):
   - **Fase** (1, 2, 3 o mantenimiento; por defecto la 3, fortalecer): cada botón lleva el número y el nombre. El cambio es manual, porque se avanza por síntomas y no por fecha; debajo se muestra el criterio para avanzar.
   - **Hoy toca:** «Solo lo diario» (por defecto), «Bloque de espalda» o «Bloque de cadera». Lo elige el usuario cada día, sea el día de la semana que sea, y puede cambiarlo durante el día. Debajo se recuerda cuál fue el último bloque y cuándo, cuál es el siguiente (el contrario; si el último fue ayer, que conviene un día de descanso) y cuántos bloques lleva la semana, de 3. No se muestra en una fase sin días de bloque.

   Después los avisos (punto 5) y la lista «Todos los días» y, si toca, la del bloque con el mismo nombre que en el título («Bloque de espalda» o «Bloque de cadera»). Cada ejercicio lo selecciona en el visor (`#id`); en móvil la página sube hasta el visor. Desde ahí, «Siguiente» recorre solo los ejercicios de hoy, y «Volver al plan» devuelve a este punto de la lista (ver «Secuencia» en `visor-3d.md`). Se recuerda caminar 20–30 minutos en todas las fases y, si es día de bloque, descansar 30–60 s entre series.
2. **Semana:** una línea con lo que se hace todos los días y una tabla L–D con el bloque elegido cada día de esta semana (o «—» si fue solo lo diario). Los días que aún no han llegado quedan en blanco. El día de hoy va en negrita. Si la fase no tiene días de bloque, en vez de la tabla se dice que todos los días son iguales.
3. **Pausas en el trabajo:** botón «He hecho la pausa». Muestra los minutos desde la última; a los 30 dice «Toca pausa» y a los 45 lo remarca. Sin notificaciones del sistema; se actualiza cada 30 s mientras la pestaña Plan está visible. Enlaza a `extension-pie`, `traslado-peso` y `retraccion`.
4. **Seguimiento:** «Cómo estás hoy respecto a ayer» y la nota semanal de molestia de 0 a 10 (una por semana, la del lunes de esa semana; pulsar el mismo número la borra), con un gráfico de línea de las últimas 12 semanas. Se guardan 26 como máximo.
5. **Avisos según las reglas de dominio**, encima de la lista de hoy:
   - «Peor» en «Cómo estás hoy respecto a ayer» → sugiere volver a la fase anterior unos días. En la fase 1 sugiere reducir recorrido y repeticiones. La marca solo vale para el día en que se pulsa.
   - Con cuatro notas o más, si la última no es menor que la de tres notas antes (y no es 0) → recomienda fisio.

## Un único plan

- Hay una sola fase para la espalda y la cadera (ver `domain/plan-recuperacion.md`).
- En las listas de hoy, cada ejercicio lleva debajo su zona: espalda, cadera o espalda y cadera.
- El bloque de cada día lo elige el usuario; la app solo recuerda el último y propone alternar. El título de hoy dice cuál se ha elegido y la tabla semanal lo marca en cada día.
- En los días de cadera, la abducción de lado y la almeja se turnan, contando los bloques de cadera ya elegidos.
- Se guardan los bloques de los últimos 60 días de bloque (`blocks`, con fecha y bloque).
- **Estados guardados de cuando había dos planes** (`back` y `hip`): al cargar, la fase única es la más baja de las dos, o la de espalda si no había rutina de cadera. Los días fijos de la semana guardados (`days`) se descartan.

## Decisiones tomadas

- **Persistencia:** `localStorage` (clave `rutina-plan`). Un solo dispositivo y navegador; puede perderse al borrar los datos del sitio. Si `localStorage` no está disponible, el estado dura lo que la página. La pestaña abierta se recuerda en `sessionStorage`.
- **Navegación:** pestañas «Ejercicios / Plan / Emergencia» debajo de la ficha (la tercera, en `emergencia.md`). El visor y la ficha siguen visibles en las dos.

## Pendiente o ideas

- Sincronizar entre dispositivos (almacenamiento del artifact).
- Marcar ejercicios como hechos en el día.
- Exportar el registro de molestia.
