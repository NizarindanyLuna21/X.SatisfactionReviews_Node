import express from 'express';     // Importando Express

const app = express();


// Definir puerto
const port = process.env.PORT || 4000;

app.get('/', (req, res) => {
    res.send('Inicio - Formulario de Registro');
});

app.get('/ListadoReviews', (req, res) => {
    res.send('Listado de Reviews');
})

app.listen(port, () => {
    console.log(`El servidor esta funconando en el puerto ${port}`)
})