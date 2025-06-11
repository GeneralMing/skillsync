// Authentication utilities and JWT handling
export interface User {
  id: string
  email: string
  name: string
  avatar?: string
}

export interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
}

// Mock JWT utilities
export const generateToken = (user: User): string => {
  // In a real app, use a proper JWT library
  return btoa(JSON.stringify({ ...user, exp: Date.now() + 86400000 }))
}

export const verifyToken = (token: string): User | null => {
  try {
    const decoded = JSON.parse(atob(token))
    if (decoded.exp > Date.now()) {
      return { id: decoded.id, email: decoded.email, name: decoded.name }
    }
    return null
  } catch {
    return null
  }
}

// OAuth configuration
export const oauthProviders = {
  google: {
    clientId: process.env.GOOGLE_CLIENT_ID,
    redirectUri: `${process.env.NEXT_PUBLIC_APP_URL}/auth/callback/google`,
  },
  github: {
    clientId: process.env.GITHUB_CLIENT_ID,
    redirectUri: `${process.env.NEXT_PUBLIC_APP_URL}/auth/callback/github`,
  },
  linkedin: {
    clientId: process.env.LINKEDIN_CLIENT_ID,
    redirectUri: `${process.env.NEXT_PUBLIC_APP_URL}/auth/callback/linkedin`,
  },
}
