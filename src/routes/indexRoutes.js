import { Router } from "express";
import {cursosRouter} from "./cursosRoutes.js";

export const router = Router();
router.use("/cursos", cursosRouter);

export default router;