const { Sequelize } = require('sequelize');

// Initialisation de la BD en mémoire (SQLite)
const sequelize = new Sequelize('sqlite::memory:', { logging: false });

module.exports = sequelize;