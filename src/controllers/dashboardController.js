const Pet = require('../models/Pet');
const AdoptionRequest = require('../models/AdoptionRequest');
exports.index = (req, res) => res.render('dashboard/index', {
  title: 'Your dashboard', counts: Pet.counts(), pets: Pet.allForManager(req.user).slice(0, 5),
  requests: req.user.role === 'adopter' ? AdoptionRequest.forAdopter(req.user.id).slice(0, 5) : AdoptionRequest.forManager(req.user).slice(0, 5)
});
exports.pets = (req, res) => res.render('dashboard/pets', { title: 'Manage pet profiles', pets: Pet.allForManager(req.user) });
exports.requests = (req, res) => res.render('dashboard/requests', {
  title: 'Adoption requests', requests: req.user.role === 'adopter' ? AdoptionRequest.forAdopter(req.user.id) : AdoptionRequest.forManager(req.user)
});
