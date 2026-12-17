const Cola = require("../estructuras/Cola");

class Recepcion {
  constructor() { this.urgencias = new Cola(); this.generales = new Cola(); }
  registrarLlegada(turno) {
    if (!turno || !turno.mascota || !turno.hora || !turno.tipo) throw new Error("Turno incompleto.");
    const normalizado = { ...turno, tipo: turno.tipo.toLowerCase() };
    if (normalizado.tipo === "urgencia") this.urgencias.encolar(normalizado);
    else if (normalizado.tipo === "general") this.generales.encolar(normalizado);
    else throw new Error("El tipo debe ser urgencia o general.");
    return normalizado;
  }
  llamarSiguiente() { return this.urgencias.desencolar() || this.generales.desencolar(); }
  estaVacia() { return this.urgencias.estaVacia() && this.generales.estaVacia(); }
  tamanio() { return this.urgencias.tamanio() + this.generales.tamanio(); }
}

// Simulación discreta: cada llegada se incorpora en su minuto; un turno que ya
// comenzó ocupa 20 minutos. La urgencia tiene prioridad cuando el consultorio queda libre.
function simularManana(turnos, duracionMinutos = 20) {
  const pendientes = [...turnos].sort((a, b) => a.minutoLlegada - b.minutoLlegada);
  const recepcion = new Recepcion();
  const resultados = [];
  let reloj = pendientes.length ? pendientes[0].minutoLlegada : 0;
  let indice = 0;
  while (indice < pendientes.length || !recepcion.estaVacia()) {
    while (indice < pendientes.length && pendientes[indice].minutoLlegada <= reloj) {
      recepcion.registrarLlegada(pendientes[indice++]);
    }
    const siguiente = recepcion.llamarSiguiente();
    if (!siguiente) {
      reloj = pendientes[indice].minutoLlegada;
      continue;
    }
    const inicio = reloj;
    const espera = inicio - siguiente.minutoLlegada;
    resultados.push({ ...siguiente, inicio, fin: inicio + duracionMinutos, espera });
    reloj += duracionMinutos;
  }
  const promedio = (tipo) => {
    const grupo = resultados.filter(r => r.tipo.toLowerCase() === tipo);
    return grupo.length ? grupo.reduce((s, r) => s + r.espera, 0) / grupo.length : 0;
  };
  return { atenciones: resultados, promedioUrgencias: promedio("urgencia"), promedioGenerales: promedio("general") };
}
module.exports = { Recepcion, simularManana };
