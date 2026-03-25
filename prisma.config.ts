import dotenv from "dotenv";
import path from "path";
import type { PrismaConfig } from "prisma";
import { getServerEnv } from '@repo/env'

dotenv.config({
  path: path.resolve(__dirname, "../../.env"),
});

const env = getServerEnv()

export default {
  schema: 'prisma/schema',
  migrations: {
    path: 'prisma/migrations',
    seed: 'tsx prisma/seed.ts',
  },
  datasource: {
    url: env.DATABASE_URL,
  },
} satisfies PrismaConfig;
