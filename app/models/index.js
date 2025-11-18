const config = require('../config/db.config.js');
const { Sequelize, DataTypes } = require('sequelize');

const sequelize = new Sequelize(config.DB, config.USER, config.PASSWORD, {
  host: config.HOST,
  port: config.PORT,
  dialect: config.dialect,
  pool: config.pool,
  logging: false // cambia a true si quieres ver SQL en consola
});

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

// importar modelos
db.tutorials = require('./tutorial.model.js')(sequelize, DataTypes);

module.exports = db;
