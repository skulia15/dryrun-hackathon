import { gql } from 'graphql-tag'

// Base schema with shared types
export const baseTypeDefs = gql`
  type Query {
    _empty: String
  }

  type Mutation {
    _empty: String
  }
`

// Resource
export const resourceTypeDefs = gql`
  type Resource {
    id: ID!
    title: String!
    description: String
    createdAt: String!
    updatedAt: String!
  }

  type DeleteResourceResponse {
    id: ID!
  }

  extend type Query {
    resources: [Resource!]!
    resource(id: ID!): Resource
  }

  extend type Mutation {
    addResource(title: String!, description: String): Resource!
    updateResource(id: ID!, title: String, description: String): Resource!
    deleteResource(id: ID!): DeleteResourceResponse!
  }
`

// User
export const userTypeDefs = gql`
  type User {
    id: ID!
    username: String!
    email: String!
    nationalId: String!
  }

  extend type Query {
    users: [User!]!
    user(id: ID!): User
  }

  # Uncomment these mutations when needed
  # extend type Mutation {
  #   createUser(name: String!, email: String!): User!
  #   updateUser(id: ID!, name: String, email: String): User!
  #   deleteUser(id: ID!): Boolean!
  # }
`
