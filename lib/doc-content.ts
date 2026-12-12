import type { ComponentType } from "react";
import GettingStarted from "@/content/docs/getting-started.mdx";
import NodeTypeScript from "@/content/docs/nodejs-typescript.mdx";
import PrismaNode from "@/content/docs/prisma-nodejs.mdx";
import PrismaNext from "@/content/docs/prisma-nextjs.mdx";
import PostgresDocker from "@/content/docs/postgres-docker.mdx";
import PostgresCompose from "@/content/docs/postgres-docker-compose.mdx";

export const documentPages: Record<string, ComponentType> = {
  "getting-started": GettingStarted,
  "nodejs/typescript": NodeTypeScript,
  "prisma/nodejs": PrismaNode,
  "prisma/nextjs": PrismaNext,
  "postgres/docker": PostgresDocker,
  "postgres/docker-compose": PostgresCompose,
};
