import React, { useState, useEffect } from 'react';
import reportService from '../api/reportService';
import Layout from '../components/Layout';

const ReportsPage = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    reportType: 'COMPLIANCE',
    startDate: '',
    endDate: ''
  });
  const [currentPage, setCurrentPage] = useState(0);
  const [pageSize] = useState(10);

  useEffect(() => {
    fetchReports();
  }, [currentPage]);

  const fetchReports = async () => {
    try {
      setLoading(true);
      const data = await reportService.getAllReports(currentPage, pageSize);
      setReports(data.content || []);
      setError(null);
    } catch (err) {
      setError('Failed to load reports');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateReport = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const userId = localStorage.getItem('userId') || 1;
      await reportService.generateReport(
        formData.reportType,
        userId,
        formData.startDate || null,
        formData.endDate || null
      );
      setShowForm(false);
      setFormData({ reportType: 'COMPLIANCE', startDate: '', endDate: '' });
      fetchReports();
      setError(null);
    } catch (err) {
      setError('Failed to generate report');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('pt-BR', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <Layout>
      <div className="p-6">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Compliance Reports</h1>
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-6 rounded-lg transition duration-200"
          >
            {showForm ? 'Cancel' : 'Generate Report'}
          </button>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        {showForm && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h2 className="text-xl font-bold mb-4 text-gray-800">Generate New Report</h2>
            <form onSubmit={handleGenerateReport}>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Report Type</label>
                  <select
                    name="reportType"
                    value={formData.reportType}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                  >
                    <option value="COMPLIANCE">Compliance</option>
                    <option value="PERFORMANCE">Performance</option>
                    <option value="ENGAGEMENT">Engagement</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Start Date</label>
                  <input
                    type="datetime-local"
                    name="startDate"
                    value={formData.startDate}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">End Date</label>
                  <input
                    type="datetime-local"
                    name="endDate"
                    value={formData.endDate}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-6 rounded-lg transition duration-200 disabled:opacity-50"
              >
                {loading ? 'Generating...' : 'Generate'}
              </button>
            </form>
          </div>
        )}

        {loading && !showForm && (
          <div className="flex justify-center items-center h-64">
            <div className="text-xl text-gray-600">Loading reports...</div>
          </div>
        )}

        {!loading && reports.length === 0 && (
          <div className="bg-gray-100 rounded-lg p-8 text-center">
            <p className="text-gray-600 text-lg">No reports available yet.</p>
          </div>
        )}

        {!loading && reports.length > 0 && (
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-gray-800 font-semibold">Report Type</th>
                  <th className="px-6 py-3 text-left text-gray-800 font-semibold">Generated At</th>
                  <th className="px-6 py-3 text-left text-gray-800 font-semibold">Total Users</th>
                  <th className="px-6 py-3 text-left text-gray-800 font-semibold">Completion Rate</th>
                  <th className="px-6 py-3 text-left text-gray-800 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {reports.map((report) => (
                  <tr key={report.id} className="border-b hover:bg-gray-50">
                    <td className="px-6 py-4 text-gray-800">{report.reportType}</td>
                    <td className="px-6 py-4 text-gray-800">{formatDate(report.generatedAt)}</td>
                    <td className="px-6 py-4 text-gray-800">{report.totalUsers}</td>
                    <td className="px-6 py-4 text-gray-800">{report.averageCompletionRate.toFixed(2)}%</td>
                    <td className="px-6 py-4">
                      <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                        {report.status}
                      </span>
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

export default ReportsPage;
