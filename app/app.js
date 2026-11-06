import express from 'express';
import path from 'path';
import baseRouter from './routes/base.js'; 
import mongoose from 'mongoose';
import MongoStore from 'connect-mongo';
import session from 'express-session';
import messagesRouter from './routes/messages.js';
import registerRouter from './routes/register.js';
import loginRouter from './routes/login.js';
import { createServer } from 'http';
import { Server } from 'socket.io';

//creamos una aplicación de tipo "express"
var app = express();

const MONGO_URI = 'mongodb://admin:admin123@mongo:27017/chatai?authSource=admin';

// сonfiguración ejs
app.set('view engine', 'ejs');
app.set('views', path.resolve('views'));

//Gestiona las peticiones HTTP para que los valores de fonularios se puedan acceder a traves de req.body
app.use(express.urlencoded({ extended: true }));
//Acceso a la carpeta public directamente desde el navegador
app.use(express.json());
app.use(express.static('public'));

//Hacemos que nuestra aplciación escuche a traves del puerto 3000
mongoose.connect(MONGO_URI)
  .then(() => console.log('Database Online MongoDB'))
  .catch((err) => console.error('ERROR connecting to Database:', err));

//session middleware
const oneDay = 1000 * 60 * 60 * 24;
const sessionMiddleware = session({
  secret: "thisismysecrctekeyfhrgfgrfrty84fwir767",
  resave: false,
  saveUninitialized: false,
  cookie: { 
    maxAge: oneDay, 
    secure: false 
  },
  store: MongoStore.create({
    mongoUrl: MONGO_URI,
    collectionName: 'sessions',
    ttl: oneDay
  })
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
app.use('/base', registerRouter);
app.use('/base', loginRouter);

app.use('/messages', messagesRouter);


const server = createServer(app);
const io = new Server(server);
io.engine.use(sessionMiddleware);

io.on("connection", (socket) => {
    console.log("Nuevo cliente conectado");

    const userName = socket.request.session.userName;

    socket.emit("connected", {
        msg: `Bienvenido ${userName}, te has conectado correctamente`
    });

    socket.on("sendMessage", (data) => {
      console.log(data);
    });
});

server.listen(3000, () => {
    console.log("Example app listening on port 3000!");
});