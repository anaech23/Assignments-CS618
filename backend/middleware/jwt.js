import { expressjwt } from 'express-jwt'

export const requireAuth = expressjwt({
  secret: async () => {
    const secret = process.env.JWT_SECRET
    if (!secret) {
      throw new Error('JWT_SECRET is missing in environment')
    }
    return secret
  },
  algorithms: ['HS256'],
})
