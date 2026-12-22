# Dominio: ejercicios para la zona T12 y la cadera

## Contexto

- **Usuario:** programador con molestias en la zona de la vértebra T12 (unión dorsolumbar).
- **Origen:** gradual, por muchas horas de ordenador. Sin golpe ni caída.
- **Objetivo:** recuperar movilidad, descargar la zona y corregir la postura de ordenador (hombros adelantados, espalda alta encorvada, psoas acortado).

## Segundo contexto: cadera

- **Objetivo:** descargar la articulación, fortalecer los glúteos que estabilizan la pelvis y cuidar la forma de caminar.
- **Criterios que se respetan:** con la cadera, evitar la flexión profunda (más de 90–100°), la rodilla al pecho forzada y la flexión combinada con aducción y rotación interna. La extensión normal no se evita.
- **Conflicto con la rutina T12:** `rodillas-pecho` y `nino-lateral` llevan la cadera a flexión profunda. Llevan un aviso (`warn`) en la ficha para saltárselos si hay molestias de cadera.
- **Ejercicios ya cubiertos, no duplicados:** el estiramiento del cuadrado lumbar de pie es `lateral-pie`, y la plancha lateral con rodillas es `plancha-lateral`.
- **Fuera de alcance:** ejercicios de gimnasio con máquinas y cargas.

## Clasificación

| Categoría | Qué trabaja | Cómo se reconoce | Frecuencia |
|---|---|---|---|
| Movilidad | Recorrido de las articulaciones (vértebras dorsales) | Movimiento fluido y repetido, sin mantener | Diaria, también con molestia |
| Estiramiento | Longitud de músculos acortados (psoas, cuadrado lumbar, dorsal) | Posición mantenida ~30 s con tirantez suave | Diaria |
| Descarga de cadera | Tracción suave de la articulación con banda, en flexión limitada | Posición quieta 45–60 s; la goma hace el trabajo y los músculos descansan | Diaria en la fase 1 de cadera |
| Estabilidad | Core profundo que mantiene la columna quieta mientras se mueven brazos y piernas | El esfuerzo es *no moverse* | 3 días/semana |
| Fuerza | Músculos posturales de espalda alta y entre escápulas; glúteo medio y mayor (cadera) | Repeticiones con esfuerzo que cansan | 3 días/semana |
| Pausas en el trabajo | Romper la postura sentada | Gesto breve cada 30–45 min | Varias veces al día |
| Marcha | Forma de caminar: paso cómodo, pies en su raíl y pelvis nivelada | Práctica consciente al caminar, no un ejercicio de series | 2 prácticas de 3–5 min |

El deslizamiento del ciático se clasifica como movilidad (movimiento fluido y repetido, sin mantener) y es opcional: solo con síntomas ciáticos. El puente con miniband va en estabilidad, junto al puente sin goma.

**Cómo se complementan:** la movilidad y el estiramiento devuelven el movimiento perdido. La estabilidad y la fuerza lo mantienen y evitan que la postura vuelva a hundirse.

## Reglas de dosificación

- **Durante el ejercicio:** el dolor no debe pasar de 3/10. La tirantez es aceptable.
- **Al día siguiente:** igual o mejor. Si estás peor, vuelve a la fase anterior unos días.
- **Constancia:** mejor 10–15 min diarios que una sesión larga de vez en cuando.
- **Rodillo o toalla:** a la altura de las escápulas, **nunca directamente bajo T12**.

## Señales de alarma (consultar antes de seguir)

- Molestia tras una caída o un golpe (posible fractura por compresión en T12).
- Hormigueo, adormecimiento o pérdida de fuerza en las piernas.
- Cambios al orinar o al ir de vientre.
- Fiebre, pérdida de peso sin explicación o dolor nocturno que no deja dormir.
- Sin mejoría en 2–4 semanas.
- Cadera: dolor o pinzamiento en la ingle que no cede al reducir el recorrido, o dolor que baja por la pierna. Parar el ejercicio.

## Ergonomía y hábitos

