import { Outlet, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import authService from '../api/authService'

function Layout() {
  const navigate = useNavigate()
  const [user] = useState(authService.getCurrentUser())
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLogout = () => {
    authService.logout()
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-primary">Capacitações</h1>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="/dashboard" className="text-gray-700 hover:text-primary">Dashboard</a>
              <a href="/courses" className="text-gray-700 hover:text-primary">Cursos</a>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-700">{user?.fullName}</span>
              <button
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
