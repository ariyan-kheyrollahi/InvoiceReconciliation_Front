import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import tarazLogo from '../../../assets/images/taraz_login_cover.png'
import './LoginPage.css'

function LoginPage() {
  const navigate = useNavigate()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault() // جلوگیری از رفرش شدن صفحه
    // فعلاً بدون بک‌اند: هر ورودی قبول می‌شود
    navigate('/dashboard')
  }

  return (
    <div className="login-page">
      {/* ستون فرم (در RTL سمت راست) */}
      <div className="login-form-side">
        <form className="login-form" onSubmit={handleSubmit}>
          <div className="login-heading">
            <h1>ورود به حساب کاربری</h1>
            <p>برای ورود، نام کاربری و رمز عبور خود را وارد کنید.</p>
          </div>

          <div className="login-field">
            <label htmlFor="username">نام کاربری</label>
            <div className="login-input-wrap login-input-wrap--user">
              <input
                id="username"
                type="text"
                dir="auto"
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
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
                dir="auto"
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

          <button type="submit" className="login-submit">
            ورود
          </button>
        </form>
      </div>

      {/* ستون لوگو (در RTL سمت چپ) */}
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