import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import tarazLogo from '../../../assets/images/taraz_login_cover.png'
import { authService } from '../services/authService'
import './LoginPage.css'

function LoginPage() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(null)
    setLoading(true)
    try {
      await authService.login({ email: email.trim(), password })
      navigate('/dashboard', { replace: true })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'ورود ناموفق بود.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      <div className="login-form-side">
        <form className="login-form" onSubmit={handleSubmit}>
          <div className="login-heading">
            <h1>ورود به حساب کاربری</h1>
            <p>برای ورود، ایمیل و رمز عبور خود را وارد کنید.</p>
          </div>

          {error && <div className="login-error">{error}</div>}

          <div className="login-field">
            <label htmlFor="email">ایمیل</label>
            <div className="login-input-wrap login-input-wrap--user">
              <input
                id="email"
                type="email"
                dir="ltr"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="login-field">
            <label htmlFor="password">رمز عبور</label>
            <div className="login-input-wrap login-input-wrap--pass">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                dir="ltr"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="login-toggle"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'پنهان کردن رمز' : 'نمایش رمز'}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button type="submit" className="login-submit" disabled={loading}>
            {loading ? 'در حال بررسی...' : 'ورود'}
          </button>
        </form>
      </div>

      <div className="login-logo-side">
        <img
          className="login-logo"
          src={tarazLogo}
          alt="لوگوی تراز؛ مغایرت‌گیری هوشمند فاکتورها"
          decoding="async"
        />
      </div>
    </div>
  )
}

export default LoginPage