import React, { useState, useEffect } from 'react';
import adminDashboardService from '../api/adminDashboardService';
import Layout from '../components/Layout';

const AdminDashboardPage = () => {
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchMetrics();
  }, []);

  const fetchMetrics = async () => {
    try {
      setLoading(true);
      const data = await adminDashboardService.getDashboardMetrics();
      setMetrics(data);
      setError(null);
    } catch (err) {
      setError('Failed to load dashboard metrics');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="flex justify-center items-center h-screen">
          <div className="text-xl text-gray-600">Loading dashboard...</div>
        </div>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout>
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="p-6">
        <h1 className="text-3xl font-bold mb-8 text-gray-800">Admin Dashboard</h1>

        {metrics && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Total Users Card */}
            <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-semibold">Total Users</p>
                  <p className="text-3xl font-bold text-gray-800 mt-2">{metrics.totalUsers}</p>
                </div>
                <div className="text-blue-500 text-4xl">👥</div>
              </div>
            </div>

            {/* Total Courses Card */}
            <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-semibold">Total Courses</p>
                  <p className="text-3xl font-bold text-gray-800 mt-2">{metrics.totalCourses}</p>
                </div>
                <div className="text-green-500 text-4xl">📚</div>
              </div>
            </div>

            {/* Total Categories Card */}
            <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-semibold">Total Categories</p>
                  <p className="text-3xl font-bold text-gray-800 mt-2">{metrics.totalCategories}</p>
                </div>
                <div className="text-purple-500 text-4xl">📂</div>
              </div>
            </div>

            {/* Total Materials Card */}
            <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-yellow-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-semibold">Total Materials</p>
                  <p className="text-3xl font-bold text-gray-800 mt-2">{metrics.totalMaterials}</p>
                </div>
                <div className="text-yellow-500 text-4xl">📄</div>
              </div>
            </div>

            {/* Active Enrollments Card */}
            <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-indigo-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-semibold">Active Enrollments</p>
                  <p className="text-3xl font-bold text-gray-800 mt-2">{metrics.activeEnrollments}</p>
                </div>
                <div className="text-indigo-500 text-4xl">✅</div>
              </div>
            </div>

            {/* Completed Enrollments Card */}
            <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-teal-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-semibold">Completed Enrollments</p>
                  <p className="text-3xl font-bold text-gray-800 mt-2">{metrics.completedEnrollments}</p>
                </div>
                <div className="text-teal-500 text-4xl">🏆</div>
              </div>
            </div>

            {/* Average Completion Rate Card */}
            <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-red-500 md:col-span-2 lg:col-span-1">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-semibold">Avg Completion Rate</p>
                  <p className="text-3xl font-bold text-gray-800 mt-2">{metrics.averageCompletionRate.toFixed(2)}%</p>
                </div>
                <div className="text-red-500 text-4xl">📊</div>
              </div>
            </div>

            {/* User Engagement Rate Card */}
            <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-pink-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-semibold">User Engagement Rate</p>
                  <p className="text-3xl font-bold text-gray-800 mt-2">{metrics.userEngagementRate.toFixed(2)}%</p>
                </div>
                <div className="text-pink-500 text-4xl">💪</div>
              </div>
            </div>

            {/* Recent Audit Logs Card */}
            <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-orange-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-semibold">Recent Audit Logs</p>
                  <p className="text-3xl font-bold text-gray-800 mt-2">{metrics.recentAuditLogsCount}</p>
                </div>
                <div className="text-orange-500 text-4xl">🔍</div>
              </div>
            </div>
          </div>
        )}

        <div className="mt-8 flex justify-center">
          <button
            onClick={fetchMetrics}
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-6 rounded-lg transition duration-200"
          >
            Refresh Metrics
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default AdminDashboardPage;
