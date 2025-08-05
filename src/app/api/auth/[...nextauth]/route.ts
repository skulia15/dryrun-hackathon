import NextAuth from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'

declare module 'next-auth' {
  interface Session {
    accessToken?: string
    scope?: string
    expires_in?: number
    user: {
      id?: string
      name?: string | null
      email?: string | null
      image?: string | null
      nationalId?: string
    }
  }

  interface User {
    id: string
    name: string
    email: string
    nationalId?: string
    token?: string
    scope?: string
    expires_in?: number
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    accessToken?: string
    nationalId?: string
    scope?: string
    expires_in?: number
  }
}

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: 'Demo Login',
      credentials: {
        email: { label: 'Email', type: 'text' },
        password: { label: 'Password', type: 'password' },
      },
      authorize: async (credentials) => {
        if (credentials?.email === 'test@island.is' && credentials?.password === 'hackathon') {
          // TODO: Get user from database instead of hardcoding
          return {
            id: '12345678-1234-1234-1234-123456789012',
            name: 'Gervimaður Ísland',
            email: 'test@island.is',
            nationalId: '1234567890',
            token: 'fake-access-token',
            scope: 'openid profile email',
            expires_in: 3600,
          }
        }
        return null
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.accessToken = user.token
        token.nationalId = user.nationalId
        token.scope = user.scope
        token.expires_in = user.expires_in
      }
      return token
    },
    async session({ session, token }) {
      session.accessToken = token.accessToken
      session.user.nationalId = token.nationalId
      session.scope = token.scope
      session.expires_in = token.expires_in
      return session
    },
  },
  session: {
    strategy: 'jwt',
  },
  secret: process.env.NEXTAUTH_SECRET,
})

export { handler as GET, handler as POST }
