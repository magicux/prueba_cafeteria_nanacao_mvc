const express = require("express");
const cafesRouter = require("./routes/cafes.routes");

const app = express();

// Middlewares
app.use(express.json());

// Routes
app.use("/cafes", cafesRouter);

// Fallback 404
app.use("*", (req, res) => {
  res.status(404).json({ message: "La ruta que intenta consultar no existe" });
});

module.exports = app;
