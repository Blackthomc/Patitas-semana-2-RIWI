const { catalogo, contarServicios, listarCatalogo, buscarServicio, rutaDeServicio, precioPaquete, serviciosEnRango } = require("./src/dominio/catalogo");
const RegistroClinico = require("./src/dominio/RegistroClinico");
const Editor = require("./src/dominio/Editor");
const { simularManana } = require("./src/dominio/Recepcion");

const dinero = n => `$${n.toLocaleString("es-CO")}`;
console.log("\n========== PATITAS MOTOR v1.0 ==========");
console.log("\n1. CATÁLOGO DE SERVICIOS");
console.log(listarCatalogo(catalogo).join("\n"));
console.log(`Servicios disponibles: ${contarServicios(catalogo)}`);

console.log("\n2. SIMULACIÓN DE LA MAÑANA");
const turnos = [
  { hora:"8:00", minutoLlegada:0, mascota:"Toby", tipo:"general", motivo:"Control de vacunas" },
  { hora:"8:05", minutoLlegada:5, mascota:"Max", tipo:"general", motivo:"Revisión de piel" },
  { hora:"8:10", minutoLlegada:10, mascota:"Luna", tipo:"urgencia", motivo:"Intoxicación" },
  { hora:"8:20", minutoLlegada:20, mascota:"Simón", tipo:"general", motivo:"Corte de uñas" },
  { hora:"8:25", minutoLlegada:25, mascota:"Kira", tipo:"urgencia", motivo:"Herida en pata" },
  { hora:"8:40", minutoLlegada:40, mascota:"Nala", tipo:"general", motivo:"Desparasitación" },
  { hora:"9:00", minutoLlegada:60, mascota:"Rocky", tipo:"urgencia", motivo:"Dificultad para respirar" }
];
const simulacion = simularManana(turnos);
simulacion.atenciones.forEach(a => console.log(`${a.mascota.padEnd(7)} ${a.tipo.padEnd(8)} llegada ${a.hora} | espera ${a.espera} min | atención ${a.inicio}-${a.fin}`));
console.log(`Promedio urgencias: ${simulacion.promedioUrgencias.toFixed(2)} min`);
console.log(`Promedio generales: ${simulacion.promedioGenerales.toFixed(2)} min`);

console.log("\n3. CORRECCIÓN CON DESHACER Y REHACER");
const registro = new RegistroClinico();
const editor = new Editor(registro);
const atencionA = { fecha:"2026-12-16", motivo:"Vacunación", diagnostico:"Sano", tratamiento:"Vacuna aplicada", costo:45000 };
editor.agregar("Max", atencionA);
editor.agregar("Toby", { fecha:"2026-12-16", motivo:"Control", diagnostico:"Sano", tratamiento:"Seguimiento", costo:60000 });
editor.eliminar("Max", a => a.motivo === "Vacunación");
editor.deshacer();
editor.deshacer();
editor.rehacer();
editor.agregar("Luna", { fecha:"2026-12-16", motivo:"Atención de urgencia", diagnostico:"Intoxicación", tratamiento:"Estabilización", costo:180000 });
console.log("Se corrigió la atención asignada a la mascota equivocada. Una acción nueva limpia rehacer.");
console.log("Pilas:", JSON.stringify(editor.estadoPilas(), null, 2));

console.log("\n4. HISTORIALES CLÍNICOS FINALES");
for (const mascota of ["Max", "Toby", "Luna"]) {
  console.log(`${mascota}:`, registro.consultarHistorial(mascota));
}

console.log("\n5. BÚSQUEDAS, RUTAS Y PAQUETES");
console.log("Gata:", buscarServicio(catalogo, "Gata"));
console.log("Ruta Gata:", rutaDeServicio(catalogo, "Gata").join(" > "));
console.log("Ruta Peluquería:", rutaDeServicio(catalogo, "Peluquería"));
console.log("Paquete Cirugías:", dinero(precioPaquete(catalogo.hijos[1])));
console.log("Servicios entre $80.000 y $150.000:", serviciosEnRango(catalogo, 80000, 150000).map(s => `${s.nombre} (${dinero(s.precio)})`).join(", "));
