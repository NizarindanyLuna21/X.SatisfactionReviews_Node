import { Encuestas } from '../models/Encuestas.js';
import validator from 'validator';

const guardarReviews = async (req, res) => {
    const body = req.body ?? {};
    const nombre = String(body.nombre ?? '').trim();
    const correo = String(body.correo ?? '').trim();
    const calificacion = String(body.calificacion ?? '').trim();
    const comentarios = String(body.comentarios ?? '').trim();

    const errores = [];

    if (!nombre) {
        errores.push({ campo: 'nombre', mensaje: 'El Nombre esta vacio' });
    } else if (nombre.length > 255) {
        errores.push({ campo: 'nombre', mensaje: 'No superar los 255 caracteres' });
    }

    if (!correo) {
        errores.push({ campo: 'correo', mensaje: 'El Correo esta vacio' });
    } else if (correo.length > 255) {
        errores.push({ campo: 'correo', mensaje: 'El correo no puede superar 255 caracteres' });
    } else if (!validator.isEmail(correo)) {
        errores.push({ campo: 'correo', mensaje: 'Ingresa un correo electronico valido' });
    }

    const calificacionNum = Number(calificacion);
    if (!calificacion) {
        errores.push({ campo: 'calificacion', mensaje: 'Su calificacion esta vacia' });
    } else if (!Number.isInteger(calificacionNum) || calificacionNum < 1 || calificacionNum > 5) {
        errores.push({ campo: 'calificacion', mensaje: 'La calificacion debe ser de 1 a 5 estrellas' });
    }

    if (comentarios.length > 500) {
        errores.push({ campo: 'comentarios', mensaje: 'El comentario no puede superar 500 caracteres' });
    }

    if (errores.length > 0) {
        return res.render('Formulario', {
            pagina: ' Calificar Servicio',
            errores,
            datos: { nombre, correo, calificacion, comentarios }
        });
    }

    try {
        await Encuestas.create({
            nombre,
            correo: correo.toLowerCase(),
            calificacion: calificacionNum,
            comentarios: comentarios || null
        });

        return res.redirect('/?registrada=1');
    } catch (error) {
        console.log(error);
        return res.render('Formulario', {
            pagina: ' Calificar Servicio',
            errores: [{ campo: 'general', mensaje: 'Error al guardar la reseña' }],
            datos: { nombre, correo, calificacion, comentarios }
        });
    }
};

export {
    guardarReviews
};