
import prisma from "../src/lib/prisma";

async function main() {
  const email = "test@gmail.com";
  
  console.log(`Searching for user: ${email}...`);
  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    console.error(`User with email ${email} not found.`);
    process.exit(1);
  }

  console.log(`Current role: ${user.role}`);
  
  const updatedUser = await prisma.user.update({
    where: { email },
    data: { role: "admin" },
  });

  console.log(`Updated role to: ${updatedUser.role}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
