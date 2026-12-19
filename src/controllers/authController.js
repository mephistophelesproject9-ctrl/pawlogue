const bcrypt = require('bcryptjs');
const User = require('../models/User');

exports.loginPage = (req, res) => res.render('auth/login', { title: 'Welcome back' });
exports.registerPage = (req, res) => res.render('auth/register', { title: 'Create account' });
exports.register = (req, res, next) => {
  try {
    const { name, email, password, confirmPassword } = req.body;
    if (!name || !email || !password) throw Object.assign(new Error('Please complete all required fields.'), { status: 400 });
    if (password.length < 8) throw Object.assign(new Error('Password must contain at least 8 characters.'), { status: 400 });
    if (password !== confirmPassword) throw Object.assign(new Error('Passwords do not match.'), { status: 400 });
    if (User.findByEmail(email)) throw Object.assign(new Error('An account with this email already exists.'), { status: 409 });
    const user = User.create({ name, email, passwordHash: bcrypt.hashSync(password, 12), role: 'adopter' });
    req.session.regenerate((err) => {
      if (err) return next(err);
      req.session.userId = user.id;
      req.session.flash = { type: 'success', message: `Welcome to the community, ${user.name}!` };
      res.redirect('/dashboard/requests');
    });
  } catch (err) { next(err); }
};
exports.login = (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = User.findByEmail(email || '');
    if (!user || !bcrypt.compareSync(password || '', user.password_hash)) {
      throw Object.assign(new Error('Email or password is incorrect.'), { status: 401 });
    }
    req.session.regenerate((err) => {
      if (err) return next(err);
      req.session.userId = user.id;
      req.session.flash = { type: 'success', message: `Welcome back, ${user.name}.` };
      res.redirect(user.role === 'adopter' ? '/dashboard/requests' : '/dashboard');
    });
  } catch (err) { next(err); }
};
exports.logout = (req, res, next) => req.session.destroy(err => {
  if (err) return next(err);
  res.clearCookie('connect.sid');
  res.redirect('/');
});
