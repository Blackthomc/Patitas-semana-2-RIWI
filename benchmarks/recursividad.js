const Lista = require("../src/estructuras/ListaEnlazada");
const lista = new Lista();
for(let i=0;i<100000;i++) lista.agregarFinal({costo:1});
console.log("Nodos creados:", lista.tamanio());
console.log("Tamaño iterativo:", lista.tamanio());
try {
  console.log("Tamaño recursivo:", lista.tamanioRecursivo());
} catch(error) {
  if(error instanceof RangeError) console.log("RangeError esperado en esta prueba: el límite de pila de llamadas se superó.");
  else throw error;
}
console.log("La prueba queda aislada para no interrumpir las demás. Recursión: O(n) de espacio auxiliar; iteración: O(1).");
