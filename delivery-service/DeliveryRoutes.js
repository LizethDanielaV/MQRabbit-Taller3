import DeliveryController from "./DeliveryController.js";
import { Router } from "express";

const router = Router();

router.get("/:DNI", DeliveryController.buscarPorId);

export default router;