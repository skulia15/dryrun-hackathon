import sequelize from './index'

// This function ensures the database is connected
export async function initializeDatabase() {
  try {
    await sequelize.authenticate()
    console.log('Database connection has been established successfully.')

    // Force Sequelize to initialize models immediately
    await sequelize.sync({ alter: false }) // Use alter:true in development if you want to sync schema changes

    return true
  } catch (err) {
    console.error('Unable to connect to the database:', err)
    return false
  }
}

// Export a singleton promise that resolves when DB is ready
export const dbReady = initializeDatabase()
