import express from 'express';     // Importando Express
import router from './routes/index.js';

const app = express();


// Definir puerto
const port = process.env.PORT || 4000;

// Habilitar Pug
app.set('view engine', 'pug');

// Definir carpeta publica -> archivos estaticos
app.use(express.static('public'));

// Agregar router
app.use('/', router);


app.listen(port, () => {
    console.log(`El servidor esta funconando en el puerto ${port}`)
})