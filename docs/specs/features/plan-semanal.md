# Feature: plan de recuperación y calendario semanal

**Estado:** propuesta, no implementada. Se ofreció en el chat y está pendiente de confirmar.

## Objetivo

Convertir `domain/plan-recuperacion.md` en una vista de la app que diga qué toca hoy.

## Requisitos

1. **Fase actual:** el usuario elige su fase (1, 2, 3 o mantenimiento). El cambio es manual, porque se avanza por síntomas y no por fecha.
2. **Hoy:** lista de ejercicios del día según la fase y el día de la semana. Los días de estabilidad y fuerza se configuran (por defecto lunes, miércoles y viernes). Cada ejercicio enlaza a `#id` del visor.
3. **Semana:** rejilla L–D con lo que toca cada día.
4. **Registro:** puntuación semanal de molestia de 0 a 10 y un gráfico simple de evolución.
5. **Avisos según las reglas de dominio:**
   - Molestia al día siguiente peor → sugerir volver a la fase anterior.
   - Sin mejoría en 3–4 semanas → recomendar fisio.
6. **Micropausas:** recordatorio visual del intervalo de 30–45 min (sin notificaciones del sistema).

## Decisiones abiertas

- **Persistencia:** `localStorage`, un solo dispositivo y puede perderse, o almacenamiento del artifact (`describe_capabilities`) para que dure y se sincronice.
- **Navegación:** pestañas "Ejercicios / Plan" o una sección debajo del visor.
