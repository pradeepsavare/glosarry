import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { orderAPI, glossaryAPI, adminAPI } from '../services/api';
import Loading from '../components/Loading';
import Alert from '../components/Alert';
import { BarChart, Package, ShoppingCart, TrendingUp } from 'lucide-react';
import { formatCurrency } from '../utils/helpers';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    totalItems: 0,
    totalUsers: 0,
  });
  const [recentOrders, setRecentOrders] = useState([]);
  const [recentUsers, setRecentUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch orders
      const ordersResponse = await orderAPI.getAllOrders({ limit: 10 });
      const orders = ordersResponse.data || [];

      // Fetch glossaries count
      const glossariesResponse = await glossaryAPI.getAll({ limit: 1 });
      const usersResponse = await adminAPI.getUsers();

      // Calculate stats
      const totalRevenue = orders.reduce((sum, order) => sum + (order.totalPrice || order.totalAmount || 0), 0);

      setStats({
        totalOrders: orders.length,
        totalRevenue,
        totalItems: glossariesResponse.data?.meta?.total || glossariesResponse.data?.length || 0,
        totalUsers: (usersResponse.data || []).length,
      });

      setRecentOrders(orders.slice(0, 5));
      setRecentUsers((usersResponse.data || []).slice(0, 5));
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold mb-8 text-gray-800">Admin Dashboard</h1>

        {error && (
          <Alert
            type="error"
            message={error}
            onClose={() => setError(null)}
          />
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Total Orders */}
          <div className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">Total Orders</p>
                <p className="text-4xl font-bold text-gray-800">{stats.totalOrders}</p>
              </div>
              <ShoppingCart className="text-blue-600" size={40} />
            </div>
          </div>

          {/* Total Revenue */}
          <div className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">Total Revenue</p>
                <p className="text-4xl font-bold text-gray-800">
                  {formatCurrency(stats.totalRevenue)}
                </p>
              </div>
              <TrendingUp className="text-green-600" size={40} />
            </div>
          </div>

          {/* Total Items */}
          <div className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">Glossary Items</p>
                <p className="text-4xl font-bold text-gray-800">{stats.totalItems}</p>
              </div>
              <Package className="text-purple-600" size={40} />
            </div>
          </div>

          {/* Analytics */}
          <div className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">Analytics</p>
                <p className="text-4xl font-bold text-gray-800">
                  {stats.totalOrders > 0
                    ? (stats.totalRevenue / stats.totalOrders).toFixed(0)
                    : 0}
                </p>
                <p className="text-xs text-gray-500 mt-1">Avg Order Value</p>
              </div>
              <BarChart className="text-orange-600" size={40} />
            </div>
          </div>
        </div>

        {/* Management Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Quick Actions */}
          <div className="card p-6">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Quick Actions</h2>
            <div className="space-y-3">
              <Link
                to="/admin/glossary/add"
                className="block w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition text-center font-medium"
              >
                + Add New Glossary Item
              </Link>
              <Link
                to="/glossary"
                className="block w-full bg-gray-200 text-gray-800 py-3 rounded-lg hover:bg-gray-300 transition text-center font-medium"
              >
                View All Items
              </Link>
              <Link
                to="/admin/orders"
                className="block w-full bg-gray-200 text-gray-800 py-3 rounded-lg hover:bg-gray-300 transition text-center font-medium"
              >
                Manage Orders
              </Link>
            </div>
          </div>

          {/* System Status */}
          <div className="card p-6">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">System Status</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Database</span>
                <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                  Connected
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">API Server</span>
                <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                  Running
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Cache</span>
                <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                  Active
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Last Sync</span>
                <span className="text-sm text-gray-700">Just now</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="card p-6">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Recent Users</h2>
            {recentUsers.length === 0 ? (
              <p className="text-gray-600 text-center py-8">No users yet</p>
            ) : (
              <div className="space-y-3">
                {recentUsers.map((user) => (
                  <div key={user.id} className="flex items-center justify-between rounded-lg border border-gray-200 px-4 py-3">
                    <div>
                      <p className="font-medium text-gray-800">{user.name}</p>
                      <p className="text-sm text-gray-600">{user.email}</p>
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-wide text-blue-600">{user.role}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="card p-6">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">User Overview</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-lg bg-blue-50 p-4">
                <p className="text-sm text-blue-700">Total Users</p>
                <p className="text-3xl font-bold text-blue-900">{stats.totalUsers}</p>
              </div>
              <div className="rounded-lg bg-green-50 p-4">
                <p className="text-sm text-green-700">Catalog Items</p>
                <p className="text-3xl font-bold text-green-900">{stats.totalItems}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="card p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Recent Orders</h2>
            <Link to="/admin/orders" className="text-blue-600 hover:text-blue-700 font-medium">
              View All
            </Link>
          </div>

          {recentOrders.length === 0 ? (
            <p className="text-gray-600 text-center py-8">No orders yet</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 text-gray-700 font-semibold">Order ID</th>
                    <th className="text-left py-3 text-gray-700 font-semibold">Date</th>
                    <th className="text-left py-3 text-gray-700 font-semibold">Status</th>
                    <th className="text-right py-3 text-gray-700 font-semibold">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order) => (
                    <tr key={order.id} className="border-b border-gray-200 hover:bg-gray-50">
                      <td className="py-3 text-gray-800 font-medium">#{order.id}</td>
                      <td className="py-3 text-gray-600">
                        {new Date(order.createdAt || order.orderDate).toLocaleDateString()}
                      </td>
                      <td className="py-3">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          order.status === 'DELIVERED'
                            ? 'bg-green-100 text-green-800'
                            : order.status === 'CANCELLED'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="py-3 text-right text-gray-800 font-medium">
                        {formatCurrency(order.totalAmount || 0)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
