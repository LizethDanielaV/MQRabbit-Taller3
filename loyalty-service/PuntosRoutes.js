import PuntosController from "./PuntosController.js";
import { Router } from "express";

const router = Router();

router.post("/", PuntosController.registrar);
router.get("/listar", PuntosController.listar);

export default router;