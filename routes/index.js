import express from 'express';     // Importando Express

const router = express.Router();

router.get('/', (req, res) => {
    res.render('InicioFormulario');
});

router.get('/ListadoReviews', (req, res) => {
    res.render('ListadoReviews');
})

export default router;