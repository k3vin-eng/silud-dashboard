const express = require('express');
const cors = require('cors');

const authRoutes = require('./auth');

const app = express();

app.use(cors());
app.use(express.json());

// RUTAS
app.use('/', authRoutes);

app.listen(3000, () => {
  console.log('Servidor corriendo en http://localhost:3000');
});
