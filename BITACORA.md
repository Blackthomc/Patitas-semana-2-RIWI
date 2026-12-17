# Bitácora de desarrollo — Patitas Motor v1.0

> Registro técnico de implementación de los 12 MiniRetos. Las pruebas y comandos de esta bitácora se pueden repetir desde la raíz del proyecto.

## Día 1 — Listas enlazadas e historiales clínicos

### MiniReto 1: La consulta cero
**Objetivo:** representar un elemento enlazado con el siguiente.  
**Implementación:** `Nodo` guarda `dato` y `siguiente`, que comienza en `null`. Dos nodos se conectan asignando la referencia del primero al segundo.  
**Diagrama:** ` [dato A | •] → [dato B | null] `.  
**Complejidad:** crear y enlazar un nodo cuesta O(1) tiempo y O(1) espacio.

### MiniReto 2: El historial clínico como lista
**Objetivo:** conservar atenciones en una estructura dinámica.  
**Implementación:** `ListaEnlazada` mantiene `cabeza`, `cola` y `longitud`. Agregar al inicio y al final es O(1); consultar o recorrer es O(n).  
**Diagrama:** `cabeza → [A] → [B] → [C] ← cola`. En lista vacía, cabeza y cola son `null`.  
**Casos borde:** lista vacía, primer elemento, último elemento y eliminación del único nodo. La longitud se actualiza en cada mutación.

### MiniReto 3: Corregir el historial
**Objetivo:** localizar, insertar y retirar atenciones.  
**Implementación:** `buscar(condicion)` devuelve el primer dato coincidente; `eliminar(condicion)` desconecta el primer nodo coincidente; `insertarDespues(condicion, dato)` inserta después de la primera coincidencia. Si no existe coincidencia, se devuelve `null` o `false` sin alterar la lista.  
**Complejidad:** O(n) tiempo y O(1) espacio auxiliar. Se actualiza la cola al insertar después del último o eliminar la cola.

### MiniReto 4: Patitas v0.1
**Objetivo:** mantener historiales independientes.  
**Implementación:** `RegistroClinico` asocia el identificador normalizado de cada mascota con una lista enlazada. Cada atención contiene fecha, motivo, diagnóstico, tratamiento y costo. Se validan campos esenciales y costo no negativo.  
**Decisión:** un `Map` separa mascotas; cada historial sigue usando la lista manual solicitada. Consultar una mascota inexistente devuelve una lista vacía.

## Día 2 — Colas, pilas y recepción

### MiniReto 5: La sala de espera
**Objetivo:** implementar FIFO con operaciones constantes.  
**Implementación:** `Cola` mantiene referencias al frente y final. Encolar enlaza desde el final; desencolar mueve el frente al siguiente.  
**Diagrama:** `frente → [T1] → [T2] → [T3] ← final`.  
**Complejidad:** encolar y desencolar O(1); memoria O(n). El benchmark `node benchmarks/cola.js` compara 100.000 elementos con un arreglo `push/shift`. Los tiempos se imprimen al ejecutar y varían según el equipo.

### MiniReto 6: Urgencias primero
**Objetivo:** priorizar pacientes críticos sin alterar el orden interno de cada tipo.  
**Implementación:** `Recepcion` mantiene dos colas: urgencias y generales. `llamarSiguiente()` intenta retirar de urgencias y, si no hay, de generales. La simulación ordena llegadas por minuto, incorpora solamente las ya llegadas y atiende durante 20 minutos por turno.  
**Regla temporal:** la prioridad no interrumpe una atención que ya comenzó; se evalúa al quedar libre el consultorio. La espera individual es `inicio - llegada`; los promedios se calculan por categoría.  
**Trazado reproducible:** ejecutar `node demo.js` muestra hora de llegada, espera e intervalo de atención para Toby, Max, Luna, Simón, Kira, Nala y Rocky.

### MiniReto 7: Deshacer y rehacer
**Objetivo:** permitir revertir acciones recientes.  
**Implementación:** `Editor` usa una pila de deshacer y otra de rehacer. Agregar o eliminar guarda la acción inversa necesaria. Deshacer mueve la acción a rehacer; rehacer la devuelve a deshacer. Una acción nueva vacía rehacer.  
**Diagrama:** `tope → [acción más reciente] → [acción anterior]`.  
**Trazas de la secuencia solicitada:**  
1. Agregar A: deshacer `[agregar A]`, rehacer `[]`.  
2. Agregar B: deshacer `[agregar B, agregar A]`, rehacer `[]`.  
3. Eliminar A: deshacer `[eliminar A, agregar B, agregar A]`, rehacer `[]`.  
4. Deshacer: A se restaura; rehacer contiene `[eliminar A]`.  
5. Deshacer: se revierte B; rehacer contiene `[agregar B, eliminar A]` (B queda en rehacer arriba).  
6. Rehacer: B se agrega nuevamente; rehacer conserva `[eliminar A]`.  
7. Agregar C: rehacer se limpia.  
8. Rehacer: no hay acción, por lo que devuelve `false`.  
**Nota de diseño:** la demostración trabaja con objetos de atención y el editor registra las operaciones realizadas a través de su API.

