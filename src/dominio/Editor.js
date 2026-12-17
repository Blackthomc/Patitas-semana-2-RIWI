const Pila = require("../estructuras/Pila");

class Editor {
  constructor(registroClinico) {
    this.registro = registroClinico;
    this.deshacerPila = new Pila();
    this.rehacerPila = new Pila();
  }
  _guardar(accion) { this.deshacerPila.apilar(accion); this.rehacerPila.limpiar(); }
  agregar(mascota, atencion) {
    const registro = this.registro.registrarAtencion(mascota, atencion);
    this._guardar({ tipo: "agregar", mascota, registro });
    return registro;
  }
  eliminar(mascota, condicion) {
    const registro = this.registro.eliminarAtencion(mascota, condicion);
    if (registro) this._guardar({ tipo: "eliminar", mascota, registro });
    return registro;
  }
  _aplicar(accion, inversa) {
    if (accion.tipo === "agregar") {
      if (inversa) this.registro.eliminarAtencion(accion.mascota, r => r === accion.registro);
      else this.registro.registrarAtencion(accion.mascota, accion.registro);
    } else {
      if (inversa) this.registro.registrarAtencion(accion.mascota, accion.registro);
      else this.registro.eliminarAtencion(accion.mascota, r => r.fecha === accion.registro.fecha &&
        r.motivo === accion.registro.motivo && r.costo === accion.registro.costo);
    }
  }
  deshacer() {
    const accion = this.deshacerPila.desapilar();
    if (!accion) return false;
    this._aplicar(accion, true);
    this.rehacerPila.apilar(accion);
    return true;
  }
  rehacer() {
    const accion = this.rehacerPila.desapilar();
    if (!accion) return false;
    this._aplicar(accion, false);
    this.deshacerPila.apilar(accion);
    return true;
  }
  estadoPilas() { return { deshacer: this.deshacerPila.comoArreglo(), rehacer: this.rehacerPila.comoArreglo() }; }
}
module.exports = Editor;
