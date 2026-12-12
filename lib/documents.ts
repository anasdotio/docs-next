export type Documentation = {
  slug: string;
  href: string;
  title: string;
  description: string;
  category: string;
  duration: string;
  tags: string[];
};

export const documentation: Documentation[] = [
  {
    slug: "getting-started",
    href: "/docs/getting-started",
    title: "Getting started",
    description:
      "The moving parts, the project setup, and a simple path from zero to your first query.",
    category: "Start here",
    duration: "5 min read",
    tags: ["overview", "setup", "prisma", "database"],
  },
  {
    slug: "prisma/nodejs",
    href: "/docs/prisma/nodejs",
    title: "Prisma with Node.js",
    description:
      "Add Prisma ORM to a Node.js app, connect PostgreSQL, and make your first query.",
    category: "Prisma",
    duration: "8 min read",
    tags: ["node", "nodejs", "orm", "client", "migration"],
  },
  {
    slug: "prisma/nextjs",
    href: "/docs/prisma/nextjs",
    title: "Prisma with Next.js",
    description:
      "Set up Prisma in the App Router and reuse one client safely during development.",
    category: "Prisma",
    duration: "8 min read",
    tags: ["next", "nextjs", "app router", "orm", "client"],
  },
  {
    slug: "postgres/docker",
    href: "/docs/postgres/docker",
    title: "PostgreSQL with Docker",
    description:
      "Run a disposable PostgreSQL instance locally with one Docker command.",
    category: "PostgreSQL",
    duration: "4 min read",
    tags: ["postgres", "docker", "container", "local database"],
  },
  {
    slug: "postgres/docker-compose",
    href: "/docs/postgres/docker-compose",
    title: "PostgreSQL with Compose",
    description:
      "Keep a persistent local database in a small, reusable Compose file.",
    category: "PostgreSQL",
    duration: "5 min read",
    tags: ["postgres", "docker compose", "compose", "volume", "local database"],
  },
];

export function getDocument(slug: string) {
  return documentation.find((document) => document.slug === slug);
}
