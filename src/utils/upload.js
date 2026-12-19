const multer = require('multer');
const path = require('path');
const crypto = require('crypto');
const fs = require('fs');
const uploadDir = path.join(__dirname, '../../uploads');
fs.mkdirSync(uploadDir, { recursive: true });
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadDir),
  filename: (_req, file, cb) => cb(null, `${Date.now()}-${crypto.randomBytes(5).toString('hex')}${path.extname(file.originalname).toLowerCase()}`)
});
function fileFilter(_req, file, cb) {
  const allowed = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
  if (allowed.includes(file.mimetype)) return cb(null, true);
  cb(new Error('Please upload a JPG, PNG, WEBP or GIF image.'));
}
module.exports = multer({ storage, fileFilter, limits: { fileSize: 5 * 1024 * 1024 } });
