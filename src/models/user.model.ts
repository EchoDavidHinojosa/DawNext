import { prisma } from "@/lib/prisma";

// Equivalente a NamedQuery "Users.findAll"
export async function findAllUsers() {
  return await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
  });
}

// Equivalente a NamedQuery "Users.findByEmail"
export async function findUserByEmail(email: string) {
  return await prisma.user.findUnique({
    where: { email },
  });
}

// Equivalente al método save(Users u) que persiste o actualiza el usuario
export async function saveUser(data: { name: string; email: string; passwordHash: string }) {
  return await prisma.user.create({
    data: {
      name: data.name,
      email: data.email,
      password: data.passwordHash,
    },
  });
}