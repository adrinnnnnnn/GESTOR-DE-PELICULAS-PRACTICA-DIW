var express = require('express');
var router = express.Router();

const dataProvider = require('../services/dataProvider');

/* Página inicial */
router.get('/', function(req, res, next) {

  const movies = dataProvider.getAllMovies();
  res.render('index', { title: 'Inicio', movies: movies });
});

/* Página de login */
router.get('/login', function(req, res, next) {
  res.render('login', { title: 'Login' });
});

/* Página de contacto */
router.get('/contacto', function(req, res, next) {
  res.render('contact', { title: 'Contacto' });
});

module.exports = router;