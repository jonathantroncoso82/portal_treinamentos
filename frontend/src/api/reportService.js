import client from './client';

const reportService = {
  generateReport: async (reportType, generatedBy, startDate, endDate) => {
    try {
      const response = await client.post('/reports/generate', null, {
        params: {
          reportType,
          generatedBy,
          startDate,
          endDate
        }
      });
      return response.data;
    } catch (error) {
      console.error('Error generating report:', error);
      throw error;
    }
  },

  getAllReports: async (page = 0, size = 10) => {
    try {
      const response = await client.get('/reports', {
        params: { page, size }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching reports:', error);
      throw error;
    }
  },

  getReportsByType: async (reportType, page = 0, size = 10) => {
    try {
      const response = await client.get(`/reports/type/${reportType}`, {
        params: { page, size }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching reports by type:', error);
      throw error;
    }
  },

  getReportById: async (id) => {
    try {
      const response = await client.get(`/reports/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching report:', error);
      throw error;
    }
  },

  getReportsByDateRange: async (startDate, endDate) => {
    try {
      const response = await client.get('/reports/date-range', {
        params: { startDate, endDate }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching reports by date range:', error);
      throw error;
    }
  }
};

export default reportService;
