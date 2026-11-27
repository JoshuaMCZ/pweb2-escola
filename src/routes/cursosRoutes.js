import {Router} from 'express';

import { CursosRepository } from "../repositories/cursosRepository.js";
import { CursosService } from "../services/cursosService.js";
import { CursosController } from "../controller/cursosController.js";

import { validarCurso } from '../middlewares/validacao.middleware.js';

const repository = new CursosRepository();
const service = new CursosService(repository);
const controller = new CursosController(service);

const router = Router();

router.get('/', controller.listarCursos)
router.get('/:id', controller.buscaPorID)
router.post('/', validarCurso, controller.criarCurso)
router.put('/:id', validarCurso, controller.atualizarCurso)

export {router as cursosRouter};