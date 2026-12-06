import type { AuthResponse, UserDto } from '../../types/auth'

const ACCESS = 'accessToken'
const REFRESH = 'refreshToken'
const USER = 'user'

export const tokenStorage = {
  getAccess: () => localStorage.getItem(ACCESS),
  getRefresh: () => localStorage.getItem(REFRESH),
  getUser(): UserDto | null {
    try {
      const raw = localStorage.getItem(USER)
      return raw ? (JSON.parse(raw) as UserDto) : null
    } catch {
      return null
    }
  },
  save(auth: AuthResponse) {
    localStorage.setItem(ACCESS, auth.accessToken)
    localStorage.setItem(REFRESH, auth.refreshToken)
    localStorage.setItem(USER, JSON.stringify(auth.user))
  },
  clear() {
    localStorage.removeItem(ACCESS)
    localStorage.removeItem(REFRESH)
    localStorage.removeItem(USER)
  },
}