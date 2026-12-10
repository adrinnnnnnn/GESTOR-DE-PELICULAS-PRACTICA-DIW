// Middleware que protege las rutas privadas.
// Si no hay un usuario guardado en la sesión, se redirige al login.
function requireLogin(req, res, next) {
  if (!req.session.user) {
    return res.redirect('/login');
  }
  next();
}

module.exports = requireLogin;