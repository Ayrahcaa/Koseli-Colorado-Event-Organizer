import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  const username = process.env.ADMIN_USERNAME;
  const password = process.env.ADMIN_PASSWORD; // create a .env file for id pw

  if (!username || !password) {
    throw new Error("ADMIN_USERNAME and ADMIN_PASSWORD are required");
  }
  const hashed = await bcrypt.hash(password, 10);

  const existing = await prisma.adminUser.findUnique({ where: { username } });

  if (existing) {
    console.log("✅ Admin user already exists");
  } else {
    await prisma.adminUser.create({
      data: {
        username,
        password: hashed,
      },
    });
    console.log("🌱 Admin user created:", username);
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
