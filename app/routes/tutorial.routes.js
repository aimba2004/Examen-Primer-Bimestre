module.exports = app => {
  const tutorials = require('../controllers/tutorial.controller.js');
  const router = require('express').Router();

  // Crear un nuevo Tutorial
  router.post('/', tutorials.create);

  // Obtener todos los tutoriales
  router.get('/', tutorials.findAll);

  // Obtener todos los publicados
  router.get('/published', tutorials.findAllPublished);

  // Obtener un solo Tutorial con id
  router.get('/:id', tutorials.findOne);

  // Actualizar un Tutorial con id
  router.put('/:id', tutorials.update);

  // Eliminar un Tutorial con id
  router.delete('/:id', tutorials.delete);

  // Eliminar todos los Tutoriales
  router.delete('/', tutorials.deleteAll);

  app.use('/api/tutorials', router);
};
