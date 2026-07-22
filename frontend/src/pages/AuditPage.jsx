import React, { useState, useEffect } from 'react';
import auditService from '../api/auditService';
import Layout from '../components/Layout';

const AuditPage = () => {
  const [auditLogs, setAuditLogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filterType, setFilterType] = useState('all');
  const [filterValue, setFilterValue] = useState('');
  const [currentPage, setCurrentPage] = useState(0);
  const [pageSize] = useState(10);

  useEffect(() => {
    fetchAuditLogs();
  }, [currentPage, filterType, filterValue]);

  const fetchAuditLogs = async () => {
    try {
      setLoading(true);
      let data;

      if (filterType === 'all') {
        data = await auditService.getAllAuditLogs(currentPage, pageSize);
      } else if (filterType === 'user' && filterValue) {
        data = await auditService.getAuditLogsByUser(filterValue, currentPage, pageSize);
      } else if (filterType === 'entity' && filterValue) {
        data = await auditService.getAuditLogsByEntityType(filterValue, currentPage, pageSize);
      } else if (filterType === 'action' && filterValue) {
        data = await auditService.getAuditLogsByAction(filterValue, currentPage, pageSize);
      } else {
        data = await auditService.getAllAuditLogs(currentPage, pageSize);
      }

      setAuditLogs(data.content || []);
      setError(null);
    } catch (err) {
      setError('Failed to load audit logs');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    setFilterType(e.target.value);
    setFilterValue('');
    setCurrentPage(0);
  };

  const handleFilterValueChange = (e) => {
    setFilterValue(e.target.value);
    setCurrentPage(0);
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('pt-BR', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const getActionBadgeColor = (action) => {
    switch (action) {
      case 'CREATE':
        return 'bg-green-100 text-green-800';
      case 'UPDATE':
        return 'bg-blue-100 text-blue-800';
      case 'DELETE':
        return 'bg-red-100 text-red-800';
      case 'VIEW':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-yellow-100 text-yellow-800';
    }
  };

  return (
    <Layout>
      <div className="p-6">
        <h1 className="text-3xl font-bold mb-8 text-gray-800">Audit Logs</h1>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-lg font-bold mb-4 text-gray-800">Filters</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Filter By</label>
              <select
                value={filterType}
                onChange={handleFilterChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              >
                <option value="all">All Logs</option>
                <option value="user">User ID</option>
                <option value="entity">Entity Type</option>
                <option value="action">Action</option>
              </select>
            </div>
            {filterType !== 'all' && (
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Value</label>
                <input
                  type="text"
                  value={filterValue}
                  onChange={handleFilterValueChange}
                  placeholder={`Enter ${filterType}...`}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                />
              </div>
            )}
          </div>
        </div>

        {loading && (
          <div className="flex justify-center items-center h-64">
            <div className="text-xl text-gray-600">Loading audit logs...</div>
          </div>
        )}

        {!loading && auditLogs.length === 0 && (
          <div className="bg-gray-100 rounded-lg p-8 text-center">
            <p className="text-gray-600 text-lg">No audit logs found.</p>
          </div>
        )}

        {!loading && auditLogs.length > 0 && (
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-gray-800 font-semibold">Timestamp</th>
                  <th className="px-6 py-3 text-left text-gray-800 font-semibold">Action</th>
                  <th className="px-6 py-3 text-left text-gray-800 font-semibold">Entity Type</th>
                  <th className="px-6 py-3 text-left text-gray-800 font-semibold">User ID</th>
                  <th className="px-6 py-3 text-left text-gray-800 font-semibold">IP Address</th>
                  <th className="px-6 py-3 text-left text-gray-800 font-semibold">Details</th>
                </tr>
              </thead>
              <tbody>
                {auditLogs.map((log) => (
                  <tr key={log.id} className="border-b hover:bg-gray-50">
                    <td className="px-6 py-4 text-gray-800 text-sm">{formatDate(log.timestamp)}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getActionBadgeColor(log.action)}`}>
                        {log.action}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-800">{log.entityType}</td>
                    <td className="px-6 py-4 text-gray-800">{log.userId}</td>
                    <td className="px-6 py-4 text-gray-800 text-sm">{log.ipAddress}</td>
                    <td className="px-6 py-4 text-gray-800 text-sm truncate max-w-xs" title={log.details}>
                      {log.details || 'N/A'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default AuditPage;
