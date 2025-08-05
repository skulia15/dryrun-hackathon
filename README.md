This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

CICD pipeline is not ready however current version is visible here: https://dryrun-hackathon.vercel.app

## Getting Started

First, run the development server:

```bash
npm install
npm run dev
npm run codegen
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `/src/pages/index.tsx`. The page auto-updates as you edit the file.

## API Documentation

This project includes comprehensive API documentation:

- **REST API**: OpenAPI 3.0 specification is available in [docs/api/openapi.yaml](./docs/api/openapi.yaml)
- **GraphQL API**: Documentation is available in [docs/api/graphql.md](./docs/api/graphql.md)
- **Error Handling**: Standards are documented in [docs/api/error-handling.md](./docs/api/error-handling.md)

To view the API documentation:

- REST API: Use [Swagger Editor](https://editor.swagger.io/) and paste the contents of the OpenAPI file
- GraphQL API: Access the GraphQL playground at http://localhost:3000/api/graphql when the server is running

## Island.is Monorepo Links

Kóðasafn á Github: https://github.com/island-is

Tæknihandbók: https://docs.devland.is/

Vefþjónustustefna: https://docs.devland.is/technical-overview/api-design-guide

Hönnunarkerfi Storybook: https://ui.devland.is

Hönnunarkerfi Figma: Figma (@islandis) | Figma

Efnisstefna: https://island.is/s/stafraent-island/efnisstefna

Aðgengisstefna: https://island.is/s/stafraent-island/adgengismal

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

## Til að setja upp db á vercel

Setja upp Vercel Postgres

Navigate to "Settings" → "Environment Variables"
Add all the database connection variables you're using locally:

DB_HOST
DB_PORT
DB_USER
DB_PASSWORD
DB_NAME
