const Nodo = require("./Nodo");

class ListaEnlazada {
  constructor() {
    this.cabeza = null;
    this.cola = null;
    this.longitud = 0;
  }

  estaVacia() { return this.cabeza === null; }
  tamanio() { return this.longitud; }

  agregarInicio(dato) {
    const nodo = new Nodo(dato);
    if (this.estaVacia()) this.cola = nodo;
    nodo.siguiente = this.cabeza;
    this.cabeza = nodo;
    this.longitud++;
    return nodo;
  }

  agregarFinal(dato) {
    const nodo = new Nodo(dato);
    if (this.estaVacia()) this.cabeza = nodo;
    else this.cola.siguiente = nodo;
    this.cola = nodo;
    this.longitud++;
    return nodo;
  }

  verPrimero() { return this.cabeza ? this.cabeza.dato : null; }
  verUltimo() { return this.cola ? this.cola.dato : null; }

  imprimir() {
    const resultado = [];
    let actual = this.cabeza;
    while (actual) { resultado.push(actual.dato); actual = actual.siguiente; }
    return resultado;
  }

  buscar(condicion) {
    let actual = this.cabeza;
    while (actual) {
      if (condicion(actual.dato)) return actual.dato;
      actual = actual.siguiente;
    }
    return null;
  }

  eliminar(condicion) {
    let anterior = null;
    let actual = this.cabeza;
    while (actual) {
      if (condicion(actual.dato)) {
        if (anterior) anterior.siguiente = actual.siguiente;
        else this.cabeza = actual.siguiente;
        if (actual === this.cola) this.cola = anterior;
        this.longitud--;
        if (!this.cabeza) this.cola = null;
        actual.siguiente = null;
        return actual.dato;
      }
      anterior = actual;
      actual = actual.siguiente;
    }
    return null;
  }

  insertarDespues(condicion, dato) {
    let actual = this.cabeza;
    while (actual && !condicion(actual.dato)) actual = actual.siguiente;
    if (!actual) return false;
    const nuevo = new Nodo(dato);
    nuevo.siguiente = actual.siguiente;
    actual.siguiente = nuevo;
    if (actual === this.cola) this.cola = nuevo;
    this.longitud++;
    return true;
  }

  tamanioRecursivo() {
    const contar = (nodo) => nodo === null ? 0 : 1 + contar(nodo.siguiente);
    return contar(this.cabeza);
  }

  costoTotalRecursivo() {
    const sumar = (nodo) => nodo === null ? 0 : Number(nodo.dato.costo || 0) + sumar(nodo.siguiente);
    return sumar(this.cabeza);
  }

  buscarRecursivo(condicion) {
    const recorrer = (nodo) => {
      if (!nodo) return null;
      if (condicion(nodo.dato)) return nodo.dato;
      return recorrer(nodo.siguiente);
    };
    return recorrer(this.cabeza);
  }

  imprimirAlReves() {
    const salida = [];
    const recorrer = (nodo) => {
      if (!nodo) return;
      recorrer(nodo.siguiente);
      salida.push(nodo.dato);
    };
    recorrer(this.cabeza);
    return salida;
  }
}
module.exports = ListaEnlazada;
