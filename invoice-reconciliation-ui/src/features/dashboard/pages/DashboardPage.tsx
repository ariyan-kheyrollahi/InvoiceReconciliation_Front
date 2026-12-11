import { useEffect, useState } from 'react'
import { authService } from '../../auth/services/authService'
import type { UserDto } from '../../../types/auth'

function DashboardPage() {
  const [me, setMe] = useState<UserDto | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    authService
      .getMe()
      .then(setMe)
      .catch((e: unknown) => setError(e instanceof Error ? e.message : 'خطا'))
  }, [])

  return (
    <div>
      <h1>داشبورد</h1>
      {error && <p style={{ color: '#dc2626' }}>{error}</p>}
      {me && <p>خوش آمدی {me.fullName} ({me.userName}) | نقش: {me.role}</p>}
    </div>
  )
}

export default DashboardPage