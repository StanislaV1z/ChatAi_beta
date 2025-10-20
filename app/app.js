var express = require('express');
const index = require('./routes/index');
const persona = require('./routes/persona');

//creamos una aplicación de tipo "express"
var app = express();
//Gestiona las peticiones HTTP para que los valores de fonularios se puedan acceder a traves de req.body
app.use(express.urlencoded({ extended: true }));

//Definimos el comportamiento de http://localhost/
app.get('/', function (req, res) {
  res.send('Hello World!');
});

//Asociamos a http://localhost/persona los comportamiento de las URLS, definidas en el archivo 'routes/persona'
app.use('/persona',persona);


//Hacemos que nuestra aplciación escuche a traves del puerto 3000
app.listen(3000, function () {
  console.log('Example app listening on port 3000!');
});