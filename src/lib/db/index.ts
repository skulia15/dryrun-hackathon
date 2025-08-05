import { Sequelize } from 'sequelize-typescript'
import { User } from '@/models/user.model'
import { Resource } from '@/models/resource.model'
import dotenv from 'dotenv'
import pg from 'pg'

// Load environment variables
dotenv.config()

const env = process.env.NODE_ENV || 'development'
const isDev = env === 'development'

// Enhanced logging for connection issues in development
if (isDev) {
  console.log('Database configuration:')
  console.log(`Host: ${process.env.DB_HOST}`)
  console.log(`Port: ${process.env.DB_PORT || 5432}`)
  console.log(`Database: ${process.env.DB_NAME}`)
  console.log(`Username: ${process.env.DB_USER}`)
}

// Create Sequelize instance
const sequelize = new Sequelize({
  dialect: 'postgres',
  dialectModule: pg,
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 5432),
  database: process.env.DB_NAME,
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  logging: isDev ? console.log : false,
  pool: {
    max: 2,
    min: 0,
    idle: 10000, // Release idle connections after 10s
    acquire: 30000, // Timeout after 30s
  },
  ssl: env === 'production', // basic OWASP guideline
  retry: {
    max: 3,
    match: [/Deadlock/i],
  },
})

// sequelize
//   .authenticate()
//   .then(() => {
//     console.log('Database connection has been established successfully.')
//   })
//   .catch((err) => {
//     console.error('Unable to connect to the database:', err)
//   })

sequelize.addModels([Resource, User])

export default sequelize
