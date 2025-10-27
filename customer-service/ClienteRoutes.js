import ClienteController from "./ClienteController.js";
import { Router } from "express";

const router = Router();

router.post("/", ClienteController.registrar);
router.get("/listar", ClienteController.listar);

export default router;