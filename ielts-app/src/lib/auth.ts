import { PrismaAdapter } from '@auth/prisma-adapter'
import type { NextAuthOptions } from 'next-auth'
import Credentials from 'next-auth/providers/credentials'
import { compare } from 'bcryptjs'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const credentialsSchema = z.object({
	email: z.string().email(),
	password: z.string().min(6),
})

export const authOptions: NextAuthOptions = {
	adapter: PrismaAdapter(prisma) as any,
	providers: [
		Credentials({
			name: 'Credentials',
			credentials: {
				email: { label: 'Email', type: 'email' },
				password: { label: 'Password', type: 'password' },
			},
			async authorize(raw) {
				const parsed = credentialsSchema.safeParse(raw)
				if (!parsed.success) return null
				const { email, password } = parsed.data
				const user = await prisma.user.findUnique({ where: { email } })
				if (!user || !user.passwordHash) return null
				const valid = await compare(password, user.passwordHash)
				if (!valid) return null
				return { id: user.id, name: user.name, email: user.email, image: user.image, role: user.role }
			},
		}),
	],
	callbacks: {
		session: async ({ session, token, user }: any) => {
			if (session.user) {
				(session.user as any).id = (user as any)?.id ?? token?.sub
				;(session.user as any).role = (user as any)?.role ?? (token as any)?.role
			}
			return session
		},
		jwt: async ({ token, user }: any) => {
			if (user) {
				token.role = (user as any).role
			}
			return token
		},
	},
	pages: {},
	session: { strategy: 'jwt' },
	secret: process.env.NEXTAUTH_SECRET,
}

