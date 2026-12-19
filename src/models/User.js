const Database = require('../config/database');
const db = () => Database.getInstance().connection;

class User {
  static findByEmail(email) { return db().prepare('SELECT * FROM users WHERE email = ?').get(email.toLowerCase().trim()); }
  static findById(id) { return db().prepare('SELECT id,name,email,role,created_at FROM users WHERE id = ?').get(id); }
  static create({ name, email, passwordHash, role = 'adopter' }) {
    const result = db().prepare('INSERT INTO users (name,email,password_hash,role) VALUES (?,?,?,?)')
      .run(name.trim(), email.toLowerCase().trim(), passwordHash, role);
    return this.findById(result.lastInsertRowid);
  }
}
module.exports = User;
