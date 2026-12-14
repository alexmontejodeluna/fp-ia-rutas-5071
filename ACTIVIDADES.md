# Ficha de trabajo · El coste de un atajo

Trabajas con un plano ficticio. Una persona de almacén necesita trasladar un paquete desde S a G. Los pasillos lentos se pueden cruzar. Las estanterías (#) quedan fuera de la ruta. Un movimiento horizontal o vertical paga el valor de la casilla de llegada. Entrar en G cuesta 1 y salir de S es gratis. Cada orden se planifica sobre un único plano estático. El objetivo es minimizar la suma de costes.

**Entrega individual.** Guarda tus predicciones antes de probarlas, el código o pseudocódigo, una tabla de resultados y una recomendación breve para quien organiza los turnos. Si trabajas en pareja, alternad el teclado y defended cada decisión por separado. Utiliza únicamente datos ficticios.

## 1 · Predecir antes de programar

Abre [aula.html](aula.html) en local. Conserva el escenario «Pasillo lento» sin pulsar «Ver recorrido».

1. Describe estado, acciones legales, inicio, objetivo, coste y condición de parada cuando no hay salida.
2. Dibuja la ruta de menos pasos y otra que evite todos los nueves. Suma el coste de cada una a mano.
3. Predice qué método ignorará los nueves al elegir camino. Distingue la regla «no atravesar un muro» de la preferencia «evitar un pasillo caro». ¿Qué se rompería si las intercambiaras?
4. Pulsa «Comparar las tres». Completa la tabla sin borrar tu hipótesis inicial.

| Escenario | Método | Predicción | Pasos | Coste | Extracciones | Explicación del cambio |
| --- | --- | --- | --- | --- | --- | --- |
| Pasillo lento | Anchura | | | | | |
| Pasillo lento | Coste uniforme | | | | | |
| Pasillo lento | A* | | | | | |

## 2 · Justificar una estimación

1. Activa A*. Avanza dos turnos y anota posición, g, h y f. Calcula qué prioridad tendría entrar a la primera casilla de coste 9 desde la izquierda y cuál tendría subir desde ese mismo punto de partida.
2. En [practica.mjs](practica.mjs), programa la distancia Manhattan en `estimacion`. Puedes entregar pseudocódigo razonado si usas únicamente el navegador. Los índices del motor empiezan en cero y las coordenadas de pantalla en uno.
3. Explica por qué ignorar los muros da una cota inferior. Prueba si seguiría siendo válida con diagonales de coste 1. Da un contraejemplo.
4. Si tienes Node.js 24, ejecuta `node practica.mjs` antes y después. Contrasta las extracciones con la traza de pantalla. ¿Puedes deducir de ellas cuántos segundos se han ahorrado?

## 3 · Cambiar las reglas y defender la decisión

1. Restaura «Pasillo lento». Bloquea la fila 2, columna 4, pulsando dos veces sobre esa casilla. Vuelve a planificar. ¿Por qué la ruta anterior ha dejado de servir?
2. Cambia al escenario «Coste uniforme» y luego a «Cierre total». Registra cómo distinguirías una orden sin solución de un recorrido de coste cero. Implementa `decidir` para devolver la ruta de coste mínimo y una acción para cada una de esas situaciones.
3. Abre [resultados.json](resultados.json). ¿Qué denominador usarías para expresar la frecuencia de rutas más caras entre las que sí existen? Explica por qué el resultado no permite prometer ahorros en otro almacén.
4. En una defensa breve, recomienda un método, cita un caso en el que tu recomendación apenas aporte valor y explica a quién avisarías ante un bloqueo.

**Salida de clase.** Si un asistente de IA te propusiera una ruta, ¿qué dos comprobaciones harías antes de aceptarla? Si utilizaste un asistente añade su propuesta, tu verificación y lo que corregiste. No hace falta una cuenta externa.

Alejandro Montejo de Luna · MIT