- **Pantalla:** el borde superior a la altura de los ojos. Con portátil: soporte, teclado y ratón externos.
- **Silla:** la zona lumbar apoyada, los pies en el suelo y las caderas algo más altas que las rodillas.
- **Brazos:** codos a ~90°, pegados al cuerpo, sin encoger los hombros.
- **Alternancia:** si se puede, mesa elevable para trabajar a ratos de pie.
- **Fuera del trabajo:** caminar a diario y nadar.

## Catálogo

Fuente de verdad del código: `EX` en `src/rig.js`. Este listado se genera a partir de él.

### Movilidad

#### Gato-vaca (`gato-vaca`)

- **Dosis:** 10 repeticiones lentas
- **Fases animadas:** Neutra → Gato: espalda redonda → Neutra → Vaca: pecho abierto
- **Pasos:**
  1. A cuatro patas, manos bajo los hombros y rodillas bajo las caderas.
  2. Al soltar el aire, redondea la espalda hacia el techo y mete la barbilla.
  3. Al coger aire, deja caer el abdomen y mira ligeramente al frente.

#### Libro abierto (`libro-abierto`)

- **Dosis:** 8 por lado
- **Fases animadas:** Brazos juntos → Abriendo → Pecho abierto → Volviendo
- **Pasos:**
  1. Túmbate de lado con caderas y rodillas a 90° y los brazos estirados al frente.
  2. Abre el brazo de arriba hacia el otro lado, girando el pecho y siguiendo la mano con la mirada.
  3. Las rodillas no se separan. Vuelve despacio.

#### Rotación torácica a cuatro patas (`rotacion-toracica`)

- **Dosis:** 8 por lado
- **Fases animadas:** Codo abajo → Codo al techo
- **Pasos:**
  1. A cuatro patas, lleva una mano a la nuca.
  2. Baja el codo hacia la mano de apoyo.
  3. Gira el pecho y apunta el codo al techo. El movimiento sale de la zona media de la espalda, no de la cadera.

#### Inclinación pélvica (`inclinacion-pelvica`)

- **Dosis:** 10 repeticiones
- **Fases animadas:** Curva natural → Lumbar aplanada
- **Pasos:**
  1. Boca arriba con las rodillas dobladas y los pies apoyados.
  2. Aplana la zona lumbar contra el suelo basculando la pelvis.
  3. Suelta y vuelve a la curva natural. Movimiento pequeño y sin empujar con las piernas.

#### Extensión torácica sobre toalla (`extension-toalla`)

- **Dosis:** 1–2 minutos
- **Fases animadas:** Apoyado → Extensión sobre el rodillo
- **Pasos:**
  1. Coloca una toalla enrollada o un rodillo a la altura de las escápulas, nunca directamente bajo T12.
  2. Manos en la nuca y codos abiertos.
  3. Deja caer la parte alta de la espalda sobre el rodillo y vuelve. Respira tranquilo.
- **Accesorio:** roller

#### Deslizamiento del ciático (slider) (`deslizamiento-ciatico`)

- **Dosis:** 2 series de 12–15, solo si hay síntomas ciáticos
- **Fases animadas:** Rodilla doblada, barbilla al pecho → Rodilla estirada, cabeza apoyada
- **Pasos:**
  1. Opcional: hazlo solo si notas hormigueo o tirantez por detrás del muslo. Boca arriba, sujeta con las manos el muslo por detrás, con la cadera a unos 60–70° de flexión, sin acercar la rodilla al pecho.
  2. Estira suavemente la rodilla hacia arriba mientras apoyas la cabeza en la esterilla, con el tobillo relajado.
  3. Dobla la rodilla mientras acercas la barbilla al pecho. Cuando un extremo del nervio se tensa, el otro se afloja.
  4. Movimiento continuo y rítmico, sin mantener la posición final y sin dolor ni tirón. Si notas calambre detrás de la rodilla, reduce el recorrido a la mitad.


### Estiramientos

#### Postura del niño lateral (`nino-lateral`)

- **Dosis:** 30 s por lado
- **Fases animadas:** Centro → Manos a la izquierda → Centro → Manos a la derecha
- **Pasos:**
  1. De rodillas, siéntate sobre los talones y estira los brazos al frente en el suelo.
  2. Lleva las manos hacia un lado hasta notar el estiramiento en el costado contrario.
  3. Mantén respirando y cambia de lado.
