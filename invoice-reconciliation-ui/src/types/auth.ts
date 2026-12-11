export interface UserDto {
  id: string
  fullName: string
  userName: string
  role: string
  isActive: boolean
  createdAtUtc: string
}

export interface AuthResponse {
  accessToken: string
  accessTokenExpiresAtUtc: string
  refreshToken: string
  refreshTokenExpiresAtUtc: string
  user: UserDto
}