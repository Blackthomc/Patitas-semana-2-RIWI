const { assert, prueba } = require("./ayudante");
const { Recepcion, simularManana } = require("../src/dominio/Recepcion");
let fallas=0; const ejecutar=(n,f)=>{if(!prueba(n,f))fallas++;};
ejecutar("Urgencias tienen prioridad y FIFO interno",()=>{const r=new Recepcion();r.registrarLlegada({mascota:"A",hora:"8",tipo:"general"});r.registrarLlegada({mascota:"B",hora:"8",tipo:"urgencia"});r.registrarLlegada({mascota:"C",hora:"8",tipo:"urgencia"});assert.deepStrictEqual([r.llamarSiguiente().mascota,r.llamarSiguiente().mascota,r.llamarSiguiente().mascota],["B","C","A"]);});
ejecutar("Simulación no atiende antes de llegada y calcula promedios",()=>{const s=simularManana([{mascota:"A",hora:"8:00",tipo:"general",minutoLlegada:0},{mascota:"B",hora:"8:10",tipo:"urgencia",minutoLlegada:10}]);assert.strictEqual(s.atenciones[0].inicio,0);assert.strictEqual(s.atenciones[1].inicio,20);assert.strictEqual(s.atenciones[1].espera,10);assert.strictEqual(s.promedioUrgencias,10);});
if(fallas)process.exitCode=1;
