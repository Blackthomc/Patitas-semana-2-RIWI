const catalogo = {
  nombre: "Patitas",
  hijos: [
    { nombre: "Consultas", hijos: [
      { nombre: "Consulta general", precio: 60000 },
      { nombre: "Consulta a domicilio", precio: 90000 },
      { nombre: "Especializada", hijos: [
        { nombre: "Dermatología", precio: 110000 },
        { nombre: "Cardiología", precio: 130000 }
      ] }
    ]},
    { nombre: "Cirugías", hijos: [
      { nombre: "Esterilización", hijos: [
        { nombre: "Gata", precio: 280000 },
        { nombre: "Perra", precio: 350000 }
      ]},
      { nombre: "Limpieza dental", hijos: [
        { nombre: "Con anestesia", precio: 150000 }
      ]}
    ]},
    { nombre: "Vacunas", hijos: [
      { nombre: "Rabia", precio: 45000 },
      { nombre: "Triple felina", precio: 85000 }
    ]}
  ]
};

function contarServicios(categoria) {
  if (!categoria) return 0;
  if (Number.isFinite(categoria.precio)) return 1;
  return (categoria.hijos || []).reduce((total, hijo) => total + contarServicios(hijo), 0);
}
function listarCatalogo(categoria, nivel = 0) {
  if (!categoria) return [];
  const linea = `${"  ".repeat(nivel)}- ${categoria.nombre}${Number.isFinite(categoria.precio) ? `: $${categoria.precio.toLocaleString("es-CO")}` : ""}`;
  return [linea, ...(categoria.hijos || []).flatMap(hijo => listarCatalogo(hijo, nivel + 1))];
}
function profundidad(categoria) {
  if (!categoria || !categoria.hijos || categoria.hijos.length === 0) return 0;
  return 1 + Math.max(...categoria.hijos.map(profundidad));
}
function buscarServicio(categoria, nombre) {
  if (!categoria) return null;
  if (categoria.nombre.toLowerCase() === nombre.toLowerCase() && Number.isFinite(categoria.precio)) return categoria;
  for (const hijo of categoria.hijos || []) {
    const encontrado = buscarServicio(hijo, nombre);
    if (encontrado) return encontrado;
  }
  return null;
}
function rutaDeServicio(categoria, nombre, ruta = []) {
  if (!categoria) return null;
  const actual = [...ruta, categoria.nombre];
  if (categoria.nombre.toLowerCase() === nombre.toLowerCase() && Number.isFinite(categoria.precio)) return actual;
  for (const hijo of categoria.hijos || []) {
    const resultado = rutaDeServicio(hijo, nombre, actual);
    if (resultado) return resultado;
  }
  return null;
}
function precioPaquete(categoria) {
  // Primero se calcula el subtotal bruto de todas las hojas; el descuento
  // se aplica una sola vez al paquete completo, nunca en cada subcategoría.
  const subtotal = (nodo) => {
    if (!nodo) return 0;
    if (Number.isFinite(nodo.precio)) return nodo.precio;
    return (nodo.hijos || []).reduce((suma, hijo) => suma + subtotal(hijo), 0);
  };
  return Math.round(subtotal(categoria) * 0.9);
}
function serviciosEnRango(categoria, min, max) {
  if (!categoria) return [];
  const propios = Number.isFinite(categoria.precio) && categoria.precio >= min && categoria.precio <= max ? [categoria] : [];
  return propios.concat((categoria.hijos || []).flatMap(hijo => serviciosEnRango(hijo, min, max)));
}
function agregarOftalmologia() {
  const especializada = catalogo.hijos[0].hijos.find(n => n.nombre === "Especializada");
  especializada.hijos.push({ nombre: "Oftalmología", hijos: [{ nombre: "Evaluación oftalmológica", precio: 120000 }] });
  return especializada;
}
module.exports = { catalogo, contarServicios, listarCatalogo, profundidad, buscarServicio, rutaDeServicio, precioPaquete, serviciosEnRango, agregarOftalmologia };
