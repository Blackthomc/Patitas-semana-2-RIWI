const Nodo = require("./Nodo");

class Cola {
  constructor() { this.frente = null; this.final = null; this.longitud = 0; }
  estaVacia() { return this.frente === null; }
  tamanio() { return this.longitud; }
  encolar(dato) {
    const nodo = new Nodo(dato);
    if (this.estaVacia()) this.frente = nodo;
    else this.final.siguiente = nodo;
    this.final = nodo;
    this.longitud++;
    return this.longitud;
  }
  desencolar() {
    if (this.estaVacia()) return null;
    const dato = this.frente.dato;
    this.frente = this.frente.siguiente;
    this.longitud--;
    if (!this.frente) this.final = null;
    return dato;
  }
  verFrente() { return this.frente ? this.frente.dato : null; }
  limpiar() { this.frente = this.final = null; this.longitud = 0; }
}
module.exports = Cola;
