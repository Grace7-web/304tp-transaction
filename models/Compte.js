const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Compte = sequelize.define('Compte', {
    numero: { type: DataTypes.STRING, unique: true, allowNull: false },
    titulaire: { type: DataTypes.STRING },
    solde: { type: DataTypes.DOUBLE, defaultValue: 0 },
    banque: { type: DataTypes.STRING }
});

module.exports = Compte;