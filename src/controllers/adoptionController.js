const Pet = require('../models/Pet');
const AdoptionRequest = require('../models/AdoptionRequest');

exports.create = (req, res, next) => {
  try {
    const pet = Pet.findById(Number(req.params.id));
    if (!pet || pet.status !== 'available') return res.status(404).json({ success: false, message: 'This pet is no longer available.' });
    if (req.user.role !== 'adopter') return res.status(403).json({ success: false, message: 'Only adopter accounts can send adoption requests.' });
    if (pet.created_by === req.user.id) return res.status(400).json({ success: false, message: 'You cannot apply to adopt a pet listed by your own account.' });
    if (AdoptionRequest.existsForPetAndAdopter(pet.id, req.user.id)) return res.status(409).json({ success: false, message: 'You have already sent a request for this pet.' });
    const message = String(req.body.message || '').trim();
    if (message.length < 15) return res.status(400).json({ success: false, message: 'Please tell the shelter a little about the home you can offer (at least 15 characters).' });
    AdoptionRequest.create({ petId: pet.id, adopterId: req.user.id, message });
    res.status(201).json({ success: true, message: 'Your adoption request has been sent. The shelter will review it soon.' });
  } catch (err) { next(err); }
};
exports.updateStatus = (req, res) => {
  const request = AdoptionRequest.findById(Number(req.params.id));
  const status = req.body.status;
  if (!request) return res.status(404).json({ success: false, message: 'Request not found.' });
  if (req.user.role !== 'admin' && (req.user.role !== 'shelter' || request.shelter_id !== req.user.id)) {
    return res.status(403).json({ success: false, message: 'You cannot manage this request.' });
  }
  if (!['approved','rejected','pending'].includes(status)) return res.status(400).json({ success: false, message: 'Invalid request status.' });
  if (request.status !== 'pending') return res.status(409).json({ success: false, message: 'This request has already been reviewed.' });
  const updated = AdoptionRequest.updateStatus(request.id, status);
  res.json({ success: true, message: `Request ${status}.`, status: updated.status });
};
