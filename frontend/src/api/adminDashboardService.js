import client from './client';

const adminDashboardService = {
  getDashboardMetrics: async () => {
    try {
      const response = await client.get('/admin/dashboard/metrics');
      return response.data;
    } catch (error) {
      console.error('Error fetching dashboard metrics:', error);
      throw error;
    }
  }
};

export default adminDashboardService;
