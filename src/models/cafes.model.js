const path = require("path");
const fs = require("fs");

/**
 * Modelo simple en memoria.
 * - Carga cafés desde un JSON al iniciar
 * - Permite CRUD sobre el arreglo en memoria
 * - Expone reset() para facilitar testing (volver al estado inicial)
 */

const dataPath = path.join(__dirname, "..", "data", "cafes.json");

function readSeed() {
  const raw = fs.readFileSync(dataPath, "utf-8");
  return JSON.parse(raw);
}

let cafes = readSeed();
const seed = readSeed(); // copia base para reset

function getAll() {
  return cafes;
}

function getById(id) {
  return cafes.find((c) => String(c.id) === String(id));
}

function existsById(id) {
  return cafes.some((c) => String(c.id) === String(id));
}

function create(cafe) {
  cafes.push(cafe);
  return cafes;
}

function update(id, cafe) {
  const index = cafes.findIndex((c) => String(c.id) === String(id));
  if (index < 0) return null;
  cafes[index] = cafe;
  return cafes;
}

function remove(id) {
  const index = cafes.findIndex((c) => String(c.id) === String(id));
  if (index < 0) return null;
  cafes.splice(index, 1);
  return cafes;
}

// util para tests: restaurar estado inicial
function reset() {
  cafes = JSON.parse(JSON.stringify(seed));
  return cafes;
}

module.exports = {
  getAll,
  getById,
  existsById,
  create,
  update,
  remove,
  reset,
};