- **Aviso:** Cadera: esta postura lleva la cadera a flexión profunda. Si tienes molestias de cadera o notas pinzamiento en la ingle, sáltatela.

#### Inclinación lateral de pie (`lateral-pie`)

- **Dosis:** 30 s por lado
- **Fases animadas:** De pie → Hacia la derecha → De pie → Hacia la izquierda
- **Pasos:**
  1. De pie, pies a la anchura de las caderas.
  2. Sube un brazo por encima de la cabeza.
  3. Inclínate hacia el lado contrario sin girar el tronco ni adelantar la cadera.

#### Estiramiento de psoas (`psoas`)

- **Dosis:** 30 s por lado
- **Fases animadas:** Posición → Peso adelante
- **Pasos:**
  1. Rodilla derecha en el suelo y pie izquierdo delante.
  2. Mete un poco la pelvis y lleva el peso hacia delante hasta notar el estiramiento en la ingle derecha.
  3. Sube el brazo derecho para intensificar. Cambia de pierna.

#### Rodillas al pecho (`rodillas-pecho`)

- **Dosis:** 30 s
- **Fases animadas:** Inicio → Rodillas al pecho
- **Pasos:**
  1. Boca arriba con las rodillas dobladas.
  2. Abraza las rodillas y acércalas al pecho.
  3. Mantén con la espalda relajada en el suelo.
- **Aviso:** Cadera: acercar la rodilla al pecho es flexión profunda de cadera. Si tienes molestias de cadera o notas pinzamiento en la ingle, sáltatelo.


### Descarga de cadera

#### Tracción lateral de cadera con banda (`traccion-lateral`)

- **Dosis:** 3 series de 45–60 s por pierna
- **Fases animadas:** Tracción mantenida: suelta el aire → Tracción mantenida: coge aire
- **Pasos:**
  1. Ancla una banda de tracción fuerte a un punto fijo bajo, a la altura de la cadera.
  2. Ponte a cuatro patas, de costado respecto al anclaje, con las rodillas algo por detrás de las caderas.
  3. Pasa la banda por la ingle de la pierna más cercana al anclaje, lo más arriba posible en el muslo, nunca a mitad del fémur.
  4. Aléjate hasta notar una tracción lateral firme y constante. Mantén la cadera entre 60° y 80° de flexión, sin sentarte hacia los talones ni cruzar la pierna hacia dentro.
  5. Quédate quieto y respira despacio. Si notas pinzamiento en la ingle, adelanta un poco el cuerpo; si no cede, para.
- **Accesorio:** tether (banda de tracción a un poste)

#### Tracción axial boca arriba (`traccion-axial`)

- **Dosis:** 3 series de 60 s por pierna
- **Fases animadas:** Pierna suelta → Tracción en el eje de la pierna
- **Pasos:**
  1. Ancla una banda larga a un punto firme frente a los pies y túmbate boca arriba.
  2. Engancha la banda al tobillo, con tobillera acolchada si la tienes. Empieza por la cadera con más molestias.
  3. Sube la pierna hasta una flexión de cadera cómoda, entre 30° y 60°, con la rodilla suelta y el muslo algo separado hacia fuera.
  4. Deja que la banda tire de la pierna en su propia dirección. La pierna no trabaja: la goma hace el trabajo.
  5. La pelvis sigue apoyada en el suelo. No cruces la pierna ni gires el pie hacia dentro. Si notas dolor en la ingle, baja un poco la pierna; si no cede, para.
- **Accesorio:** tether (banda de tracción a un poste)


### Estabilidad

#### Bird-dog (`bird-dog`)

- **Dosis:** 3 series de 8 por lado
- **Fases animadas:** Neutra → Brazo izq. + pierna dcha. → Neutra → Brazo dcho. + pierna izq.
- **Pasos:**
  1. A cuatro patas con la espalda neutra.
  2. Estira a la vez un brazo y la pierna contraria hasta la horizontal.
  3. Sin que la cadera gire ni la espalda se hunda. Vuelve y alterna.

#### Dead bug (`dead-bug`)

