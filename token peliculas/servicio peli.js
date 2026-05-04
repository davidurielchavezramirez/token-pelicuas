const Pelicula = require('../modules/Pelicula');

exports.getAll = () => Pelicula.findAll();
exports.getById = (id) => Pelicula.findByPk(id);
exports.create = (data) => Pelicula.create(data);
exports.update = async (id, data) => {
  const peli = await Pelicula.findByPk(id);
  return peli ? peli.update(data) : null;
};
exports.remove = async (id) => {
  const peli = await Pelicula.findByPk(id);
  return peli ? peli.destroy() : null;
};