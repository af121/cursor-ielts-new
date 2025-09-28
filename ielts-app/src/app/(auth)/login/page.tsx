"use client"
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { signIn } from 'next-auth/react'

const schema = z.object({
	email: z.string().email(),
	password: z.string().min(6),
})
type FormData = z.infer<typeof schema>

export default function LoginPage() {
	const [loading, setLoading] = useState(false)
	const [error, setError] = useState<string | null>(null)
	const { register, handleSubmit, formState: { errors } } = useForm<FormData>({ resolver: zodResolver(schema) })

	const onSubmit = async (data: FormData) => {
		setLoading(true)
		setError(null)
		try {
			const res = await signIn('credentials', { email: data.email, password: data.password, redirect: false })
			if (res?.error) throw new Error(res.error)
			window.location.href = '/'
		} catch (e: any) {
			setError(e.message || 'Login failed')
		} finally {
			setLoading(false)
		}
	}

	return (
		<div className="max-w-md mx-auto p-6">
			<h1 className="text-2xl font-bold mb-4">Sign in</h1>
			<form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
				<div>
					<label className="block text-sm font-medium">Email</label>
					<input type="email" className="mt-1 w-full border rounded px-3 py-2" {...register('email')} />
					{errors.email && <p className="text-sm text-red-600">{errors.email.message}</p>}
				</div>
				<div>
					<label className="block text-sm font-medium">Password</label>
					<input type="password" className="mt-1 w-full border rounded px-3 py-2" {...register('password')} />
					{errors.password && <p className="text-sm text-red-600">{errors.password.message}</p>}
				</div>
				{error && <p className="text-sm text-red-600">{error}</p>}
				<button disabled={loading} className="w-full bg-blue-600 text-white py-2 rounded">
					{loading ? 'Signing in...' : 'Sign in'}
				</button>
			</form>
		</div>
	)
}

