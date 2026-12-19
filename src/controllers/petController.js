const Pet = require('../models/Pet');
const AdoptionRequest = require('../models/AdoptionRequest');

exports.home = (req, res) => res.render('index', { title: 'Find your new best friend', pets: Pet.all({}).slice(0, 3), counts: Pet.counts() });
exports.index = (req, res) => res.render('pets/index', { title: 'Find a companion', pets: Pet.all(req.query), filters: req.query });
exports.show = (req, res, next) => {
  const pet = Pet.findById(Number(req.params.id));
  if (!pet) return res.status(404).render('404', { title: 'Pet not found' });
  const existingRequest = req.user && req.user.role === 'adopter' ? AdoptionRequest.existsForPetAndAdopter(pet.id, req.user.id) : null;
  res.render('pets/show', { title: `${pet.name} - Meet your new friend`, pet, existingRequest });
};
exports.newForm = (req, res) => res.render('dashboard/pet-form', { title: 'Add a pet', pet: null, formAction: '/dashboard/pets' });
exports.create = (req, res, next) => {
  try {
    const data = validatePet(req.body);
    data.image = req.file ? `/uploads/${req.file.filename}` : (req.body.imageUrl || 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=900&auto=format&fit=crop&q=85');
    data.created_by = req.user.id;
    Pet.create(data);
    req.session.flash = { type: 'success', message: 'Pet profile created successfully.' };
    res.redirect('/dashboard/pets');
  } catch (err) { next(err); }
};
exports.editForm = (req, res) => {
  const pet = Pet.findById(Number(req.params.id));
  if (!Pet.canManage(pet, req.user)) return res.status(404).render('404', { title: 'Pet not found' });
  res.render('dashboard/pet-form', { title: `Edit ${pet.name}`, pet, formAction: `/dashboard/pets/${pet.id}/update` });
};
exports.update = (req, res, next) => {
  try {
    const pet = Pet.findById(Number(req.params.id));
    if (!Pet.canManage(pet, req.user)) return res.status(404).render('404', { title: 'Pet not found' });
    const data = validatePet(req.body);
    data.image = req.file ? `/uploads/${req.file.filename}` : (req.body.imageUrl || pet.image);
    Pet.update(pet.id, data);
    req.session.flash = { type: 'success', message: 'Pet profile updated.' };
    res.redirect('/dashboard/pets');
  } catch (err) { next(err); }
};
exports.remove = (req, res, next) => {
  try {
    const pet = Pet.findById(Number(req.params.id));
    if (!Pet.canManage(pet, req.user)) return res.status(404).render('404', { title: 'Pet not found' });
    Pet.delete(pet.id);
    req.session.flash = { type: 'success', message: 'Pet profile deleted.' };
    res.redirect('/dashboard/pets');
  } catch (err) { next(err); }
};
function validatePet(body) {
  const required = ['name','species','age','gender','location','description'];
  for (const field of required) if (!String(body[field] || '').trim()) throw Object.assign(new Error(`Please enter ${field.replace(/([A-Z])/g, ' $1')}.`), { status: 400 });
  if (!['Male','Female'].includes(body.gender)) throw Object.assign(new Error('Please choose a valid gender.'), { status: 400 });
  return {
    name: body.name.trim().slice(0, 60), species: body.species.trim().slice(0, 30),
    breed: (body.breed || 'Mixed breed').trim().slice(0, 60), age: body.age.trim().slice(0, 30),
    gender: body.gender, size: ['Small','Medium','Large'].includes(body.size) ? body.size : 'Medium',
    location: body.location.trim().slice(0, 100), description: body.description.trim().slice(0, 1200)
  };
}
