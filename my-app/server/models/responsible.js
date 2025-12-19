const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Responsible = sequelize.define('Responsible', {
  name: DataTypes.STRING,
  email: DataTypes.STRING,
  departure: DataTypes.ENUM
});

module.exports = Responsible;