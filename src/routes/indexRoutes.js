import { Router } from "express";
import { cursosRouter } from "./cursosRoutes.js";
import { turmasRouter } from "./turmasRoutes.js";

export const router = Router();
router.use("/cursos", cursosRouter);
router.use("/turmas", turmasRouter);

export default router;