SatisfactionReviewsNode - Encuesta de satisfaccion y resenas

Aplicacion web desarrollada con Node.js, Express, Pug, Sequelize y MySQL para registrar calificaciones de servicio (1 a 5 estrellas). Cuenta con validaciones en el backend, mensajes de error por campo y listado de resenas ordenado de la mas reciente a la mas antigua (created_at DESC).

--------------------------------------------------
TECNOLOGIAS USADAS Y SUS VERSIONES
--------------------------------------------------

- Node.js: v26.15.1
- Express: ^5.3.0
- mysql2: ^3.27.0
- Pug: ^3.0.4
- Sequelize: ^6.37.8
- validator: ^13.15.35
- nodemon (desarrollo): ^3.1.14
- MySQL: MySQL Community Server - GPL 26.7.0 (localhost:3306)

--------------------------------------------------
ESTRUCTURA DEL PROYECTO
--------------------------------------------------

SatisfactionReviewsNode/
  config/
    db.js
  controllers/
    controladorPaginas.js
    controladorReviewsForm.js
  models/
    Encuestas.js
  public/
    css/
      bootstrap.css
      styles.css
    img/
  routes/
    index.js
  views/
    layouts/
      footer.pug
      header.pug
      index.pug
    Formulario.pug
    InicioReviews.pug
  index.js
  package.json
  README.md

--------------------------------------------------
INSTALACION Y EJECUCION DESDE CERO
--------------------------------------------------

1. Clonar el repositorio y entrar a la carpeta:
   git clone https://github.com/NizarindanyLuna21/X.SatisfactionReviews_Node.git
   cd X.SatisfactionReviews_Node

2. Instalar las dependencias:
   npm install

3. Crear la base de datos y la tabla en MySQL:
   - Asegúrate de tener MySQL Community Server corriendo en localhost:3306.
   - El script database/schema.sql ya incluye CREATE DATABASE IF NOT EXISTS rateflow y USE rateflow, por lo que no necesitas crear la base manualmente si ejecutas el archivo completo.
   - Ejecuta database/schema.sql para crear la tabla encuestas_satisfaccion con las columnas: id, nombre, correo, calificacion (restringida entre 1 y 5), comentarios, created_at (con CURRENT_TIMESTAMP por defecto) y codigo_kiwi (con valor por defecto KW-2027).

   - Ejemplo por terminal:
     mysql -u root -p < database/schema.sql

4. Configurar la conexion a la base de datos:
   - Copia el archivo .env.example a .env y coloca tus credenciales (DB_HOST, DB_PORT, DB_NAME=rateflow, DB_USER, DB_PASSWORD).
   - No subas el archivo .env real a GitHub.
   - Verifica que config/db.js coincida con tu usuario, contrasena y la base de datos rateflow.

5. Ejecutar el servidor en modo desarrollo:
   npm run dev

6. Abrir en el navegador:
   - Inicio / Listado de resenas: http://localhost:3000/
   - Formulario de calificacion: http://localhost:3000/formulario (o la ruta que tengas definida en routes/index.js)

--------------------------------------------------
CAPTURAS DE PANTALLA
--------------------------------------------------

- Formulario inicial (5 estrellas por defecto):
  ![](public/img/FormularioInicial.png)

- Formulario con errores de validacion por campo:
  ![](public/img/Formulario_ErroresValidacion.png)
  ![](public/img/Formulario_ValidacionCorreo.png)

- Listado de resenas y mensaje de confirmacion tras guardar (?registrada=1):
  ![](public/img/ListaReviews.png)

--------------------------------------------------
MIS NOTAS
--------------------------------------------------

1. En que archivos o carpetas estan el Modelo, la Vista y el Controlador de tu proyecto?
    - Modelo: Se encuentra en models/Encuestas.js
    - Vista: Se encuentran en views/InicioReviews.pug y views/Formulario.pug. Estos estan apoyados por las secciones en views/layouts/. 
    - Controlador: Se encuentran en controllers/controladorPaginas.js y controllers/controladorReviewsForm.js 

2. Por que es importante validar en el backend aunque ya se valide en el frontend?
    Es importante porque las validaciones del lado del usuario son inseguras y faciles de saltar.
    En cambio, al validar en el backend empleamos nuestras propias reglas y obtenemos una base de
    datos mas limpia.

3. Que parte te costo mas trabajo y como la resolviste?
    Me costó un poco hacer que la página de inicio mostrara las reseñas más nuevas primero y que las alertas salieran en el tiempo correcto. Primero tenía el order fuera del findAll() y tuve que asegurarme de usar el nombre exacto de la columna (created_at) con timestamps: false en el modelo. También tuve que acomodar los controladores para que regresaran el mensaje de éxito (/?registrada=1) y los errores de cada campo hacia Pug.

4. Que herramientas de IA usaste y para que?
    Utilice una asistente de IA para pulir y revisar los detalles de validacion, como tambien para 
    algunos otros errores en terminal y sintaxis en Sequelize/Pug. Ademas me apoyo, en la estructura 
    de este README.md


--------------------------------------------------
AUTOR
Nizarindany Luna 