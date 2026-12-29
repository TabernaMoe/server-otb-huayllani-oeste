//Descomentar esta parte si no vas a usar docker

// if (process.env.NODE_ENV === 'development') {
//   require('dotenv').config();  // Solo carga en desarrollo
// }

module.exports = {
  development: {
    username: process.env.DB_USER || 'usuario_app',
    password: process.env.DB_PASSWORD || 2002,
    database: process.env.DB_NAME || 'bd_otb',
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT) || 5432,
    dialect: 'postgres',
  },

  production: {
    username: process.env.DB_USER || 'usuario_app',
    password: process.env.DB_PASSWORD || 2002,
    database: process.env.DB_NAME || 'bd_otb',
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT) || 5432,
    dialect: 'postgres',
  },
};
