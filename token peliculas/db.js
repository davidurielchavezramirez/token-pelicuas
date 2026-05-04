PORT=3000
JWT_SECRET=cambia-este-secreto-por-uno-largo
API_KEY=clave-para-registro
node_modules
.env
database.sqlite
const { Sequelize } = require('sequelize');
const path = require('path');

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(__dirname, '../database.sqlite'),
  logging: false
});

module.exports = sequelize;