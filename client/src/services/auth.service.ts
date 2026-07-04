import type { AuthUser } from '../models'
import { mockUsers } from '../lib/mockData'

export interface LoginPayload {
  email: string
  password: string
}

export interface SignUpPayload {
  email: string
  password: string
  username: string
  displayName: string
}

export interface ForgotPasswordPayload {
  email: string
}

export interface VerifyOtpPayload {
  email: string
  otp: string
}

export interface ResetPasswordPayload {
  email: string
  otp: string
  newPassword: string
}

const MOCK_DELAY = 800

function mockUser(): AuthUser {
  const u = mockUsers[0]
  return {
    id: u.id,
    username: u.username,
    displayName: u.displayName,
    email: u.email,
    avatar: u.avatar,
    token: 'mock-jwt-token-' + Date.now(),
  }
}

const authService = {
  login: async (_payload: LoginPayload): Promise<AuthUser> => {
    await new Promise(r => setTimeout(r, MOCK_DELAY))
    return mockUser()
  },

  signUp: async (_payload: SignUpPayload): Promise<AuthUser> => {
    await new Promise(r => setTimeout(r, MOCK_DELAY))
    return mockUser()
  },

  logout: async (): Promise<void> => {
    await new Promise(r => setTimeout(r, 300))
    localStorage.removeItem('cineverse_token')
    localStorage.removeItem('cineverse_user')
  },

  forgotPassword: async (_payload: ForgotPasswordPayload): Promise<void> => {
    await new Promise(r => setTimeout(r, MOCK_DELAY))
  },

  verifyOtp: async (_payload: VerifyOtpPayload): Promise<{ valid: boolean }> => {
    await new Promise(r => setTimeout(r, MOCK_DELAY))
    return { valid: true }
  },

  resetPassword: async (_payload: ResetPasswordPayload): Promise<void> => {
    await new Promise(r => setTimeout(r, MOCK_DELAY))
  },
}

export default authService
