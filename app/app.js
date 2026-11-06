import express from 'express';
import path from 'path';
import baseRouter from './routes/base.js'; 
import mongoose from 'mongoose';
import session from 'express-session';
import messagesRouter from './routes/messages.js';
import registerRouter from './routes/register.js';
import loginRouter from './routes/login.js';
import chatsRouter from './routes/chats.js';
import chat from './models/chat.js';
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

//session middleware
const oneDay = 1000 * 60 * 60 * 24;
const sessionMiddleware = session({
  secret: "thisismysecrctekeyfhrgfgrfrty84fwir767",
  cookie: { maxAge: oneDay, secure: false },
  resave: false,
  saveUninitialized: false
});

app.use(sessionMiddleware);

// logged user o null
app.use((req, res, next) => {
  res.locals.userName = req.session.userName || null;
  next();
});
//Asociamos a http://localhost/base los comportamiento de las URLS, definidas en el archivo 'routes/base'
app.use('/base',baseRouter);

app.get('/', (req, res) => {
  res.redirect('/base/menu');
});

// Router de mensajes
app.use('/messages', messagesRouter);
app.use('/chats', chatsRouter);
app.use('/base', registerRouter);
app.use('/base', loginRouter);

// control por si falla algun controller
app.use(function(err, req, res, next) {
  console.log(err);
  res.send("Error: " + err.message);
});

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
io.engine.use(sessionMiddleware);

io.on("connection", (socket) => {
    console.log("Nuevo cliente conectado");

    const userName = socket.request.session.userName;

    socket.emit("connected", {
        msg: `Bienvenido ${userName}, te has conectado correctamente`
    });

    socket.on("joinRoom", async (chanelID) => {
      const room = await chat.findOne({ chanelID: chanelID, members: socket.request.session.userId });
      if (room){
        socket.join(chanelID);
      }
    });

    socket.on("sendMessage", (data) => {
      socket.to(data.chanelID).emit("newMessage");
    });
});

server.listen(3000, () => {
    console.log("Example app listening on port 3000!");
});

