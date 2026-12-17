const assert = require("assert");
function prueba(nombre, fn) {
  try { fn(); console.log(`OK    ${nombre}`); return true; }
  catch (error) { console.error(`FALLA ${nombre}: ${error.message}`); return false; }
}
module.exports = { assert, prueba };
