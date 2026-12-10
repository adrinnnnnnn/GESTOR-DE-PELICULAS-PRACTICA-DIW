var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
const session = require('express-session');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');

var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// Sesiones: guardan qué usuario ha iniciado sesión
app.use(session({
  secret: process.env.SESSION_SECRET || 'secreto-de-desarrollo',
  resave: false,
  saveUninitialized: false
}));

// Deja el usuario de la sesión disponible en todas las vistas (para el menú)
app.use(function(req, res, next) {
  res.locals.user = req.session.user;
  next();
});

app.use('/', indexRouter);
app.use('/users', usersRouter);

// Página no encontrada: se pasa al manejador de errores con el código 404
app.use(function(req, res, next) {
  next(createError(404));
});

// Manejador de errores: muestra la página de error con la cabecera y el menú
app.use(function(err, req, res, next) {
  const status = err.status || 500;

  // Los errores del servidor se muestran en la terminal para poder revisarlos
  if (status === 500) {
    console.error(err);
  }

  res.status(status);
  res.render('error', {
    title: status === 404 ? 'Página no encontrada' : 'Error',
    status: status
  });
});

module.exports = app;