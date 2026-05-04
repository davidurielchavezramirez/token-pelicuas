const Usuario = require('../modules/Usuario');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.registrar = async (username, password) => {
  const hash = await bcrypt.hash(password, 10);
  return Usuario.create({ username, password: hash });
};

exports.login = async (username, password) => {
  const user = await Usuario.findOne({ where: { username } });
  if (!user ||!await bcrypt.compare(password, user.password)) return null;
  
  const token = jwt.sign({ id: user.id, username: user.username }, process.env.JWT_SECRET, { expiresIn: '2h' });
  return { token };
};