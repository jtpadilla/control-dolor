# Dominio: monigote articulado (src/rig.js)

## Ejes y medidas

- **Ejes:** el monigote mira a **+z**, su izquierda es **+x** y arriba es **+y**. Unidades aproximadas: metros.
- **Medidas:** columna en 2 segmentos (`sp1` 0.24 lumbar, `sp2` 0.30 dorsal), cuello 0.09, cabeza r 0.095, brazo 0.29 + 0.28, muslo 0.43, pierna 0.43, pie 0.13.
- **Jerarquía:** `root` (pelvis, orden YXZ) → `sp1` → `sp2` → `neck`, `shL/shR` → `elL/elR`; `root` → `hipL/hipR` → `knL/knR` → `anL/anR`.
- **Puntos sin malla:** `t12` (base de `sp2`, marcador amarillo) y `scap` (a 0.22 sobre `t12`, altura de escápulas: ahí va el rodillo).

## Cuerpo

El esqueleto (articulaciones, medidas y ángulos) es el de arriba; el cuerpo es solo la malla que lo viste.

- **Tronco:** tres elipsoides: pelvis (en `root`), abdomen (en `sp1`) y tórax (en `sp2`), más una franja de hombros. Se doblan por separado, así que se ve qué tramo de la columna se mueve.
- **Marcador T12:** elipsoide amarillo en la base de `sp2`, algo más ancho que la cintura, para que se vea como un cinturón desde cualquier ángulo.
- **Extremidades:** troncos de cono con los extremos redondeados, más anchos cerca del tronco.
- **Detalles que orientan:** nariz (hacia dónde mira), rótulas (giro del muslo), pies con forma (hacia dónde apuntan) y manos aplanadas.
- **Puntos de apoyo:** cada punto de `pts` lleva el radio del cuerpo en ese sitio (pelvis 0.10, pecho 0.105, cadera 0.07, rodilla 0.05, talón 0.04, punta 0.03, mano 0.045, codo 0.036, hombro 0.05, cabeza 0.095). `settle` los usa para apoyar el cuerpo en el suelo.
- **Color:** un solo tono oscuro, derivado del color del texto, y un tono intermedio para nariz y rótulas. El amarillo sigue reservado para T12.

## Parámetros de postura (grados, anatómicos)

| Clave | Formato | Significado |
|---|---|---|
| `root` | `[rx, ry, rz]` | Rotación global. 0 = de pie; 70 = cuadrupedia; −90 = boca arriba; 90 = boca abajo; `rz` 90 = de lado sobre el costado derecho |
| `sp1`, `sp2`, `neck` | `[flex, lat, giro]` | `flex` + hacia delante, `lat` + hacia la izquierda, `giro` + hacia la izquierda |
| `shL`, `shR` | `[flex, abd, habd]` | Hombro (orden YXZ). `habd` = abducción horizontal: con `flex` 90 y `habd` 90 el brazo va al lado. En boca abajo, `habd` > 90 despega el brazo del suelo |
| `elL`, `elR` | número | Flexión de codo |
| `hipL`, `hipR` | `[flex, abd, giro]` | Cadera. `flex` negativo = extensión |
| `knL`, `knR` | número | Flexión de rodilla |
| `ftL`, `ftR` | número | Flexión plantar. Pie plano ⇔ `ft = −(suma de rx desde root hasta knee)` |
| `downL`, `downR` | booleano | El brazo apunta en vertical al suelo (brazos de apoyo cuando gira el tronco) |

Los lados se espejan solos: en el lado derecho se invierten `abd` y `habd`.

## Asentamiento por fotograma (`settle`)

1. **Suelo:** el punto más bajo (menos su radio) se coloca en `y = 0`. Con `ground: [...]`, solo cuentan esos puntos (por ejemplo, en la extensión sobre toalla la cabeza puede bajar).
2. **Anclaje horizontal:** el punto `anchor` conserva la posición x/z del fotograma 0. Si son dos puntos, se usa su media (psoas: `['heelL', 'kneeR']`).

3. **Radio por punto:** cada entrada de `ground` puede ser `'nombre'` (el radio del punto, o 0.05 si no es un punto de apoyo) o `['nombre', radio]`, para mantener la altura aunque otro punto se despegue (deslizamiento del ciático: `[['pelvis', 0.09]]`).

## Animación

- **Fases:** cada ejercicio tiene `keys: [{ p, t, h, lab }]`: `t` es la transición hacia la fase y `h` el tiempo que se mantiene. El bucle es cerrado.
- **Interpolación:** lineal por ángulo, con *smoothstep*.
- **Etiqueta:** `lab` se muestra durante la transición hacia esa fase y mientras se mantiene.

## Posturas base

Las bases son `Q` (cuadrupedia), `S` (boca arriba con rodillas dobladas), `PR` (boca abajo), `ST` (de pie) y `SL` (de lado) y `NAPE` (manos en la nuca).

## Limitaciones conocidas

- El cuerpo es rígido por piezas: boca arriba y boca abajo los hombros quedan unos 6 cm sobre el suelo, porque el tórax es más grueso que el brazo.
- La cinemática es directa: no hay IK, así que los apoyos se ajustan a mano en cada postura (`tools/check-poses.js`) y los cruces se vigilan con `tools/check-collisions.js`.
- La escápula no se modela: la retracción se insinúa con los hombros hacia atrás y el pecho abierto.
- En algunas fases las manos o las rodillas flotan 2–4 cm.
- En los pasos laterales el anclaje no cambia de pie: el monigote abre y cierra en el sitio en lugar de desplazarse.
- La marcha es en el sitio, con la pelvis anclada.
- En el peso muerto a una pierna no se dibuja el apoyo de la mano en la pared; los brazos cuelgan en vertical (`downL`, `downR`).
- En el deslizamiento del ciático las manos quedan cerca del muslo, sin llegar a sujetarlo.
- En psoas, rodilla y pie se deslizan unos centímetros. Es inherente a anclar dos puntos con FK simple; requeriría IK de dos huesos.
