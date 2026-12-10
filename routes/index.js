var express = require('express');
var router = express.Router();
// Módulo que da acceso a los datos
const dataProvider = require('../services/dataProvider');
// Middleware que exige haber iniciado sesión
const requireLogin = require('../middlewares/auth');

// Texto en español de cada estado de las copias
const statusNames = {
  fine: 'Buen estado',
  damaged: 'Dañada',
  lost: 'Perdida'
};


/* Página inicial */
router.get('/', function(req, res, next) {
  // Se piden las películas y se pasan a la vista
  const movies = dataProvider.getAllMovies();
  res.render('index', { title: 'Inicio', movies: movies });
});

/* Página de login */
router.get('/login', function(req, res, next) {
  res.render('login', { title: 'Login', error: null, usuario: '' });
});

/* Envío del formulario de login */
router.post('/login', function(req, res, next) {
  // Se comprueban los datos con los usuarios de users.json
  const user = dataProvider.validateUser(req.body.usuario, req.body.password);

  // Si no coinciden, se vuelve a mostrar el login con un mensaje de error
  if (user === null) {
    return res.status(401).render('login', {
      title: 'Login',
      error: 'Usuario o contraseña incorrectos.',
      usuario: req.body.usuario
    });
  }

  // Si coinciden, se guarda el usuario en la sesión
  req.session.user = user;
  res.redirect('/copias');
});

/* Página de contacto */
router.get('/contacto', function(req, res, next) {
  res.render('contact', { title: 'Contacto' });
});

/* Mis copias (solo con sesión iniciada) */
router.get('/copias', requireLogin, function(req, res, next) {
  // Solo se piden las copias del usuario de la sesión
  const username = req.session.user.username;
  const copies = dataProvider.getCopiesByUser(username);

  res.render('copies', {
    title: 'Mis copias',
    username: username,
    copies: copies,
    statusNames: statusNames
  });
});

module.exports = router;

