import express from 'express';     // Importando Express

const router = express.Router();

router.get('/', (req, res) => {
    res.send('Inicio - Formulario de Registro');
});

router.get('/ListadoReviews', (req, res) => {
    res.send('Listado de Reviews');
})

export default router;