import client from './client';

const API_BASE = '/api/progress';

export const progressService = {
  initializeProgress: async (userId, courseId) => {
    const response = await client.post(`${API_BASE}/initialize`, null, {
      params: {
        userId,
        courseId,
      },
    });
    return response.data;
  },

  updateProgress: async (userId, courseId, materialsCompleted) => {
    const response = await client.put(`${API_BASE}/update`, null, {
      params: {
        userId,
        courseId,
        materialsCompleted,
      },
    });
    return response.data;
  },

  getProgress: async (userId, courseId) => {
    const response = await client.get(API_BASE, {
      params: {
        userId,
        courseId,
      },
    });
    return response.data;
  },

  getUserProgress: async (userId) => {
    const response = await client.get(`${API_BASE}/user/${userId}`);
    return response.data;
  },

  getCourseProgress: async (courseId) => {
    const response = await client.get(`${API_BASE}/course/${courseId}`);
    return response.data;
  },

  deleteProgress: async (userId, courseId) => {
    await client.delete(API_BASE, {
      params: {
        userId,
        courseId,
      },
    });
  },
};
