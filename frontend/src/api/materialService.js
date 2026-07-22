import client from './client';

const API_BASE = '/api/materials';

export const materialService = {
  createMaterial: async (courseId, title, description, materialType, sequenceOrder) => {
    const response = await client.post(API_BASE, {
      courseId,
      title,
      description,
      materialType,
      sequenceOrder,
    });
    return response.data;
  },

  uploadFile: async (materialId, file) => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await client.post(`${API_BASE}/${materialId}/upload`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  getMaterial: async (id) => {
    const response = await client.get(`${API_BASE}/${id}`);
    return response.data;
  },

  getMaterialsByCourse: async (courseId) => {
    const response = await client.get(`${API_BASE}/course/${courseId}`);
    return response.data;
  },

  updateMaterial: async (id, title, description, materialType, sequenceOrder) => {
    const response = await client.put(`${API_BASE}/${id}`, {
      title,
      description,
      materialType,
      sequenceOrder,
    });
    return response.data;
  },

  deleteMaterial: async (id) => {
    await client.delete(`${API_BASE}/${id}`);
  },

  downloadFile: (fileName) => {
    return `${API_BASE}/download/${fileName}`;
  },
};
