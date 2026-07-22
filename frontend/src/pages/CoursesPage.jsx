import { useState, useEffect } from 'react'
import courseService from '../api/courseService'

function CoursesPage() {
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState('PUBLISHED')

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true)
        const data = await courseService.getCoursesByStatus(filter)
        setCourses(data)
      } catch (err) {
        setError('Erro ao carregar cursos')
      } finally {
        setLoading(false)
      }
    }
    fetchCourses()
  }, [filter])

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800">Cursos</h1>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="PUBLISHED">Publicados</option>
          <option value="DRAFT">Rascunhos</option>
          <option value="ARCHIVED">Arquivados</option>
        </select>
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {loading ? (
        <div className="text-center py-8">Carregando cursos...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.length === 0 ? (
            <div className="col-span-full text-center py-8 text-gray-600">
              Nenhum curso encontrado nesta categoria.
            </div>
          ) : (
            courses.map((course) => (
              <div key={course.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition overflow-hidden">
                <div className="bg-gradient-to-r from-primary to-secondary h-32"></div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{course.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{course.description}</p>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-xs bg-blue-100 text-blue-800 px-3 py-1 rounded-full">{course.category}</span>
                    <span className="text-sm text-gray-500 font-semibold">{course.duration}h</span>
                  </div>
                  <button className="w-full bg-primary hover:bg-blue-600 text-white font-bold py-2 px-4 rounded transition">
                    Acessar Curso
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  )
}

export default CoursesPage
