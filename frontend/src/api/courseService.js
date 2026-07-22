import client from './client'

const courseService = {
  getAllCourses: async () => {
    const response = await client.get('/courses')
    return response.data
  },

  getCourseById: async (id) => {
    const response = await client.get(`/courses/${id}`)
    return response.data
  },

  getCoursesByStatus: async (status) => {
    const response = await client.get(`/courses/status/${status}`)
    return response.data
  },

  createCourse: async (courseData) => {
    const response = await client.post('/courses', courseData)
    return response.data
  },

  updateCourse: async (id, courseData) => {
    const response = await client.put(`/courses/${id}`, courseData)
    return response.data
  },

  deleteCourse: async (id) => {
    await client.delete(`/courses/${id}`)
  },
}

export default courseService
