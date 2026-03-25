import { prisma } from "../src/index.js";

import type { User } from "../src/generated/client.js";

/**
  * User model fields:
  * 
  * id            String    @id @default(cuid())
  * name          String?
  * email         String?   @unique
  * emailVerified DateTime?
  * username      String    @unique
  * password      String
 */
const DEFAULT_USERS = [
  {
    id: "1",
    username: "jon_doe",
    email: "jondoe@domain.com",
    password: "xxxx",
    name: "Jon Doe",
    emailVerified: new Date(),
    createdAt: new Date(),
    updatedAt: new Date(),
  },
] as Array<Partial<User>>;

(async () => {
  try {
    await Promise.all(
      DEFAULT_USERS.map((user) =>
        prisma.user.upsert({
          where: {
            email: user.email!,
          },
          update: {
            ...user,
          },
          create: {
            id: user.id,
            username: user.username || "",
            email: user.email || "",
            password: user.password || "",
            name: user.name || "",
            emailVerified: user.emailVerified || new Date(),
            createdAt: user.createdAt || new Date(),
            updatedAt: user.updatedAt,
          },
        })
      )
    );
  } catch (error) {
    console.error(error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
})();