### MiniReto 8: Patitas v0.2
**Objetivo:** integrar estructuras y flujo de recepción.  
**Implementación:** `demo.js` instancia el registro y editor, simula las llegadas y demuestra una atención retirada y restaurada antes de registrar la atención correcta. Se imprimen las pilas y los historiales finales. La recepción y el historial son módulos separados para mantener responsabilidades claras.

## Día 3 — Recursión e integración

### MiniReto 9: Catálogo recursivo
**Objetivo:** modelar servicios como árbol.  
**Implementación:** cada categoría tiene `hijos`; cada hoja de servicio tiene `precio`. `contarServicios`, `listarCatalogo` y `profundidad` recorren el árbol recursivamente.  
**Caso base:** nodo inexistente devuelve cero/lista vacía; una hoja sin hijos tiene profundidad cero y cuenta como un servicio si tiene precio.  
**Reducción:** cada llamada procesa hijos de un nivel inferior hasta alcanzar hojas. El catálogo inicial cuenta nueve servicios. `agregarOftalmologia()` incorpora un servicio bajo Especializada y el conteo se actualiza sin cambiar las funciones de recorrido.  
**Complejidad:** O(n) tiempo; O(h) pila de llamadas.

### MiniReto 10: Buscar en profundidad
**Objetivo:** consultar servicios y precios en toda la jerarquía.  
**Implementación:** búsqueda DFS se detiene al hallar la hoja; la ruta acumula nombres de ancestros; el precio del paquete suma hojas y aplica una sola vez el 10% al total; el filtro de rango concatena resultados de todos los niveles.  
**Verificaciones:** ruta Gata: `Patitas > Cirugías > Esterilización > Gata`; Peluquería: `null`; Cirugías: suma bruta $780.000 y total con descuento $702.000; rango $80.000–$150.000: Consulta a domicilio, Dermatología, Cardiología, Con anestesia y Triple felina.

### MiniReto 11: El historial de forma recursiva
**Objetivo:** comparar recorridos recursivos e iterativos.  
**Implementación:** `tamanioRecursivo`, `costoTotalRecursivo`, `buscarRecursivo` e `imprimirAlReves` utilizan auxiliares que reciben un nodo.  
**Caso base:** nodo `null` detiene la recursión. **Reducción:** cada llamada avanza a `nodo.siguiente`.  
**Complejidad:** O(n) tiempo y O(n) espacio auxiliar en el peor caso por la pila de llamadas; recorridos iterativos O(n) tiempo y O(1) espacio auxiliar (sin contar el arreglo de salida).  
**Prueba de 100.000:** `node benchmarks/recursividad.js` captura específicamente `RangeError` si el motor supera el límite de pila, sin afectar otras pruebas. El límite depende de Node.js y del entorno; no se presupone un resultado fijo.

### MiniReto 12: Patitas v1.0
**Objetivo:** reunir las funcionalidades en una demostración ejecutable y verificable.  
**Implementación:** `demo.js` presenta catálogo, simulación, corrección, historiales y consultas de servicios. `pruebas/todo.js` comprueba los módulos principales y sus verificaciones de catálogo. También existen pruebas individuales para lista, cola, pila y recepción.

## Control de calidad y resultados

Comandos de validación:
```bash
node demo.js
node pruebas/todo.js
node pruebas/lista.js
node pruebas/cola.js
node pruebas/pila.js
node pruebas/recepcion.js
node benchmarks/cola.js
node benchmarks/recursividad.js
```

Las pruebas automatizadas usan el módulo nativo `assert` y muestran `OK` o `FALLA`. El resultado de ejecución real debe consultarse en la entrega/terminal del entorno; no se registra como exitoso algo que no haya sido ejecutado.

## Errores, hipótesis y decisiones
- **Cola vacía:** se devuelve `null` y se conservan frente/final en `null`; evita referencias colgantes.
- **Lista al borrar el último nodo:** la cabeza y la cola vuelven a `null`.
- **Deshacer/rehacer:** al registrar una operación nueva se limpia la pila de rehacer para evitar aplicar una rama de historial incompatible.
- **Prioridad:** urgencias se priorizan al iniciar la siguiente atención, no a mitad de una consulta.
- **Recursión profunda:** una lista de 100.000 nodos puede exceder la pila del motor; la prueba captura el `RangeError` y queda separada del conjunto normal.

## Commits sugeridos por MiniReto
1. `feat: implementar Nodo`
2. `feat: implementar lista enlazada`
3. `feat: agregar búsqueda e inserción y eliminación`
4. `feat: crear registro clínico por mascota`
5. `feat: implementar cola FIFO`
6. `feat: agregar recepción con prioridad de urgencias`
7. `feat: implementar pila y editor undo redo`
8. `feat: integrar flujo Patitas v0.2`
9. `feat: crear catálogo recursivo`
10. `feat: agregar búsqueda rutas y paquetes`
11. `feat: agregar recorridos recursivos al historial`
12. `test: integrar demo documentación y pruebas`