- **Dosis:** 3 series de 8 por lado
- **Fases animadas:** Mesa → Brazo izq. + pierna dcha. → Mesa → Brazo dcho. + pierna izq.
- **Pasos:**
  1. Boca arriba, brazos hacia el techo y caderas y rodillas a 90°.
  2. Baja a la vez un brazo por detrás de la cabeza y estira la pierna contraria.
  3. La zona lumbar sigue pegada al suelo. Vuelve y alterna.

#### Puente de glúteo (`puente`)

- **Dosis:** 3 series de 10
- **Fases animadas:** Abajo → Arriba
- **Pasos:**
  1. Boca arriba con rodillas dobladas y pies a la anchura de las caderas.
  2. Aprieta glúteos y sube la pelvis hasta alinear hombros, caderas y rodillas.
  3. Sin arquear la zona lumbar. Baja vértebra a vértebra.

#### Puente de glúteo con miniband (`puente-miniband`)

- **Dosis:** 3 series de 10–12, con 3 s arriba
- **Fases animadas:** Abajo → Rodillas contra la goma → Arriba: 3 segundos → Baja sin juntar las rodillas
- **Pasos:**
  1. Coloca una miniband de resistencia media 3–5 cm por encima de las rodillas.
  2. Boca arriba, rodillas dobladas y pies a la anchura de las caderas.
  3. Separa las rodillas contra la goma y sube la pelvis hasta alinear rodillas, caderas y hombros.
  4. Aprieta los glúteos 3 segundos arriba sin perder la tensión de la goma.
  5. Baja despacio sin que las rodillas se junten. Si notas compresión lumbar, sube menos.
- **Accesorio:** loop (miniband entre las rodillas)

#### Plancha lateral con rodillas (`plancha-lateral`)

- **Dosis:** 3 series de 20 s por lado
- **Fases animadas:** Cadera abajo → Cadera arriba
- **Pasos:**
  1. De lado, apoyado en el antebrazo con el codo bajo el hombro y las rodillas dobladas.
  2. Sube la cadera hasta que rodillas, cadera y hombros queden en línea.
  3. Mantén sin dejar caer la cadera. Cambia de lado.


### Fuerza

#### Remo con banda elástica (`remo-banda`)

- **Dosis:** 3 series de 12
- **Fases animadas:** Brazos estirados → Codos atrás
- **Pasos:**
  1. De pie, con la banda anclada delante a la altura del pecho.
  2. Tira llevando los codos atrás y juntando las escápulas.
  3. Pecho alto y hombros lejos de las orejas. Vuelve controlando.
- **Accesorio:** band

#### Y-T-W boca abajo (`ytw`)

- **Dosis:** 2 series de 8 de cada letra
- **Fases animadas:** Y → Y arriba → T → T arriba → W → W arriba
- **Pasos:**
  1. Boca abajo, frente apoyada y sin peso en las manos.
  2. Despega los brazos del suelo formando una Y, luego una T y luego una W.
  3. Junta las escápulas en cada subida. El cuello no se arquea.

#### Superman suave (`superman`)

- **Dosis:** 2 series de 8
- **Fases animadas:** Apoyado → Despegado
- **Pasos:**
  1. Boca abajo con los brazos estirados por delante.
  2. Despega un poco brazos, pecho y piernas a la vez.
  3. Poca altura: busca alargar el cuerpo, no arquearlo. Baja despacio.

#### Retracción escapular sentado (`retraccion`)

- **Dosis:** 15 repeticiones, varias veces al día
- **Fases animadas:** Relajado → Escápulas juntas
- **Pasos:**
  1. Sentado con la espalda alta y los codos doblados a 90°.
  2. Lleva los codos atrás juntando las escápulas, sin subir los hombros.
  3. Mantén 2 segundos y suelta.
- **Accesorio:** stool

#### Abducción de cadera tumbado de lado (`abduccion-lateral`)

