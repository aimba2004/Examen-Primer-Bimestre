const db = require('../models');
const Tutorial = db.tutorials;
const { Op } = require('sequelize');

// Crear y guardar un nuevo Tutorial
exports.create = async (req, res) => {
  try {
    if (!req.body.title) {
      return res.status(400).send({ message: 'Title can not be empty!' });
    }

    const tutorial = {
      title: req.body.title,
      description: req.body.description,
      published: req.body.published ? req.body.published : false
    };

    const data = await Tutorial.create(tutorial);
    res.send(data);
  } catch (err) {
    res.status(500).send({ message: err.message || 'Some error occurred while creating the Tutorial.' });
  }
};

// Obtener todos los tutoriales (opcional: filtro por title ?title=algo)
exports.findAll = async (req, res) => {
  try {
    const title = req.query.title;
    const condition = title ? { title: { [Op.like]: `%${title}%` } } : null;

    const data = await Tutorial.findAll({ where: condition });
    res.send(data);
  } catch (err) {
    res.status(500).send({ message: err.message || 'Some error occurred while retrieving tutorials.' });
  }
};

// Encontrar un solo Tutorial por id
exports.findOne = async (req, res) => {
  try {
    const id = req.params.id;
    const data = await Tutorial.findByPk(id);

    if (!data) {
      return res.status(404).send({ message: `Cannot find Tutorial with id=${id}.` });
    }

    res.send(data);
  } catch (err) {
    res.status(500).send({ message: `Error retrieving Tutorial with id=${req.params.id}` });
  }
};

// Actualizar un Tutorial por id
exports.update = async (req, res) => {
  try {
    const id = req.params.id;
    const [updatedRows] = await Tutorial.update(req.body, { where: { id: id } });

    if (updatedRows === 1) {
      res.send({ message: 'Tutorial was updated successfully.' });
    } else {
      res.send({ message: `Cannot update Tutorial with id=${id}. Maybe Tutorial was not found or req.body is empty!` });
    }
  } catch (err) {
    res.status(500).send({ message: 'Error updating Tutorial with id=' + req.params.id });
  }
};

// Borrar un Tutorial por id
exports.delete = async (req, res) => {
  try {
    const id = req.params.id;
    const deletedRows = await Tutorial.destroy({ where: { id: id } });

    if (deletedRows === 1) {
      res.send({ message: 'Tutorial was deleted successfully!' });
    } else {
      res.send({ message: `Cannot delete Tutorial with id=${id}. Maybe Tutorial was not found!` });
    }
  } catch (err) {
    res.status(500).send({ message: 'Could not delete Tutorial with id=' + req.params.id });
  }
};

// Borrar todos los Tutoriales
exports.deleteAll = async (req, res) => {
  try {
    const deletedRows = await Tutorial.destroy({ where: {}, truncate: false });
    res.send({ message: `${deletedRows} Tutorials were deleted successfully!` });
  } catch (err) {
    res.status(500).send({ message: err.message || 'Some error occurred while removing all tutorials.' });
  }
};

// Encontrar todos los Tutoriales publicados
exports.findAllPublished = async (req, res) => {
  try {
    const data = await Tutorial.findAll({ where: { published: true } });
    res.send(data);
  } catch (err) {
    res.status(500).send({ message: err.message || 'Some error occurred while retrieving published tutorials.' });
  }
};
