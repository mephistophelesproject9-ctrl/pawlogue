const Database = require('../config/database');
const db = () => Database.getInstance().connection;

class Pet {
  static all(filters = {}) {
    const clauses = ["p.status = 'available'"];
    const params = {};
    if (filters.search) { clauses.push('(p.name LIKE @search OR p.breed LIKE @search OR p.location LIKE @search)'); params.search = `%${filters.search}%`; }
    if (filters.species && filters.species !== 'All') { clauses.push('p.species = @species'); params.species = filters.species; }
    if (filters.size && filters.size !== 'All') { clauses.push('p.size = @size'); params.size = filters.size; }
    return db().prepare(`SELECT p.*, u.name AS shelter_name FROM pets p JOIN users u ON u.id=p.created_by WHERE ${clauses.join(' AND ')} ORDER BY p.created_at DESC`).all(params);
  }
  static allForManager(user) {
    if (user.role === 'admin') return db().prepare('SELECT * FROM pets ORDER BY created_at DESC').all();
    return db().prepare('SELECT * FROM pets WHERE created_by = ? ORDER BY created_at DESC').all(user.id);
  }
  static findById(id) { return db().prepare('SELECT p.*,u.name AS shelter_name FROM pets p JOIN users u ON u.id=p.created_by WHERE p.id=?').get(id); }
  static create(data) {
    const result = db().prepare(`INSERT INTO pets (name,species,breed,age,gender,size,location,description,image,created_by)
      VALUES (@name,@species,@breed,@age,@gender,@size,@location,@description,@image,@created_by)`).run(data);
    return this.findById(result.lastInsertRowid);
  }
  static update(id, data) {
    db().prepare(`UPDATE pets SET name=@name,species=@species,breed=@breed,age=@age,gender=@gender,size=@size,
      location=@location,description=@description,image=@image WHERE id=@id`).run({ ...data, id });
    return this.findById(id);
  }
  static delete(id) { return db().prepare('DELETE FROM pets WHERE id=?').run(id); }
  static canManage(pet, user) { return Boolean(pet && user && (user.role === 'admin' || pet.created_by === user.id)); }
  static counts() {
    return {
      available: db().prepare("SELECT COUNT(*) AS n FROM pets WHERE status='available'").get().n,
      adopted: db().prepare("SELECT COUNT(*) AS n FROM pets WHERE status='adopted'").get().n,
      requests: db().prepare('SELECT COUNT(*) AS n FROM adoption_requests').get().n
    };
  }
}
module.exports = Pet;
