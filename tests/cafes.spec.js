const request = require("supertest");
const app = require("../src/app");
const cafesModel = require("../src/models/cafes.model");

describe("Cafetería Nanacao API - Tests requeridos", () => {
  beforeEach(() => {
    // Reinicia el arreglo en memoria antes de cada prueba (evita contaminación entre tests)
    cafesModel.reset();
  });

  test("GET /cafes devuelve status 200 y un arreglo con al menos 1 objeto", async () => {
    const res = await request(app).get("/cafes");

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
    expect(typeof res.body[0]).toBe("object");
  });

  test("DELETE /cafes/:id devuelve 404 al intentar eliminar un café con id inexistente", async () => {
    const res = await request(app)
      .delete("/cafes/999999")
      .set("Authorization", "fake-jwt-token");

    expect(res.statusCode).toBe(404);
  });

  test("POST /cafes agrega un nuevo café y devuelve status 201", async () => {
    const newCafe = {
      id: "999",
      nombre: "Café Test",
    };

    const res = await request(app).post("/cafes").send(newCafe);

    expect(res.statusCode).toBe(201);
    expect(Array.isArray(res.body)).toBe(true);
    // Verifica que el café se encuentre en la respuesta
    expect(res.body.some((c) => String(c.id) === String(newCafe.id))).toBe(true);
  });

  test("PUT /cafes/:id devuelve 400 si id parámetro es distinto al id del payload", async () => {
    const payload = { id: "1", nombre: "Café Actualizado" };

    const res = await request(app).put("/cafes/2").send(payload);

    expect(res.statusCode).toBe(400);
  });
});