- **Dosis:** 3 series de 12–15 por lado
- **Fases animadas:** Pierna abajo → Pierna arriba: 1 segundo
- **Pasos:**
  1. Túmbate de costado con la pierna que trabaja arriba, el cuerpo alineado y la cabeza sobre el brazo. La pierna de abajo, doblada para dar estabilidad.
  2. Estira la pierna de arriba en línea con el tronco o un poco por detrás, con la punta del pie al frente.
  3. Súbela unos 25–30 cm sin mover la pelvis ni girar el pie. Pausa de 1 segundo.
  4. Baja despacio. La pierna no se adelanta y la pelvis no rueda hacia atrás. Si notas dolor en la ingle o en el lateral de la cadera, sube menos.

#### Almeja con miniband (`almeja`)

- **Dosis:** 3 series de 12 lentas por lado
- **Fases animadas:** Rodillas juntas → Rodilla al techo
- **Pasos:**
  1. Miniband por encima de las rodillas. De costado, con las caderas a unos 45° de flexión y las rodillas a 90°.
  2. Pies juntos y caderas apiladas, una justo encima de la otra.
  3. Abre la rodilla de arriba hacia el techo sin separar los pies ni dejar que la pelvis ruede hacia atrás. Mantén 1–2 segundos.
  4. Baja despacio. Mejor un recorrido corto y limpio. Si notas pinzamiento en la ingle, abre menos o flexiona menos las caderas.
- **Accesorio:** loop (miniband entre las rodillas)

#### Pasos laterales con miniband (`monster-walk`)

- **Dosis:** 3 series de 10–12 pasos por dirección
- **Fases animadas:** Postura atlética → Paso lateral → Junta sin cerrar del todo → Paso lateral
- **Pasos:**
  1. Miniband sobre las rodillas, o en los tobillos para más dificultad.
  2. Postura atlética: caderas y rodillas en ligera semiflexión, sin llegar a sentadilla, y el pecho erguido.
  3. Da un paso lateral firme sin que la rodilla se meta hacia dentro.
  4. Acerca la otra pierna controlando, sin cerrar más que la anchura de las caderas. La pelvis no sube ni baja.
  5. Haz los pasos hacia un lado y vuelve en dirección contraria. Si notas dolor en la ingle, flexiona menos o usa una goma más blanda.
- **Accesorio:** loop (miniband entre las rodillas)

#### Peso muerto rumano a una pierna, asistido (`rdl-unipodal`)

- **Dosis:** 3 series de 8–10 por pierna
- **Fases animadas:** De pie sobre una pierna → Bisagra de cadera
- **Pasos:**
  1. De pie sobre una pierna, con la rodilla un poco doblada. Apoya una mano en la pared o en una silla para no depender del equilibrio.
  2. Lleva la pierna libre atrás, en línea con el tronco, mientras te inclinas desde la cadera con la espalda neutra.
  3. Baja solo hasta unos 70–80° de flexión de cadera, o menos si molesta la ingle. La pelvis sigue horizontal.
  4. Vuelve apretando el glúteo de la pierna de apoyo. La rodilla de apoyo no se mete hacia dentro.


### Pausas en el trabajo

#### Extensión de pie con manos en la nuca (`extension-pie`)

- **Dosis:** 5 repeticiones cada 30–45 min
- **Fases animadas:** De pie → Extensión
- **Pasos:**
  1. Levántate de la silla con los pies a la anchura de las caderas.
  2. Manos en la nuca y codos abiertos.
  3. Lleva el pecho hacia arriba y un poco atrás, sin forzar la zona lumbar.


### Marcha

#### Caminar con paso cómodo y pelvis nivelada (`marcha`)

- **Dosis:** 2 prácticas de 3–5 minutos
- **Fases animadas:** Apoyo del pie izquierdo → Pelvis nivelada → Apoyo del pie derecho → Pelvis nivelada
- **Pasos:**
  1. Camina con tu paso natural. La pierna de atrás se extiende con normalidad, sin alargar la zancada ni arquear la zona lumbar.
  2. Cada pie por su raíl: pies separados a la anchura de las caderas, sin cruzarlos ni caminar «en cuerda floja».
  3. La pelvis a la misma altura en cada apoyo, sin dejar caer el lado contrario ni inclinar el tronco.
  4. Pisa con suavidad. Si aparece dolor en la ingle, acorta un poco el paso y haz pausas breves.
