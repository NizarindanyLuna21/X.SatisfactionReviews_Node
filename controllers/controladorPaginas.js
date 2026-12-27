import {Encuestas} from '../models/Encuestas.js'

const paginaInicio = async(req, res) => {

    // Consultar a la Base de datos
    const Encuesta = await Encuestas.findAll();
    console.log(Encuesta);
    
    res.render('InicioReviews', {
        pagina: ' Inicio - Reseñas',
        Encuesta,
    });
}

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