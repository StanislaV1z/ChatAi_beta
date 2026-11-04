import express from 'express';
import path from 'path';
import baseRouter from './routes/base.js'; 
import mongoose from 'mongoose';
import messagesRouter from './routes/messages.js';
import registerRouter from './routes/register.js';
import loginRouter from './routes/login.js';
import { createServer } from 'http';
import { Server } from 'socket.io';

//creamos una aplicación de tipo "express"
var app = express();

// сonfiguración ejs
app.set('view engine', 'ejs');
app.set('views', path.resolve('views'));

//Gestiona las peticiones HTTP para que los valores de fonularios se puedan acceder a traves de req.body
app.use(express.urlencoded({ extended: true }));
//Acceso a la carpeta public directamente desde el navegador
app.use(express.json());
app.use(express.static('public'));


//Asociamos a http://localhost/base los comportamiento de las URLS, definidas en el archivo 'routes/base'
app.use('/base',baseRouter);

// Router de mensajes
app.use('/messages', messagesRouter);

app.use('/base', registerRouter);
app.use('/base', loginRouter);




//Hacemos que nuestra aplciación escuche a traves del puerto 3000
mongoose.connect(
  `mongodb://admin:admin123@mongo:27017/chatai?authSource=admin`,
  { useCreateIndex: true, useUnifiedTopology: true, useNewUrlParser: true },
  (err, res) => {
    if (err) console.log(`ERROR: connecting to Database.  ${err}`);
    else console.log(`Database Online`);
  }
);

const server = createServer(app);
const io = new Server(server);

io.on("connection", (socket) => {
    console.log("Nuevo cliente conectado");

    const userName = socket.request.session.userName;

    socket.emit("connected", {
        msg: `Bienvenido ${userName}, te has conectado correctamente`
    });

});

server.listen(3000, () => {
    console.log("Example app listening on port 3000!");
});