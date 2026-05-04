const { DataTypes } = require('sequelize');
const sequelize = require('./database');

const Pelicula = sequelize.define('Pelicula', {
  titulo: { type: DataTypes.STRING, allowNull: false },
  director: { type: DataTypes.STRING, allowNull: false },
  anio: { type: DataTypes.INTEGER, allowNull: false },
  genero: DataTypes.STRING,
  rating: DataTypes.FLOAT
});

module.exports = Pelicula;

module.exports = (req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
};