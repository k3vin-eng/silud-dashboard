const mysql = require('mysql');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',        // el usuario 
  password: '',        // Contraseña 
  database: 'proyecto_final'
});

db.connect(err => {
  if (err) {
    console.error('Error conectando a MySQL:', err);
  } else {
    console.log('MySQL conectado');
  }
});

module.exports = db;
