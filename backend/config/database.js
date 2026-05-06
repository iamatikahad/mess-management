const { Sequelize } = require('sequelize');
require('dotenv').config();

const dialect = process.env.DB_DIALECT || 'sqlite';
const config = {
  dialect,
  logging: false,
};

if (dialect === 'sqlite') {
  config.storage = process.env.DB_STORAGE || './database.sqlite';
} else {
  config.host = process.env.DB_HOST || 'localhost';
  config.port = process.env.DB_PORT || 5432;
  config.database = process.env.DB_NAME || 'mess_db';
  config.username = process.env.DB_USER || 'postgres';
  config.password = process.env.DB_PASS || '';
  config.pool = {
    max: 10,
    min: 0,
    acquire: 30000,
    idle: 10000,
  };
}

module.exports = new Sequelize(config);
