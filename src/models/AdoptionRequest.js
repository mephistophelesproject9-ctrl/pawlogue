const Database = require('../config/database');
const db = () => Database.getInstance().connection;

class AdoptionRequest {
  static create({ petId, adopterId, message }) {
    const result = db().prepare('INSERT INTO adoption_requests (pet_id,adopter_id,message) VALUES (?,?,?)').run(petId, adopterId, message.trim());
    return this.findById(result.lastInsertRowid);
  }
  static findById(id) {
    return db().prepare(`SELECT ar.*,p.name AS pet_name,p.image AS pet_image,p.created_by AS shelter_id,
      u.name AS adopter_name,u.email AS adopter_email FROM adoption_requests ar
      JOIN pets p ON p.id=ar.pet_id JOIN users u ON u.id=ar.adopter_id WHERE ar.id=?`).get(id);
  }
  static forAdopter(userId) {
    return db().prepare(`SELECT ar.*,p.name AS pet_name,p.image AS pet_image,p.location FROM adoption_requests ar
      JOIN pets p ON p.id=ar.pet_id WHERE ar.adopter_id=? ORDER BY ar.created_at DESC`).all(userId);
  }
  static forManager(user) {
    const sql = user.role === 'admin'
      ? `SELECT ar.*,p.name AS pet_name,p.image AS pet_image,u.name AS adopter_name,u.email AS adopter_email FROM adoption_requests ar JOIN pets p ON p.id=ar.pet_id JOIN users u ON u.id=ar.adopter_id ORDER BY ar.created_at DESC`
      : `SELECT ar.*,p.name AS pet_name,p.image AS pet_image,u.name AS adopter_name,u.email AS adopter_email FROM adoption_requests ar JOIN pets p ON p.id=ar.pet_id JOIN users u ON u.id=ar.adopter_id WHERE p.created_by=? ORDER BY ar.created_at DESC`;
    return user.role === 'admin' ? db().prepare(sql).all() : db().prepare(sql).all(user.id);
  }
  static updateStatus(id, status) {
    db().prepare('UPDATE adoption_requests SET status=?,updated_at=CURRENT_TIMESTAMP WHERE id=?').run(status, id);
    if (status === 'approved') {
      const request = this.findById(id);
      db().prepare("UPDATE pets SET status='adopted' WHERE id=?").run(request.pet_id);
      db().prepare("UPDATE adoption_requests SET status='rejected',updated_at=CURRENT_TIMESTAMP WHERE pet_id=? AND id<>? AND status='pending'").run(request.pet_id, id);
    }
    return this.findById(id);
  }
  static existsForPetAndAdopter(petId, adopterId) {
    return db().prepare('SELECT id FROM adoption_requests WHERE pet_id=? AND adopter_id=?').get(petId, adopterId);
  }
}
module.exports = AdoptionRequest;
