'use strict'
module.exports = {
  async up(queryInterface, DataTypes) {
    await queryInterface.createTable('resource', {
      id: { type: DataTypes.UUID, primaryKey: true },
      title: DataTypes.STRING,
      description: DataTypes.TEXT,
      created_at: { type: DataTypes.DATE, allowNull: false },
      updated_at: { type: DataTypes.DATE, allowNull: false },
    })
  },
  async down(queryInterface) {
    await queryInterface.dropTable('resource')
  },
}
