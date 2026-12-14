# El coste de un atajo · IA para FP

[![Pruebas del aula](https://github.com/alexmontejodeluna/fp-ia-rutas-5071/actions/workflows/ci.yml/badge.svg)](https://github.com/alexmontejodeluna/fp-ia-rutas-5071/actions/workflows/ci.yml)
[Licencia MIT](LICENSE) · **Alejandro Montejo de Luna** · Material en español

**¿Elegirías 6 pasos o 8?** Proyecta el plano de un almacén y pide una decisión antes de revelar los costes. Después cambia el precio de cruzar el pasillo, bloquea una casilla y repite la búsqueda. El grupo tendrá que defender qué significa «mejor».

**[Abrir el laboratorio en el navegador](https://alexmontejodeluna.github.io/fp-ia-rutas-5071/)** · **[Ficha imprimible y solución (PDF)](FICHA-RUTAS.pdf)**

Para trabajar en papel, reparte la primera página con los planos y reserva la segunda para explicar las rutas.

Para empezar, pulsa **Comparar las tres**. ¿Por qué cuesta menos dar dos pasos más? Cierra un pasillo y haz una nueva predicción antes de repetir la comparación.

**[Descargar el laboratorio autónomo](https://github.com/alexmontejodeluna/fp-ia-rutas-5071/raw/refs/heads/main/aula.html)** · [Ficha del alumnado](ACTIVIDADES.md) · [Guía, soluciones y rúbrica](DOCENCIA.md) · [Datos del experimento](resultados.json)

Guarda `aula.html` y ábrelo en el navegador. Funciona sin cuenta, conexión ni instalación. Selecciona «Anchura», pulsa «Ver recorrido» y luego «Comparar las tres». Para recorrer la búsqueda de A* posición a posición usa «Un paso» o el deslizador. La traza textual permite hacer la práctica sin distinguir colores.

![En un plano sintético, la búsqueda en anchura da 6 pasos de coste 30 y A* propone 8 pasos de coste 8.](rutas.svg)

## Qué se comprueba

En el primer plano se paga al entrar. La salida es gratuita y entrar en la meta cuesta una unidad. Con movimientos ortogonales, el camino recto suma 1 + 9 + 9 + 9 + 1 + 1. El desvío pasa por ocho casillas de coste uno.

| Estrategia | Qué minimiza aquí | Pasos | Coste | Extracciones válidas |
| --- | --- | ---: | ---: | ---: |
| Anchura (BFS) | Movimientos | 6 | 30 | 21 |
| Coste uniforme (UCS) | Coste acumulado | 8 | 8 | 24 |
| A* con Manhattan | Coste total con una estimación del tramo pendiente | 8 | 8 | 13 |

**Comprobación exhaustiva en un universo pequeño.** En una cuadrícula de 3 × 3 se fijan origen y meta en los extremos de la fila central. Cada una de las otras siete posiciones admite coste 1, coste 4 o muro. De los 3⁷ = 2.187 mapas sintéticos, 361 quedan desconectados. En los 1.826 restantes, A* y UCS alcanzan el coste mínimo en todos los casos. En 75, la ruta de anchura cuesta más. A* extrae menos posiciones que UCS en 958 y las mismas en 868. Se cuentan las extracciones válidas, incluida la meta, con desempate estable por orden de entrada. Hay rutas de igual longitud con distinto coste y cambiar el desempate puede cambiar el recuento de BFS.

Se contrasta el coste óptimo con una implementación independiente de relajación de distancias, que tampoco comparte la generación de vecinos. Se valida cada salto. El ejemplo grande de la ilustración **queda fuera** de la enumeración 3 × 3.

## Reproducir con Node.js 24

Sin paquetes externos. Desde la raíz:

```sh
node generar.mjs
node --test
node practica.mjs
node solucion.mjs
```

[El motor](rutas.mjs) contiene mapas, métodos, oráculo y enumeración. [El generador](generar.mjs) inserta el motor en la [plantilla](plantilla.html) y recompone tanto el HTML como el JSON. La CI vuelve a generarlos y comprueba que coincidan con lo publicado.

## Alcance docente

Propuesta de **3 sesiones de 90 minutos** para el módulo 5071, Modelos de Inteligencia Artificial. La [guía](DOCENCIA.md) relaciona evidencias y criterios de los RA1 y RA2 con los textos oficiales. La búsqueda en grafos es una decisión didáctica. No se atribuye al currículo la obligación de usar A*.

No hay registros reales de alumnado, sensores ni tiempos medidos. Se simulan costes enteros estáticos, un solo agente y un destino. Se ordena toda la cola para que pueda leerse el algoritmo. Menos extracciones no implica menor tiempo de ejecución. El resultado numérico describe estos planos y este desempate, sin estimar la frecuencia de atascos en almacenes reales.

**English.** An offline, step-by-step search lab for vocational AI classes. Students predict a route, compare objectives, close an aisle and justify a decision against an exhaustive synthetic test set.
