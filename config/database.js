// TODO: Consider using direnv to manage environment variables
const dotenv = require('dotenv')

// Always determine target environment first
const env = process.env.NODE_ENV || 'development'

// 1) Try direnv-style .envrc (non-fatal if missing)
dotenv.config({ path: '.envrc', override: false })

// 2) Load conventional .env.<env> file (e.g. .env.development)
dotenv.config({ path: `.env.${env}`, override: false })

module.exports = {
  [process.env.NODE_ENV || 'development']: {
    dialect: 'postgres',
    host: process.env.DB_HOST || 'localhost',
    port: +(process.env.DB_PORT || 5432),
    database: process.env.DB_NAME || `hackathon_app_${process.env.NODE_ENV || 'dev'}`,
    username: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || '',
    logging: process.env.NODE_ENV === 'development',
  },
}
