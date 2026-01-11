
const fs = require("fs");

// Ruta del archivo de citas
const rutaCitas = "./citas.json";

// Función para registrar una nueva cita
const registrar = (nombre, edad, tipo, color, enfermedad) => {
  // Validaciones básicas
  if (!nombre || !edad || !tipo || !color || !enfermedad) {
    console.log("⚠️ Error: Debes ingresar todos los campos requeridos.");
    console.log("Ejemplo: node index.js registrar Benito '2 años' perro blanco vomitos");
    return;
  }

  try {
    // Leer citas existentes (si el archivo está vacío, inicializa un arreglo)
    const citas = fs.existsSync(rutaCitas)
      ? JSON.parse(fs.readFileSync(rutaCitas, "utf8"))
      : [];

    // Crear nueva cita con fecha
    const nuevaCita = {
      id: citas.length + 1,
      nombre,
      edad,
      tipo,
      color,
      enfermedad,
      fechaRegistro: new Date().toLocaleString(),
    };

    // Agregar cita y guardar
    citas.push(nuevaCita);
    fs.writeFileSync(rutaCitas, JSON.stringify(citas, null, 2));

    console.log("✅ Cita registrada con éxito:");
    console.table([nuevaCita]);
  } catch (error) {
    console.error("❌ Error al registrar la cita:", error.message);
  }
};

// Función para leer todas las citas registradas
const leer = () => {
  try {
    if (!fs.existsSync(rutaCitas)) {
      console.log("⚠️ No existe el archivo de citas todavía.");
      return;
    }

    const citas = JSON.parse(fs.readFileSync(rutaCitas, "utf8"));

    if (citas.length === 0) {
      console.log("📭 No hay citas registradas aún.");
    } else {
      console.log("📋 Listado de citas registradas:");
      console.table(citas);
    }
  } catch (error) {
    console.error("❌ Error al leer las citas:", error.message);
  }
};

// Exportar funciones
module.exports = { registrar, leer };
