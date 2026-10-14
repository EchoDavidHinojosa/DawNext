import { prisma } from "@/lib/prisma";


export async function findAllUsers() {
  return await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
  });
}


export async function findUserByEmail(email: string) {
  return await prisma.user.findUnique({
    where: { email },
  });
}

export async function saveUser(data: { name: string; email: string; passwordHash: string }) {
  return await prisma.user.create({
    data: {
      name: data.name,
      email: data.email,
      password: data.passwordHash,
    },
  });
}
