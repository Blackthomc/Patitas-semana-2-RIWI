const { assert, prueba } = require("./ayudante");
const Pila = require("../src/estructuras/Pila");
let fallas=0; const ejecutar=(n,f)=>{if(!prueba(n,f))fallas++;};
ejecutar("LIFO desapila el último elemento",()=>{const p=new Pila();p.apilar(1);p.apilar(2);assert.strictEqual(p.desapilar(),2);assert.strictEqual(p.verTope(),1);});
ejecutar("Pila vacía devuelve null",()=>{const p=new Pila();assert.strictEqual(p.desapilar(),null);assert.strictEqual(p.estaVacia(),true);});
if(fallas)process.exitCode=1;
