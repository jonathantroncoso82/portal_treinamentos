import client from './client';

const auditService = {
  getAllAuditLogs: async (page = 0, size = 10) => {
    try {
      const response = await client.get('/audit', {
        params: { page, size }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching audit logs:', error);
      throw error;
    }
  },

  getAuditLogsByUser: async (userId, page = 0, size = 10) => {
    try {
      const response = await client.get(`/audit/user/${userId}`, {
        params: { page, size }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching audit logs by user:', error);
      throw error;
    }
  },

  getAuditLogsByEntityType: async (entityType, page = 0, size = 10) => {
    try {
      const response = await client.get(`/audit/entity/${entityType}`, {
        params: { page, size }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching audit logs by entity type:', error);
      throw error;
    }
  },

  getAuditLogsByAction: async (action, page = 0, size = 10) => {
    try {
      const response = await client.get(`/audit/action/${action}`, {
        params: { page, size }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching audit logs by action:', error);
      throw error;
    }
  },

  getAuditLogsByDateRange: async (startDate, endDate) => {
    try {
      const response = await client.get('/audit/date-range', {
        params: { startDate, endDate }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching audit logs by date range:', error);
      throw error;
    }
  }
};

export default auditService;
