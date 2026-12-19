const express = require('express');
const router = express.Router();
const auth = require('../controllers/authController');
const pets = require('../controllers/petController');
const dashboard = require('../controllers/dashboardController');
const { requireAuth, requireRole } = require('../middleware/auth');
const upload = require('../utils/upload');

router.get('/', pets.home);
router.get('/pets', pets.index);
router.get('/pets/:id', pets.show);
router.get('/login', auth.loginPage);
router.post('/login', auth.login);
router.get('/register', auth.registerPage);
router.post('/register', auth.register);
router.post('/logout', requireAuth, auth.logout);
router.get('/about', (req,res) => res.render('about', { title: 'Our mission' }));
router.get('/dashboard', requireAuth, (req, res, next) => {
  if (req.user.role === 'adopter') return res.redirect('/dashboard/requests');
  return dashboard.index(req, res, next);
});
router.get('/dashboard/pets', requireAuth, requireRole('shelter','admin'), dashboard.pets);
router.get('/dashboard/pets/new', requireAuth, requireRole('shelter','admin'), pets.newForm);
router.post('/dashboard/pets', requireAuth, requireRole('shelter','admin'), upload.single('petImage'), pets.create);
router.get('/dashboard/pets/:id/edit', requireAuth, requireRole('shelter','admin'), pets.editForm);
router.post('/dashboard/pets/:id/update', requireAuth, requireRole('shelter','admin'), upload.single('petImage'), pets.update);
router.post('/dashboard/pets/:id/delete', requireAuth, requireRole('shelter','admin'), pets.remove);
router.get('/dashboard/requests', requireAuth, dashboard.requests);
module.exports = router;
