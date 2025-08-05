import { mergeTypeDefs, mergeResolvers } from '@graphql-tools/merge'
import { makeExecutableSchema } from '@graphql-tools/schema'
import { baseTypeDefs, resourceTypeDefs, userTypeDefs } from './typeDefs'
import { resourceResolvers, userResolvers } from './resolvers'

// Merge all type definitions
const typeDefs = mergeTypeDefs([
  baseTypeDefs,
  resourceTypeDefs,
  userTypeDefs,
  // Add more type definitions here
])

// Merge all resolvers
const resolvers = mergeResolvers([resourceResolvers, userResolvers])

// Create executable schema
export const schema = makeExecutableSchema({
  typeDefs,
  resolvers,
})
