import { Navigate, Outlet } from 'react-router-dom'
import { tokenStorage } from '../../services/api/tokenStorage'

function ProtectedRoute() {
  return tokenStorage.getRefresh() ? <Outlet /> : <Navigate to="/login" replace />
}

export default ProtectedRoute