const express = require("express");
const filmeController = require("../controllers/filmeController");

const router = express.Router();

// Rotas específicas antes da rota com parâmetro de ID.
router.get("/filtro/filme", filmeController.filtrar);
router.get("/filme", filmeController.listar);
router.get("/filme/:id", filmeController.buscarPorId);

module.exports = router;
