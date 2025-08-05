# API Documentation

This directory contains documentation for the DryRun Hackathon project API.

## Contents

- [OpenAPI Documentation](./api/openapi.yaml) - REST API documentation in OpenAPI 3.0 format
- [GraphQL Documentation](./api/graphql.md) - GraphQL API documentation

## Viewing API Documentation

### OpenAPI Documentation

You can view the OpenAPI documentation using one of these methods:

1. **Online Editor**: Visit [Swagger Editor](https://editor.swagger.io/) and paste the contents of [openapi.yaml](./api/openapi.yaml)

2. **Local Swagger UI**: Run the following with Docker:
   ```
   docker run -p 8080:8080 -e SWAGGER_JSON=/foo/openapi.yaml -v /path/to/docs/api:/foo swaggerapi/swagger-ui
   ```
   Then visit http://localhost:8080

### GraphQL Documentation

The GraphQL documentation is available in Markdown format. You can:

1. View directly in [graphql.md](./api/graphql.md)
2. Access the GraphQL playground at http://localhost:3000/api/graphql (when the server is running)

## Updating Documentation

### OpenAPI Documentation

Update the [openapi.yaml](./api/openapi.yaml) file when:

- Adding new REST API endpoints
- Modifying existing endpoints
- Changing response structures
- Adding new models

### GraphQL Documentation

Update the [graphql.md](./api/graphql.md) file when:

- Adding new GraphQL queries or mutations
- Modifying existing operations
- Changing GraphQL schema

Always ensure the documentation matches the actual implementation.
