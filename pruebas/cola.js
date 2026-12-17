const { assert, prueba } = require("./ayudante");
const Cola = require("../src/estructuras/Cola");
let fallas=0; const ejecutar=(n,f)=>{if(!prueba(n,f))fallas++;};
ejecutar("FIFO conserva el orden",()=>{const c=new Cola();[1,2,3].forEach(x=>c.encolar(x));assert.deepStrictEqual([c.desencolar(),c.desencolar(),c.desencolar()],[1,2,3]);});
ejecutar("Cola vacía devuelve null",()=>{const c=new Cola();assert.strictEqual(c.desencolar(),null);assert.strictEqual(c.verFrente(),null);});
ejecutar("Cola actualiza frente y final",()=>{const c=new Cola();c.encolar("A");c.desencolar();assert.strictEqual(c.estaVacia(),true);c.encolar("B");assert.strictEqual(c.verFrente(),"B");assert.strictEqual(c.tamanio(),1);});
if(fallas)process.exitCode=1;
