import express from 'express';     // Importando Express
import router from './routes/index.js';
import db from './config/db.js'

const app = express();


// Conectar base de datos
db.authenticate()       // Autenticar la bd
    .then(() => console.log('Base de Datos Conectada'))
    .catch( error => console.log(error))


// Definir puerto
const port = process.env.PORT || 4000;

// Habilitar Pug
app.set('view engine', 'pug');

// Definir carpeta publica -> archivos estaticos
app.use(express.static('public'));

// Leer datos del formulario
app.use(express.urlencoded({extended: true}));

// Agregar router
app.use('/', router);

app.listen(port, () => {
    console.log(`El servidor esta funconando en el puerto ${port}`)
})