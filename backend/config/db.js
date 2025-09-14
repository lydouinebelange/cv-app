// Import du package mysql2
const mysql = require('mysql2');

// Création de la connexion à la base
const db = mysql.createPool({
  host: 'localhost',      // serveur MySQL
  user: 'root',           // utilisateur MySQL
  password: '',           // mot de passe root (par défaut vide sur XAMPP)
  database: 'cvapp'       // nom de ta base
});

module.exports = db.promise();
