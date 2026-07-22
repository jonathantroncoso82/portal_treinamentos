import client from './client';

const API_BASE = '/api/categories';

export const categoryService = {
  createCategory: async (name, description) => {
    const response = await client.post(API_BASE, {
      name,
      description,
    });
    return response.data;
  },

  getCategory: async (id) => {
    const response = await client.get(`${API_BASE}/${id}`);
    return response.data;
  },

  getAllCategories: async () => {
    const response = await client.get(API_BASE);
    return response.data;
  },

  updateCategory: async (id, name, description) => {
    const response = await client.put(`${API_BASE}/${id}`, {
      name,
      description,
    });
    return response.data;
  },

  deleteCategory: async (id) => {
    await client.delete(`${API_BASE}/${id}`);
  },
};
