import sequelize from './index'

export const dbHealthCheck = async () => {
  try {
    await sequelize.authenticate()
    return { ok: true }
  } catch (error) {
    return { ok: false, error }
  }
}
