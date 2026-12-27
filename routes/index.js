import express from 'express';     // Importando Express
import {paginaInicio, paginaFormulario} from '../controllers/controladorPaginas.js';
import {guardarReviews} from '../controllers/controladorReviewsForm.js'

const router = express.Router();

router.get('/', paginaInicio);

router.get('/Formulario', paginaFormulario);
router.post('/Formulario', guardarReviews);

export default router;