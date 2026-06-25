import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../services/api';
import Loader from '../components/ui/Loader';
import { LayoutDashboard, ShoppingCart, Tag, IndianRupee, PackageOpen, ArrowRight, UserCheck } from 'lucide-react';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalRevenue: 0,
    totalOrders: 0,
    totalProducts: 0,
    pendingOrders: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDashboardStats = async () => {
      try {
        setLoading(true);
        // Fetch all orders and products to compute metrics
        const [ordersRes, productsRes] = await Promise.all([
          API.get('/orders/admin/all'),
          API.get('/products'),
        ]);

        const orders = ordersRes.data;
        const products = productsRes.data;

        // Calculate total revenue from non-cancelled orders
        const revenue = orders
          .filter((order) => order.status !== 'Cancelled')
          .reduce((sum, order) => sum + order.totalAmount, 0);

        const pending = orders.filter((order) => order.status === 'Pending').length;

        setStats({
          totalRevenue: revenue,
          totalOrders: orders.length,
          totalProducts: products.length,
          pendingOrders: pending,
        });

        setLoading(false);
      } catch (err) {
        console.error('Error fetching admin dashboard stats:', err);
        setError('Failed to compute dashboard metrics.');
        setLoading(false);
      }
    };

    fetchDashboardStats();
  }, []);

  if (loading) return <Loader fullScreen={true} />;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight flex items-center gap-2">
          <LayoutDashboard className="h-8 w-8 text-indigo-600" />
          <span>Admin Dashboard</span>
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          Store overview, performance metrics, and inventory control.
        </p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-150 text-red-700 p-4 rounded-xl text-center text-sm font-medium">
          {error}
        </div>
      )}

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Revenue */}
        <div className="bg-white border border-gray-100 p-6 rounded-2xl shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-gray-400 text-xs font-bold uppercase tracking-wider block">Total Revenue</span>
            <span className="text-2xl font-black text-gray-900">₹{stats.totalRevenue.toLocaleString('en-IN')}</span>
          </div>
          <div className="bg-emerald-50 text-emerald-600 p-3 rounded-xl">
            <IndianRupee className="h-6 w-6" />
          </div>
        </div>

        {/* Total Orders */}
        <div className="bg-white border border-gray-100 p-6 rounded-2xl shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-gray-400 text-xs font-bold uppercase tracking-wider block">Total Orders</span>
            <span className="text-2xl font-black text-gray-900">{stats.totalOrders}</span>
          </div>
          <div className="bg-indigo-50 text-indigo-600 p-3 rounded-xl">
            <ShoppingCart className="h-6 w-6" />
          </div>
        </div>

        {/* Products Count */}
        <div className="bg-white border border-gray-100 p-6 rounded-2xl shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-gray-400 text-xs font-bold uppercase tracking-wider block">Active Products</span>
            <span className="text-2xl font-black text-gray-900">{stats.totalProducts}</span>
          </div>
          <div className="bg-purple-50 text-purple-600 p-3 rounded-xl">
            <Tag className="h-6 w-6" />
          </div>
        </div>

        {/* Pending Orders */}
        <div className="bg-white border border-gray-100 p-6 rounded-2xl shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-gray-400 text-xs font-bold uppercase tracking-wider block">Pending Orders</span>
            <span className="text-2xl font-black text-gray-900">{stats.pendingOrders}</span>
          </div>
          <div className="bg-amber-50 text-amber-600 p-3 rounded-xl">
            <PackageOpen className="h-6 w-6" />
          </div>
        </div>
      </div>

      {/* Admin Operations Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
        {/* Inventory Shortcut Card */}
        <div className="bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col justify-between h-full space-y-6">
          <div className="space-y-2">
            <span className="inline-block bg-purple-50 text-purple-700 text-xs font-bold px-3 py-1 rounded-full">
              Inventory Control
            </span>
            <h2 className="text-xl font-bold text-gray-900">Manage Catalog</h2>
            <p className="text-gray-500 text-sm leading-relaxed">
              Create new items, restock quantities, rewrite descriptions, change prices, and remove discontinued items from the customer catalog.
            </p>
          </div>
          <Link
            to="/admin/products"
            className="inline-flex items-center gap-1.5 text-purple-600 hover:text-purple-800 font-bold text-sm w-fit"
          >
            <span>Go to Catalog Management</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Orders Processing Card */}
        <div className="bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col justify-between h-full space-y-6">
          <div className="space-y-2">
            <span className="inline-block bg-indigo-50 text-indigo-700 text-xs font-bold px-3 py-1 rounded-full">
              Order Processing
            </span>
            <h2 className="text-xl font-bold text-gray-900">Manage Orders</h2>
            <p className="text-gray-500 text-sm leading-relaxed">
              Monitor incoming purchases, view shipping destinations, and update order statuses (Processing, Shipped, Delivered, Cancelled) to trigger updates.
            </p>
          </div>
          <Link
            to="/admin/orders"
            className="inline-flex items-center gap-1.5 text-indigo-600 hover:text-indigo-800 font-bold text-sm w-fit"
          >
            <span>Go to Orders Processor</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
