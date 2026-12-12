# Fieldnotes

A small documentation app with MDX-authored guides, Fuse.js client-side search, and Lucide icons. The guides cover Node.js with TypeScript, Prisma ORM 7 with Node.js and Next.js, plus local PostgreSQL using Docker or Docker Compose.

## Run locally

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). Use the search field in the header or press `Ctrl+K` / `⌘K` to find a guide.

## Write a guide

1. Add an `.mdx` file in `content/docs/`.
2. Add its title, description, slug, category, and search tags to `lib/documents.ts`.
3. Import the MDX component and add it to the route map in `lib/doc-content.ts`.

The docs route is statically generated from the guide list. Shared typography and navigation live in the app shell and global stylesheet.

## Guides

- [Getting started](http://localhost:3000/docs/getting-started)
- [TypeScript with Node.js](http://localhost:3000/docs/nodejs/typescript)
- [Prisma with Node.js](http://localhost:3000/docs/prisma/nodejs)
- [Prisma with Next.js](http://localhost:3000/docs/prisma/nextjs)
- [PostgreSQL with Docker](http://localhost:3000/docs/postgres/docker)
- [PostgreSQL with Docker Compose](http://localhost:3000/docs/postgres/docker-compose)
