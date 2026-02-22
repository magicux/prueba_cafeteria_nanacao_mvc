const { Router } = require("express");
const cafesController = require("../controllers/cafes.controller");

const router = Router();

router.get("/", cafesController.getAll);
router.get("/:id", cafesController.getById);
router.post("/", cafesController.create);
router.put("/:id", cafesController.update);
router.delete("/:id", cafesController.remove);

module.exports = router;
