const User = require('../models/User');
function attachUser(req, res, next) {
  res.locals.currentUser = null;
  if (req.session.userId) {
    const user = User.findById(req.session.userId);
    if (user) { req.user = user; res.locals.currentUser = user; }
    else delete req.session.userId;
  }
  next();
}
function requireAuth(req, res, next) {
  if (!req.user) {
    if (req.originalUrl.startsWith('/api/')) return res.status(401).json({ success: false, message: 'Please sign in to continue.' });
    req.session.flash = { type: 'info', message: 'Please sign in to access that page.' };
    return res.redirect('/login');
  }
  next();
}
function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      if (req.originalUrl.startsWith('/api/')) return res.status(403).json({ success: false, message: 'You do not have permission to do that.' });
      req.session.flash = { type: 'error', message: 'You do not have permission to access that page.' };
      return res.redirect(req.user ? '/dashboard' : '/login');
    }
    next();
  };
}
module.exports = { attachUser, requireAuth, requireRole };
