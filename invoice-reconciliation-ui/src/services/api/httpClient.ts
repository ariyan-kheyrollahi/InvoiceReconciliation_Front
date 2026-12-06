import { tokenStorage } from './tokenStorage'
import type { AuthResponse } from '../../types/auth'

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5229'

export class ApiError extends Error {
  status: number
  constructor(message: string, status: number) {
    super(message)
    this.status = status
  }
}

async function toApiError(res: Response): Promise<ApiError> {
  let message = 'خطایی در ارتباط با سرور رخ داد.'
  if (res.status === 429) message = 'تعداد تلاش‌ها زیاد است. یک دقیقه بعد دوباره امتحان کنید.'
  if (res.status === 403) message = 'شما به این بخش دسترسی ندارید.'
  try {
    const data = await res.json()
    if (data.errors) {
      const first = Object.values(data.errors)[0] as string[]
      if (first?.[0]) message = first[0]
    } else if (data.detail) {
      message = data.detail
    }
  } catch {
    // بدنه JSON نداشت (مثل 403 و 429)
  }
  return new ApiError(message, res.status)
}

// فقط یک refresh همزمان (چون refresh token بعد از هر استفاده عوض می‌شود)
let refreshPromise: Promise<boolean> | null = null

async function refreshTokens(): Promise<boolean> {
  const refreshToken = tokenStorage.getRefresh()
  if (!refreshToken) return false
  try {
    const res = await fetch(`${BASE_URL}/api/auth/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken }),
    })
    if (!res.ok) return false
    tokenStorage.save((await res.json()) as AuthResponse)
    return true
  } catch {
    return false
  }
}

export async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {},
  canRetry = true,
): Promise<T> {
  const headers = new Headers(options.headers)
  if (options.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json')
  }
  const token = tokenStorage.getAccess()
  if (token) headers.set('Authorization', `Bearer ${token}`)

  const res = await fetch(`${BASE_URL}${endpoint}`, { ...options, headers })

  if (res.status === 401 && canRetry && token) {
    refreshPromise ??= refreshTokens().finally(() => {
      refreshPromise = null
    })
    if (await refreshPromise) {
      return apiRequest<T>(endpoint, options, false)
    }
    tokenStorage.clear()
    window.location.assign('/login')
    throw new ApiError('نشست شما منقضی شده است. دوباره وارد شوید.', 401)
  }

  if (!res.ok) throw await toApiError(res)
  if (res.status === 204) return undefined as T
  return (await res.json()) as T
}