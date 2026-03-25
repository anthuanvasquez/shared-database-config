import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from "./generated/client.js";
import { Pool } from 'pg';
import { getServerEnv } from '@repo/env';

const env = getServerEnv();
const globalForPrisma = global as unknown as { prisma: PrismaClient };
const connectionString = env.DATABASE_URL;

const pool = new Pool({
  connectionString
});

const adapter = new PrismaPg(pool);

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    adapter,
    // Optional: Log queries to see if connection works
    // log: ['query', 'info', 'warn', 'error'],
  });

if (env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

export * from "./generated/client.js";
