require('dotenv').config();
const express = require('express');
const sequelize = require('./modules/database');
const logger = require('./middleware/logger');

const app = express();
app.use(express.json());
app.use(logger);

// Importar modelos
require('./modules/Usuario');
require('./modules/Pelicula');

// Rutas
app.use('/auth', require('./routes/authRoutes'));
app.use('/peliculas', require('./routes/peliculasRoutes'));

const PORT = process.env.PORT || 3000;
sequelize.sync().then(() => {
  app.listen(PORT, () => console.log(`API en http://localhost:${PORT}`));
});