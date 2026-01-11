# 🐾 Veterinaria JS

Este proyecto es un desafío práctico de **Node.js** que consiste en crear una pequeña aplicación backend para registrar y visualizar las citas de atención de una veterinaria.
Fue desarrollado utilizando únicamente módulos nativos de Node (sin dependencias externas).

---

## 📦 Requisitos previos

Antes de ejecutar este proyecto, asegúrate de tener instalado:

- [Node.js](https://nodejs.org/) (versión LTS recomendada)
- Un editor de código, por ejemplo **Visual Studio Code**

Puedes verificar si Node está instalado con el siguiente comando:

```bash
node -v
```

---

## 🗂 Estructura del proyecto

```
/veterinaria-js
│
├── index.js          # Archivo principal: gestiona los comandos del usuario
├── operaciones.js    # Contiene las funciones registrar() y leer()
└── citas.json        # Archivo JSON que guarda las citas (inicia como [])
```

---

## 🚀 Ejecución del proyecto

### 1️⃣ Clona o crea la carpeta del proyecto

```bash
mkdir veterinaria-js
cd veterinaria-js
```

### 2️⃣ Crea los archivos según la estructura indicada

Asegúrate de que `citas.json` comience así:

```json
[]
```

### 3️⃣ Ejecuta la aplicación desde la terminal

#### Registrar una nueva cita:

```bash
node index.js registrar Benito "2 años" perro blanco vomitos
```

#### Leer todas las citas registradas:

```bash
node index.js leer
```

---

## 🧩 Descripción de funciones

### 📍 registrar(nombre, edad, tipo, color, enfermedad)

Agrega una nueva cita al archivo `citas.json`, validando que todos los campos estén completos.
Cada cita incluye un **ID** y la **fecha de registro** automática.

### 📍 leer()

Lee y muestra todas las citas almacenadas en formato de tabla.

---

## 🧠 Características mejoradas

✅ Validación de campos obligatorios
✅ ID y fecha automática por cita
✅ Manejo de errores con `try/catch`
✅ Muestra los datos con `console.table()`
✅ Compatible con versiones modernas de Node.js

---

## 📄 Ejemplo de uso

### Registrar:

```bash
node index.js registrar Luna "4 años" gata gris resfriado
```

Salida esperada:

```
✅ Cita registrada con éxito:
┌─────────┬──────┬────────┬──────┬───────┬───────────────┬──────────────────────────────┐
│ (index) │  id  │ nombre │ edad │ tipo  │    color      │         enfermedad           │
├─────────┼──────┼────────┼──────┼───────┼───────────────┼──────────────────────────────┤
│    0    │  1   │ 'Luna' │ '4 años' │ 'gata' │ 'gris' │ 'resfriado' │
└─────────┴──────┴────────┴──────┴───────┴───────────────┴──────────────────────────────┘
```

### Leer:

```bash
node index.js leer
```

Salida esperada:

```
📋 Listado de citas registradas:
┌─────────┬──────┬────────┬─────────┬────────┬───────────────┬──────────────────────────────┐
│ (index) │  id  │ nombre │ edad    │ tipo   │ color         │ enfermedad                  │
├─────────┼──────┼────────┼─────────┼────────┼───────────────┼──────────────────────────────┤
│    0    │  1   │ 'Luna' │ '4 años'│ 'gata' │ 'gris'        │ 'resfriado'                 │
└─────────┴──────┴────────┴─────────┴────────┴───────────────┴──────────────────────────────┘
```

---

## 🧾 Créditos

Proyecto desarrollado como parte del desafío **"Veterinaria JS"** de **Desafío Latam**.
Autor: **Leslie Figueroa**
