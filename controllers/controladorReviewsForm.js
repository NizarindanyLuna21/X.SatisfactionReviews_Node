
const guardarReviews = async (req, res) => {

    const body = req.body ?? {};
    const nombre = String(body.nombre ?? '').trim();
    const correo = String(body.correo ?? '').trim();
    const calificacion = String(body.calificacion ?? '').trim();
    const comentarios = String(body.comentarios ?? '').trim();

    const errores = [];

    if (!nombre) errores.push({ mensaje: 'El Nombre esta vacio' });
    if (!correo) errores.push({ mensaje: 'El Correo esta vacio' });
    if (!calificacion) errores.push({ mensaje: 'Su calificacion esta vacia' });
    if (!comentarios) errores.push({ mensaje: 'El comentario esta vacio' });

    if (errores.length > 0) {

        // Mostrar errores en vista
        return res.render('Formulario', {
            pagina: ' Calificar Servicio',
            errores,
            datos: { nombre, correo, calificacion, comentarios }
        });
        
    }

}

export {
    guardarReviews
}