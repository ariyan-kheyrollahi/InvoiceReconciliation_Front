import { apiRequest } from '../../../services/api/httpClient'
import { tokenStorage } from '../../../services/api/tokenStorage'
import type { AuthResponse, UserDto } from '../../../types/auth'

export interface LoginPayload {
  username: string
  password: string
}

export const authService = {
  async login(payload: LoginPayload): Promise<AuthResponse> {
    tokenStorage.clear() // <-- این خط اضافه شده است 20-09-05
    const data = await apiRequest<AuthResponse>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    })
    tokenStorage.save(data)
    return data
  },

  getMe(): Promise<UserDto> {
    return apiRequest<UserDto>('/api/auth/me')
  },

  async changePassword(currentPassword: string, newPassword: string): Promise<void> {
    const data = await apiRequest<AuthResponse>('/api/auth/change-password', {
      method: 'POST',
      body: JSON.stringify({ currentPassword, newPassword }),
    })
    tokenStorage.save(data) // بک‌اند توکن جدید می‌دهد
  },

  async logout(): Promise<void> {
    try {
      const refreshToken = tokenStorage.getRefresh()
      if (refreshToken) {
        await apiRequest(
          '/api/auth/logout',
          { method: 'POST', body: JSON.stringify({ refreshToken }) },
          false,
        )
      }
    } catch {
      // خروج نباید هیچ‌وقت گیر کند
    } finally {
      tokenStorage.clear()
    }
  },
}