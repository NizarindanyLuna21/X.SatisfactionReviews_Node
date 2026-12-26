import express from 'express';     // Importando Express
import {paginaInicio, paginaFormulario} from '../controllers/controladorPaginas.js';

const router = express.Router();

router.get('/', paginaInicio);

router.get('/Formulario', paginaFormulario);

export default router;