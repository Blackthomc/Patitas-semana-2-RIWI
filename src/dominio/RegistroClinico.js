const ListaEnlazada = require("../estructuras/ListaEnlazada");

class RegistroClinico {
  constructor() { this.historiales = new Map(); }
  _obtenerLista(mascota, crear = false) {
    const clave = String(mascota).trim().toLowerCase();
    if (!this.historiales.has(clave) && crear) this.historiales.set(clave, new ListaEnlazada());
    return this.historiales.get(clave) || null;
  }
  registrarAtencion(mascota, atencion) {
    if (!mascota || !atencion || !atencion.fecha || !atencion.motivo) {
      throw new Error("Mascota, fecha y motivo son obligatorios.");
    }
    const registro = {
      fecha: atencion.fecha, motivo: atencion.motivo,
      diagnostico: atencion.diagnostico || "Pendiente",
      tratamiento: atencion.tratamiento || "Pendiente",
      costo: Number(atencion.costo || 0)
    };
    if (!Number.isFinite(registro.costo) || registro.costo < 0) throw new Error("El costo debe ser un número no negativo.");
    this._obtenerLista(mascota, true).agregarFinal(registro);
    return registro;
  }
  consultarHistorial(mascota) {
    const lista = this._obtenerLista(mascota);
    return lista ? lista.imprimir() : [];
  }
  eliminarAtencion(mascota, condicion) {
    const lista = this._obtenerLista(mascota);
    if (!lista) return null;
    const eliminada = lista.eliminar(condicion);
    if (lista.estaVacia()) this.historiales.delete(String(mascota).trim().toLowerCase());
    return eliminada;
  }
  totalMascotas() { return this.historiales.size; }
}
module.exports = RegistroClinico;
