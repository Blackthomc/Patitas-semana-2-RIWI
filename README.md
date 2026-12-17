# Patitas Motor v1.0

Sistema académico de gestión para una clínica veterinaria. Integra 12 MiniRetos de tres jornadas: listas enlazadas para historiales, colas para recepción, pilas para deshacer/rehacer y recorridos recursivos sobre un catálogo jerárquico.

## Problema que resuelve
Organiza atenciones clínicas por mascota, administra el orden de llegada con prioridad para urgencias, permite corregir operaciones recientes y facilita consultar servicios y tarifas.

## Tecnologías
- JavaScript y Node.js (CommonJS).
- Estructuras de datos implementadas manualmente con nodos.
- `console.time()` para mediciones de rendimiento.
- Módulos nativos de Node.js (`assert` para pruebas). No requiere dependencias externas.

## Funcionalidades
- Historial clínico independiente por mascota.
- Cola FIFO de atención general y cola FIFO de urgencias con prioridad.
- Simulación temporal: incorpora llegadas en su hora, atención de 20 minutos y cálculo de esperas.
- Editor con deshacer y rehacer mediante dos pilas.
- Catálogo jerárquico, conteo, profundidad, búsqueda, rutas, paquetes con 10% de descuento y filtros por rango.
- Pruebas automatizadas y benchmarks separados.

## Instalación y ejecución
Requiere Node.js 16 o superior. No hay dependencias que instalar.

```bash
node demo.js
node pruebas/todo.js
node pruebas/cola.js
node pruebas/pila.js
node pruebas/lista.js
node pruebas/recepcion.js
```

También se pueden usar los scripts de npm: `npm run demo`, `npm test`, `npm run benchmark:cola` y `npm run benchmark:recursividad`.

## Complejidades principales

| Estructura / operación | Tiempo | Espacio auxiliar |
|---|---:|---:|
| Nodo: creación | O(1) | O(1) |
| Lista: agregar inicio | O(1) | O(1) |
| Lista: agregar final (con cola) | O(1) | O(1) |
| Lista: buscar / eliminar / insertar después | O(n) | O(1) |
| Lista: tamaño almacenado | O(1) | O(1) |
| Lista: tamaño recursivo / costo recursivo | O(n) | O(n) por llamadas |
| Cola: encolar / desencolar / frente | O(1) | O(1) por operación |
| Pila: apilar / desapilar / tope | O(1) | O(1) por operación |
| Catálogo: contar / listar / buscar / rango | O(n) | O(h) recursivo, más salida |
| Precio del paquete | O(n) | O(h) |

`n` representa el número de elementos y `h` la profundidad de la jerarquía. Los métodos recursivos consumen espacio de pila proporcional a la profundidad o longitud recorrida y pueden alcanzar el límite de llamadas de Node.js.

## Estructura

```text
patitas-motor/
├── demo.js
├── package.json
├── README.md
├── BITACORA.md
├── .gitignore
├── src/
│   ├── estructuras/ (Nodo, ListaEnlazada, Cola, Pila)
│   └── dominio/ (RegistroClinico, Recepcion, Editor, catalogo)
├── pruebas/ (pruebas individuales y todo.js)
└── benchmarks/ (cola.js y recursividad.js)
```

## Git y GitHub

```bash
git init
git add .
git commit -m "feat: Patitas Motor v1.0"
git branch -M main
git remote add origin URL_DEL_REPOSITORIO
git push -u origin main
```

Para conservar el avance por reto, se sugieren commits separados como `feat: implementar nodo y lista enlazada`, `feat: agregar cola y recepción`, `feat: implementar pila y editor`, `feat: integrar catálogo recursivo` y `test: agregar pruebas y benchmarks`.

## Alcance académico y limitaciones
Es una aplicación de consola demostrativa, no un sistema clínico productivo ni una base de datos persistente. Los datos viven en memoria durante la ejecución. La prioridad de urgencias se aplica cuando el consultorio queda disponible; una atención que ya comenzó no se interrumpe. El benchmark compara algoritmos, pero sus tiempos dependen del entorno.
