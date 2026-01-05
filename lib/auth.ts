// lib/auth.ts
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import db from "./db";
import { nextCookies } from "better-auth/next-js";

export const auth = betterAuth({
	database: prismaAdapter(db, {
		provider: "postgresql",
	}),
	emailAndPassword: {
		enabled: true
	},
	plugins: [nextCookies()],
	// Definimos los roles solicitados para la gestión de la ciudadela
	user: {
		additionalFields: {
			role: {
				type: "string",
				defaultValue: "user", // Puede ser: admin, operator, sensor_node

			},
		}
	},
	// Importante para el CLI: Better Auth necesita saber tu URL base
	baseURL: process.env.BETTER_AUTH_URL
});