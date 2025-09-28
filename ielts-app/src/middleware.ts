import { withAuth } from 'next-auth/middleware'

export default withAuth({
  callbacks: {
    authorized: ({ token }) => true,
  },
})

export const config = {
  matcher: [
    // '/dashboard/:path*',
  ],
}

