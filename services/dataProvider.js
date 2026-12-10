// Módulo que se encarga de leer los datos de los archivos JSON.
// Es el único sitio de la aplicación que accede a los datos.
const movies = require('../data/movies.json');
const users = require('../data/users.json');

// Devuelve todas las películas
function getAllMovies() {
  return movies;
}

// Busca una película por su id. Si no existe, devuelve null
function getMovieById(id) {
  for (const movie of movies) {

    if (movie.id === Number(id)) {
      return movie;
    }
  }
  return null;
}

// Comprueba el usuario y la contraseña.
// Si son correctos devuelve el usuario (sin la contraseña); si no, null
function validateUser(username, password) {
  for (const user of users) {
    if (user.username === username && user.password === password) {
      return { username: user.username };
    }
  }
  return null;
}

// Devuelve las copias de un usuario, cada una con los datos de su película
function getCopiesByUser(username) {
  const copies = [];

  for (const user of users) {
    if (user.username === username) {
      for (const copy of user.copies) {
        copies.push({
          status: copy.status,
          format: copy.format,
          movie: getMovieById(copy.id_movie)
        });
      }
    }
  }

  return copies;
}

// Devuelve las copias que tiene un usuario de una película concreta
function getUserCopiesOfMovie(username, movieId) {
  const result = [];

  for (const copy of getCopiesByUser(username)) {
    if (copy.movie.id === Number(movieId)) {
      result.push(copy);
    }
  }

  return result;
}

module.exports = {
  getAllMovies,
  getMovieById,
  validateUser,
  getCopiesByUser,
  getUserCopiesOfMovie
};