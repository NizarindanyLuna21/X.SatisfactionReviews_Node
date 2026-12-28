import {Encuestas} from '../models/Encuestas.js'

const paginaInicio = async(req, res) => {

    // Consultar a la Base de datos
    try {
        const Encuesta = await Encuestas.findAll({
            order: [['created_at', 'DESC']]
    });

    const registrada = req.query.registrada === '1';
    
    return res.render('InicioReviews', {
        pagina: ' Inicio - Reseñas',
        Encuesta,
        registrada
    });
    
    } catch (error) {
        console.log(error);
        return res.render('InicioReviews', {
            pagina: ' Inicio - Reseñas',
            Encuesta: [],
            registrada: false
        });
    }
};

const paginaFormulario = (req, res) => {
    res.render('Formulario', {
        pagina: ' Calificar Servicio',
        errores: [],
        datos: {}
    });
};

export {
    paginaInicio,
    paginaFormulario
}