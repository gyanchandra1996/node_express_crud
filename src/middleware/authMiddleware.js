/**
 * Middleware: Protect routes — requires authenticated session
 */
const requireAuth = (req, res, next) => {
  if (req.session && req.session.user) return next();
  req.flash('error', 'Please log in to access this page.');
  res.redirect('/auth/login');
};

/**
 * Middleware: Redirect logged-in users away from auth pages
 */
const redirectIfAuth = (req, res, next) => {
  if (req.session && req.session.user) return res.redirect('/products');
  next();
};

module.exports = { requireAuth, redirectIfAuth };
