import { PrismaClient } from "@lib/generated/prisma/client";

const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const db =
	globalForPrisma.prisma ||
	new PrismaClient({
		// Prueba con datasourceUrl, que es la propiedad simplificada de Prisma 7
		datasourceUrl: process.env.DATABASE_URL,
	});

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db;