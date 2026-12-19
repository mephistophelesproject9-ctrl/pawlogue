const express = require('express');
const router = express.Router();
const Pet = require('../models/Pet');
const adoption = require('../controllers/adoptionController');
const { requireAuth, requireRole } = require('../middleware/auth');
router.get('/pets', (req, res) => res.json({ success: true, pets: Pet.all(req.query) }));
router.post('/pets/:id/adopt', requireAuth, adoption.create);
router.patch('/adoption-requests/:id/status', requireAuth, requireRole('shelter','admin'), adoption.updateStatus);
module.exports = router;
