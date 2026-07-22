import { useState, useEffect } from 'react'
import authService from '../api/authService'
import courseService from '../api/courseService'

function DashboardPage() {
  const [user] = useState(authService.getCurrentUser())
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const data = await courseService.getAllCourses()
        setCourses(data)
      } catch (err) {
        setError('Erro ao carregar cursos')
      } finally {
        setLoading(false)
      }
    }
    fetchCourses()
  }, [])

  return (
    <div>
      <h1 className="text-4xl font-bold text-gray-800 mb-8">Bem-vindo, {user?.fullName}!</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-gray-600 text-sm font-semibold">Cursos Disponíveis</h3>
          <p className="text-3xl font-bold text-primary mt-2">{courses.length}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-gray-600 text-sm font-semibold">Seu Papel</h3>
          <p className="text-3xl font-bold text-secondary mt-2">{user?.role}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-gray-600 text-sm font-semibold">Membro Desde</h3>
          <p className="text-lg font-bold text-gray-800 mt-2">{new Date(user?.createdAt).toLocaleDateString('pt-BR')}</p>
        </div>
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {loading ? (
        <div className="text-center py-8">Carregando...</div>
      ) : (
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Cursos Recentes</h2>
          {courses.length === 0 ? (
            <p className="text-gray-600">Nenhum curso disponível no momento.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {courses.slice(0, 4).map((course) => (
                <div key={course.id} className="border border-gray-200 rounded p-4 hover:shadow-lg transition">
                  <h3 className="font-bold text-gray-800">{course.title}</h3>
                  <p className="text-sm text-gray-600 mt-2">{course.description}</p>
                  <div className="flex justify-between items-center mt-4">
                    <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">{course.category}</span>
                    <span className="text-xs text-gray-500">{course.duration}h</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default DashboardPage
