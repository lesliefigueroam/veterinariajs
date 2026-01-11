
const { registrar, leer } = require("./operaciones");

// Obtener argumentos desde la consola
const [operacion, nombre, edad, tipo, color, enfermedad] = process.argv.slice(2);

// Determinar qué acción ejecutar
switch (operacion) {
  case "registrar":
    registrar(nombre, edad, tipo, color, enfermedad);
    break;

  case "leer":
    leer();
    break;

  default:
    console.log("❌ Operación no reconocida.");
    console.log("Usa uno de los siguientes comandos:");
    console.log("  node index.js registrar <nombre> <edad> <tipo> <color> <enfermedad>");
    console.log("  node index.js leer");
    break;
}
