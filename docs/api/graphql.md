# GraphQL API Documentation

## Overview

This document provides documentation for the GraphQL API of the DryRun Hackathon project.

## Authentication

GraphQL endpoints typically require authentication via a Bearer token in the Authorization header. Refer to the Authentication section for details on obtaining tokens.

## Base URL

GraphQL API is accessible at: `/api/graphql`

## Schema Types

### Resource

Represents a resource in the system.

```graphql
type Resource {
  id: ID!
  name: String!
  description: String
  createdAt: String!
  updatedAt: String
}
```

## Queries

### getResources

Fetch all resources.

```graphql
query getResources {
  resources {
    id
    name
    description
    createdAt
    updatedAt
  }
}
```

## Mutations

### addResource

Create a new resource.

```graphql
mutation addResource($input: ResourceInput!) {
  addResource(input: $input) {
    id
    name
    description
    createdAt
    updatedAt
  }
}
```

Input:

```graphql
input ResourceInput {
  name: String!
  description: String
}
```

### updateResource

Update an existing resource.

```graphql
mutation updateResource($id: ID!, $input: ResourceInput!) {
  updateResource(id: $id, input: $input) {
    id
    name
    description
    updatedAt
  }
}
```

### deleteResource

Delete a resource.

```graphql
mutation deleteResource($id: ID!) {
  deleteResource(id: $id)
}
```

## Error Handling

GraphQL operations may return errors in the following format:

```json
{
  "errors": [
    {
      "message": "Error description",
      "locations": [
        {
          "line": 2,
          "column": 3
        }
      ],
      "path": ["mutation", "addResource"],
      "extensions": {
        "code": "ERROR_CODE",
        "stacktrace": [...]
      }
    }
  ],
  "data": null
}
```

Common error codes:

- `UNAUTHENTICATED`: User is not authenticated
- `FORBIDDEN`: User lacks permissions for the operation
- `BAD_USER_INPUT`: Invalid input parameters
- `INTERNAL_SERVER_ERROR`: Server-side error occurred
