import { Routes, Route, Navigate } from 'react-router-dom'
import LoginPage from './features/auth/pages/LoginPage'
import DashboardPage from './features/dashboard/pages/DashboardPage'
import MainLayout from './components/layout/MainLayout'
import ProtectedRoute from './components/layout/ProtectedRoute'
import './App.css'

function App() {
  return (
    <Routes>
      {/* صفحه‌ی لاگین: بدون سایدبار */}
      <Route path="/login" element={<LoginPage />} />

      {/* صفحات داخلی: فقط برای کاربر لاگین‌شده، با سایدبار */}
      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
        </Route>
      </Route>

      {/* هر آدرس دیگری به لاگین برود */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}

export default App