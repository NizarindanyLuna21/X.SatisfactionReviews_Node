import express from 'express';     // Importando Express

const router = express.Router();

router.get('/', (req, res) => {
    res.render('InicioReviews', {
        pagina: ' Inicio - Reseñas'
    });
});

router.get('/Formulario', (req, res) => {
    res.render('Formulario', {
        pagina: ' Calificar Servicio'
    });
})

export default router;