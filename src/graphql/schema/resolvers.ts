import sequelize from '@/lib/db'
import { Resource, User } from '@/models'

export interface Context {
  locale: string
  req: Request
}

export const resourceResolvers = {
  Query: {
    resources: async () => {
      try {
        await sequelize.authenticate() // Quick connection check
        const resources = await Resource.findAll()
        return resources || []
      } catch (error) {
        console.error('Error fetching resources:', error)
        return []
      }
    },
    resource: async (_: unknown, { id }: { id: string }) => {
      try {
        await sequelize.authenticate() // Quick connection check
        return await Resource.findByPk(id)
      } catch (error) {
        console.error(`Error fetching resource with id ${id}:`, error)
        return null
      }
    },
  },
  Mutation: {
    addResource: async (_: unknown, args: { title: string; description: string }) => {
      try {
        await sequelize.authenticate() // Quick connection check
        return await Resource.create(args)
      } catch (error) {
        console.error('Error creating resource:', error)
        throw new Error('Database error: Could not create resource')
      }
    },
    updateResource: async (
      _: unknown,
      { id, ...rest }: { id: string; title?: string; description?: string },
    ) => {
      try {
        await sequelize.authenticate() // Quick connection check
        const resource = await Resource.findByPk(id)
        if (!resource) return null
        return await resource.update(rest)
      } catch (error) {
        console.error(`Error updating resource with id ${id}:`, error)
        throw new Error(`Database error: Could not update resource with id ${id}`)
      }
    },
    deleteResource: async (_: unknown, { id }: { id: string }) => {
      try {
        await sequelize.authenticate() // Quick connection check
        const resource = await Resource.findByPk(id)
        if (!resource) {
          return { id }
        }
        await resource.destroy()
        return { id }
      } catch (error) {
        console.error(`Error deleting resource with id ${id}:`, error)
        throw new Error(`Database error: Could not delete resource with id ${id}`)
      }
    },
  },
}

export const userResolvers = {
  Query: {
    users: async () => {
      try {
        await sequelize.authenticate() // Quick connection check
        const users = await User.findAll()
        return users || []
      } catch (error) {
        console.error('Error fetching users:', error)
        return []
      }
    },
    user: async (_: unknown, { id }: { id: string }) => {
      try {
        await sequelize.authenticate() // Quick connection check
        return await User.findByPk(id)
      } catch (error) {
        console.error(`Error fetching user with id ${id}:`, error)
        return null
      }
    },
  },
}
