const cafesModel = require("../models/cafes.model");

// GET /cafes
function getAll(req, res) {
  const cafes = cafesModel.getAll();
  return res.status(200).json(cafes);
}

// GET /cafes/:id
function getById(req, res) {
  const { id } = req.params;
  const cafe = cafesModel.getById(id);
  if (!cafe) {
    return res.status(404).json({ message: "No se encontró ningún cafe con ese id" });
  }
  return res.status(200).json(cafe);
}

// POST /cafes
function create(req, res) {
  const cafe = req.body;
  const { id } = cafe || {};

  if (id === undefined || id === null) {
    return res.status(400).json({ message: "El café debe incluir un id" });
  }

  const exists = cafesModel.existsById(id);
  if (exists) {
    return res.status(400).json({ message: "Ya existe un cafe con ese id" });
  }

  const cafes = cafesModel.create(cafe);
  return res.status(201).json(cafes);
}

// PUT /cafes/:id
function update(req, res) {
  const { id } = req.params;
  const cafe = req.body;

  // Requisito del desafío: si id parámetro !== id payload => 400
  if (!cafe || String(id) !== String(cafe.id)) {
    return res.status(400).json({
      message: "El id del parámetro no coincide con el id del café recibido",
    });
  }

  const updated = cafesModel.update(id, cafe);
  if (!updated) {
    return res.status(404).json({ message: "No se encontró ningún café con ese id" });
  }

  return res.status(200).json(updated);
}

// DELETE /cafes/:id (requiere Authorization header)
function remove(req, res) {
  const token = req.header("Authorization");
  if (!token) {
    return res.status(400).json({ message: "No recibió ningún token en las cabeceras" });
  }

  const { id } = req.params;
  const removed = cafesModel.remove(id);

  if (!removed) {
    return res.status(404).json({ message: "No se encontró ningún cafe con ese id" });
  }

  return res.status(200).json(removed);
}

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove,
};
