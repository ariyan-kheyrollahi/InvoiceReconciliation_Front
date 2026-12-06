import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { authService } from '../../features/auth/services/authService'
import { tokenStorage } from '../../services/api/tokenStorage'
import {
  House,
  ChartNoAxesColumn,
  Settings,
  LogOut,
  ChevronDown,
  type LucideIcon,
} from 'lucide-react'
import tarazMark from '../../assets/icons/icon.png'
import './Sidebar.css'
import DateTimeWidget from './DateTimeWidget'

type MenuItem = {
  id: string
  label: string
  icon: LucideIcon
}

const menuItems: MenuItem[] = [
  { id: 'dashboard', label: 'داشبورد', icon: House },
  { id: 'reports', label: 'گزارش‌ها', icon: ChartNoAxesColumn },
  { id: 'settings', label: 'تنظیمات', icon: Settings },
]

function Sidebar() {
  const [activeId, setActiveId] = useState('dashboard')
  const navigate = useNavigate()

  const user = tokenStorage.getUser()
  const initials = user?.fullName.trim().slice(0, 2) ?? ''

  const handleLogout = async () => {
  await authService.logout()
  navigate('/login', { replace: true })
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <img src={tarazMark} alt="" width={36} height={36} />
        <span>تراز | مغایرت گیری هوشمند فاکتورها</span>
      </div>

      <DateTimeWidget />

      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const Icon = item.icon
          return (
            <button
              key={item.id}
              className={
                item.id === activeId ? 'sidebar-item active' : 'sidebar-item'
              }
              onClick={() => setActiveId(item.id)}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </button>
          )
        })}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-user">
          <div className="sidebar-avatar">{initials}</div>
          <div className="sidebar-user-info">
            <strong>{user?.fullName}</strong>
            <small>{user?.role === 'Admin' ? 'مدیر سیستم' : 'کاربر'}</small>
          </div>
          <ChevronDown size={16} />
        </div>

        <button className="sidebar-item" onClick={handleLogout}>
          <LogOut size={20} />
          <span>خروج</span>
        </button>
      </div>
    </aside>
  )
}

export default Sidebar