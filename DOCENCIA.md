# Guía para impartir y evaluar la unidad

**Alejandro Montejo de Luna** · Unidad parcial para FP · Especialización en Inteligencia Artificial y Big Data

## Encaje y objetivos observables

Referencia estatal consultada el 14 de diciembre de 2026. El [Real Decreto 279/2021, anexo I](https://www.boe.es/buscar/doc.php?id=BOE-A-2021-7686) establece el curso y recoge el módulo 5071. La ficha de análisis del BOE registra la modificación por el [Real Decreto 497/2024](https://www.boe.es/buscar/doc.php?id=BOE-A-2024-10682), que no sustituye los criterios del anexo I usados aquí. La [ficha de la Junta de Andalucía](https://www.juntadeandalucia.es/educacion/portales/en/web/formacion-profesional-andaluza/cursos-de-especializacion-detalle-titulo?backURL=%2Feducacion%2Fportales%2Fweb%2Fformacion-profesional-andaluza%2Fcursos-de-especializacion-catalogo-de-titulos&idTitulo=2517) recoge el módulo en el Máster de FP. Esta secuencia y su puntuación son propuestas propias. Se evalúan aportaciones parciales a estos resultados, sin dar por superado el módulo.

| Referente del módulo 5071, parafraseado | Al terminar, cada participante podrá… | Evidencia y rúbrica |
| --- | --- | --- |
| RA1, criterio c · Técnicas básicas de IA | Distinguir búsqueda informada y sin heurística por su prioridad | Tabla y traza, B |
| RA2, criterio a · Requisitos del problema | Formalizar el desplazamiento y la condición de fracaso | Especificación, A |
| RA2, criterio e · Modelos basados en reglas | Explicar cómo dos reglas de paso y revisión condicionan la búsqueda y diferenciar regla dura de coste | Política comentada, C |
| RA2, criterio f · Adecuación al problema | Elegir un método bajo costes variables y justificar los límites de la prueba | Defensa, D |

## Antes de entrar

Requisitos previos: índices, condicionales y suma de costes. Proyecta el HTML local y reparte la ficha. Para evitar anticipar respuestas, reserva esta guía y la solución para el cierre. Sin ordenadores, imprime el plano inicial y usa tarjetas con posición, g y h. La lista de extracciones y el recorrido textual ofrecen una alternativa al color. Las evidencias pueden presentarse por escrito u oralmente con la misma rúbrica.

| Sesión propuesta | Secuencia en minutos | Control del docente |
| --- | --- | --- |
| 1 · Modelar | 10 diagnóstico + 20 requisitos + 35 predicción por parejas + 25 contraste | Antes de comparar, recoge la suma manual y una hipótesis individual. |
| 2 · Implementar | 15 repaso + 20 traza + 35 programación + 20 contraejemplo | Si confunden h con el coste ya pagado, vuelve a la casilla inicial. |
| 3 · Decidir | 20 cierre de pasillo + 25 pruebas + 30 defensas en grupos + 15 salida individual | Cambia una regla en directo y pide justificar si se mantiene la garantía. |

Total propuesto de 270 minutos. Con más apoyo, facilita fila y columna ya calculadas. Como ampliación, cambia el orden de desempate y separa los efectos sobre pasos, coste y extracciones.

## Clave de corrección

**1.** El estado es una posición. Se generan vecinos ortogonales dentro del plano y se excluyen muros. Se termina al extraer G o al vaciar la cola. Desde la fila 3, la recta suma 30 en 6 pasos. Derecha, arriba, cinco veces derecha y abajo suman 8 en 8 pasos. Anchura ordena por pasos. UCS ordena por coste acumulado. A* añade una cota del coste restante. Un muro representa una acción prohibida. Tratarlo como caro permitiría cruzarlo. Prohibir un nueve podría eliminar la única ruta disponible.

**2.** En A* las primeras posiciones son (3,1) con (g,h,f) = (0,6,6) y (3,2) con (1,5,6). Desde la segunda, ir al nueve daría (10,4,14) y subir daría (2,6,8). Cada movimiento reduce la distancia Manhattan como máximo en una unidad y cuesta al menos una. Por ello h es consistente y vale cero en la meta. Con una diagonal de coste uno entre esquinas opuestas de un cuadrado de 2 × 2 estimaría 2 frente a un coste real de 1. En el caso inicial, pasar de h = 0 a Manhattan cambia 24 extracciones por 13. No se ha medido el reloj. Véanse la [solución](solucion.mjs) y la referencia de [búsqueda informada de Berkeley](https://inst.eecs.berkeley.edu/~cs188/textbook/search/informed.html).

**3.** Con el bloqueo nuevo se toma el pasillo inferior en 10 pasos y coste 10. En el plano uniforme los tres métodos dan 6 y 6. En el cierre total se devuelve ruta vacía y coste nulo, se detiene la asignación y se solicita revisión a operaciones. Si hubiera una ruta válida de coste cero, nulo y cero deben distinguirse. El denominador pertinente es 1.826 mapas alcanzables, de los que 75 penalizan a anchura. Son combinaciones del diseño experimental, sin ponderación por uso real. Antes de aceptar una propuesta valida la continuidad, el paso por zonas permitidas, el destino y el coste recalculado.

## Rúbrica individual

| Criterio | Completo | Parcial | Ausente o erróneo |
| --- | --- | --- | --- |
| A · Formalización, 2 | 2 · Define todos los componentes, incluido el fracaso | 1 · Modelo ejecutable con una condición sin precisar | 0 · Permite atravesar muros o no define objetivo |
| B · Algoritmos, 3 | 3 · Traza correcta, estimación justificada y contraejemplo | 2 · Cálculo correcto sin justificar la cota. 1 · Solo distingue prioridades | 0 · Confunde pasos y coste |
| C · Reglas, 2 | 2 · Separa prohibición y penalización, detiene y deriva el bloqueo | 1 · Resuelve el mapa habitual, sin explicar una excepción | 0 · Autoriza una ruta inexistente |
| D · Decisión, 3 | 3 · Defiende con datos, denominador y límite de transferencia | 2 · Aporta datos sin delimitar alcance. 1 · Recomienda sin contrastar | 0 · La recomendación contradice sus pruebas |

Suma A + B + C + D sobre 10. Criterio de logro propuesto de 6 o más con C completo. Si C queda incompleto, devolver un plano con una única salida cara y otro sin salida. Pedir la nueva política y reevaluar C conservando ambas versiones. Para unificar la corrección, dos docentes puntúan primero el caso de coste mínimo correcto que atraviesa un muro. A y C reciben cero aunque la suma aritmética sea correcta.
