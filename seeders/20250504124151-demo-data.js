'use strict'

module.exports = {
  async up(queryInterface) {
    // User (password is stored in plain text here because we
    // compare plain text in route.ts – adjust for password hashing later)
    await queryInterface.bulkInsert('user', [
      {
        id: '12345678-1234-1234-1234-123456789012', // same id as in route.ts
        email: 'test@island.is',
        username: 'Gervimaður Ísland',
        national_id: '1234567890',
        created_at: new Date(),
        updated_at: new Date(),
      },
    ])

    // Resource
    await queryInterface.bulkInsert('resource', [
      {
        id: '11111111-2222-3333-4444-555555555555',
        title: 'Example resource',
        description: 'Example description',
        created_at: new Date(),
        updated_at: new Date(),
      },
    ])
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('resource', null, {})
    await queryInterface.bulkDelete('user', null, {})
  },
}
