//archivo principal del servidor 
//configurar express
const express = require('express');
const cors = require('cors');//permitir conectar el frontend
const helmet = require('helmet');//seguridad proteger

//inicializamos la app
const app = express();

//rutas
const routes = require('./routes');
app.use('/api',routes);

//middleware para leer json(APIS)
app.use(express.json());
app.use(cors());//seguridad basica
app.use(helmet());//seguridad

//ruta de prueba
app.get('/', (req,res)=> {
    res.send("API funcionando");
});

//para usar en el server.js
module.exports = app;