import {Router} from 'express';
import { validarCurso } from '../middlewares/validacao.middleware.js';
import {listarCursos, buscaPorID, criarCurso, atualizarCurso} from "../controller/cursosController.js"

const router = Router();

router.get('/', listarCursos)
router.get('/:id', buscaPorID)
router.post('/', validarCurso, criarCurso)
router.put('/:id', validarCurso, atualizarCurso)

export {router as cursosRouter};