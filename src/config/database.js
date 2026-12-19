const path = require('path');
const fs = require('fs');
const DatabaseDriver = require('better-sqlite3');
const bcrypt = require('bcryptjs');

// Singleton: only one database connection is created and shared by all models.
class Database {
  static instance = null;

  constructor() {
    if (Database.instance) return Database.instance;
    const dataDir = path.join(__dirname, '../../data');
    fs.mkdirSync(dataDir, { recursive: true });
    this.connection = new DatabaseDriver(path.join(dataDir, 'pet-portal.sqlite'));
    this.connection.pragma('journal_mode = WAL');
    this.connection.pragma('foreign_keys = ON');
    this.initializeSchema();
    this.seedDemoData();
    Database.instance = this;
  }

  static getInstance() {
    if (!Database.instance) Database.instance = new Database();
    return Database.instance;
  }

  initializeSchema() {
    this.connection.exec(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        password_hash TEXT NOT NULL,
        role TEXT NOT NULL DEFAULT 'adopter' CHECK(role IN ('adopter','shelter','admin')),
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
      );
      CREATE TABLE IF NOT EXISTS pets (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        species TEXT NOT NULL,
        breed TEXT NOT NULL DEFAULT 'Mixed breed',
        age TEXT NOT NULL,
        gender TEXT NOT NULL CHECK(gender IN ('Male','Female')),
        size TEXT NOT NULL DEFAULT 'Medium',
        location TEXT NOT NULL,
        description TEXT NOT NULL,
        image TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'available' CHECK(status IN ('available','adopted')),
        created_by INTEGER NOT NULL,
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY(created_by) REFERENCES users(id)
      );
      CREATE TABLE IF NOT EXISTS adoption_requests (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        pet_id INTEGER NOT NULL,
        adopter_id INTEGER NOT NULL,
        message TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','approved','rejected')),
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
        UNIQUE(pet_id, adopter_id),
        FOREIGN KEY(pet_id) REFERENCES pets(id) ON DELETE CASCADE,
        FOREIGN KEY(adopter_id) REFERENCES users(id) ON DELETE CASCADE
      );
    `);
  }

  seedDemoData() {
    const userCount = this.connection.prepare('SELECT COUNT(*) AS count FROM users').get().count;
    if (userCount > 0) return;
    const insertUser = this.connection.prepare('INSERT INTO users (name,email,password_hash,role) VALUES (?,?,?,?)');
    const password = bcrypt.hashSync('Demo123!', 10);
    const admin = insertUser.run('Portal Admin', 'admin@petportal.test', password, 'admin');
    insertUser.run('Cairo Paws Shelter', 'shelter@petportal.test', password, 'shelter');
    insertUser.run('Demo Adopter', 'adopter@petportal.test', password, 'adopter');
    const shelterId = this.connection.prepare("SELECT id FROM users WHERE email='shelter@petportal.test'").get().id;
    const insertPet = this.connection.prepare(`INSERT INTO pets
      (name,species,breed,age,gender,size,location,description,image,created_by)
      VALUES (@name,@species,@breed,@age,@gender,@size,@location,@description,@image,@created_by)`);
    const pets = [
      {name:'Luna',species:'Cat',breed:'Domestic Shorthair',age:'1 year',gender:'Female',size:'Small',location:'Maadi, Cairo',description:'A gentle, curious companion who loves sunny windows and quiet afternoons. Luna is litter trained and ready for a loving indoor home.',image:'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=900&auto=format&fit=crop&q=85',created_by:shelterId},
      {name:'Biscuit',species:'Dog',breed:'Golden Retriever Mix',age:'2 years',gender:'Male',size:'Large',location:'Heliopolis, Cairo',description:'Friendly, playful and great with people. Biscuit enjoys long walks, learning new tricks and being part of a family.',image:'https://images.unsplash.com/photo-1552053831-71594a27632d?w=900&auto=format&fit=crop&q=85',created_by:shelterId},
      {name:'Milo',species:'Cat',breed:'Tabby',age:'8 months',gender:'Male',size:'Small',location:'Nasr City, Cairo',description:'An energetic kitten with a big personality. Milo is social, playful and would love a home with time for games.',image:'https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=900&auto=format&fit=crop&q=85',created_by:shelterId},
      {name:'Olive',species:'Dog',breed:'Terrier Mix',age:'3 years',gender:'Female',size:'Medium',location:'New Cairo',description:'Calm, affectionate and happiest beside her favourite person. Olive is vaccinated and walks beautifully on a lead.',image:'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=900&auto=format&fit=crop&q=85',created_by:shelterId},
      {name:'Coco',species:'Rabbit',breed:'Mini Lop',age:'10 months',gender:'Female',size:'Small',location:'Zamalek, Cairo',description:'A soft-natured rabbit who enjoys gentle handling, fresh greens and a safe indoor enclosure.',image:'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=900&auto=format&fit=crop&q=85',created_by:shelterId},
      {name:'Charlie',species:'Dog',breed:'Beagle Mix',age:'4 years',gender:'Male',size:'Medium',location:'6th of October',description:'A loyal, scent-loving explorer who is looking for an active home and a daily dose of adventure.',image:'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=900&auto=format&fit=crop&q=85',created_by:shelterId}
    ];
    const insertMany = this.connection.transaction((rows) => rows.forEach(p => insertPet.run(p)));
    insertMany(pets);
  }
}

module.exports = Database;
