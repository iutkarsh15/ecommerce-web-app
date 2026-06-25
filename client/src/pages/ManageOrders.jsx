import React, { useState, useEffect } from 'react';
import API from '../services/api';
import Loader from '../components/ui/Loader';
import { ShoppingBag, ChevronDown, ChevronUp, MapPin, Calendar, User as UserIcon, ListOrdered } from 'lucide-react';

const ManageOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expandedOrderId, setExpandedOrderId] = useState(null);
  const [statusLoadingMap, setStatusLoadingMap] = useState({});

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await API.get('/orders/admin/all');
      setOrders(data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching admin orders:', err);
      setError('Failed to fetch store orders list.');
      setLoading(false);
    }
  };

  const toggleExpand = (id) => {
    setExpandedOrderId(expandedOrderId === id ? null : id);
  };

  const handleStatusChange = async (orderId, newStatus) => {
    // Optimistic / Loading indicator set
    setStatusLoadingMap((prev) => ({ ...prev, [orderId]: true }));
    try {
      const { data } = await API.put(`/orders/admin/${orderId}/status`, { status: newStatus });
      
      // Update local state
      setOrders((prevOrders) =>
        prevOrders.map((order) => (order._id === orderId ? { ...order, status: data.status } : order))
      );
    } catch (err) {
      console.error('Error updating order status:', err);
      alert(err.response?.data?.message || 'Failed to update order status. Please try again.');
    } finally {
      setStatusLoadingMap((prev) => ({ ...prev, [orderId]: false }));
    }
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Pending':
        return 'bg-amber-50 text-amber-700 border-amber-100';
      case 'Processing':
        return 'bg-blue-50 text-blue-700 border-blue-100';
      case 'Shipped':
        return 'bg-indigo-50 text-indigo-700 border-indigo-100';
      case 'Delivered':
        return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      case 'Cancelled':
        return 'bg-red-50 text-red-700 border-red-100';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-100';
    }
  };

  if (loading) return <Loader fullScreen={true} />;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight flex items-center gap-2">
          <ListOrdered className="h-8 w-8 text-indigo-600" />
          <span>Manage Orders</span>
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          Review buyer orders, ship items, update statuses, or cancel transactions.
        </p>
      </div>

      {error ? (
        <div className="bg-red-50 border border-red-150 text-red-700 p-4 rounded-xl text-center text-sm font-medium">
          {error}
        </div>
      ) : orders.length === 0 ? (
        <div className="bg-white border border-gray-150 rounded-2xl p-16 text-center shadow-sm space-y-4 max-w-lg mx-auto">
          <div className="inline-flex p-4 bg-gray-50 text-gray-400 rounded-full">
            <ShoppingBag className="h-10 w-10" />
          </div>
          <div>
            <h3 className="text-gray-900 font-bold text-lg">No Orders Found</h3>
            <p className="text-gray-500 text-sm mt-1">
              There are currently no orders placed on the store. Check back later!
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => {
            const isExpanded = expandedOrderId === order._id;
            const isStatusLoading = statusLoadingMap[order._id] || false;
            return (
              <div
                key={order._id}
                className="bg-white border border-gray-150 rounded-2xl shadow-sm overflow-hidden hover:border-gray-300 transition-colors"
              >
                {/* Header Summary (Always Visible) */}
                <div
                  onClick={() => toggleExpand(order._id)}
                  className="p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer select-none"
                >
                  <div className="grid grid-cols-2 md:flex md:items-center gap-x-6 gap-y-2 text-sm">
                    <div>
                      <span className="text-gray-400 text-xs block uppercase font-bold tracking-wider">Order ID</span>
                      <span className="font-mono font-bold text-gray-800 text-xs">#{order._id}</span>
                    </div>

                    <div className="md:border-l md:border-gray-200 md:pl-6">
                      <span className="text-gray-400 text-xs block uppercase font-bold tracking-wider">Customer</span>
                      <span className="text-gray-700 font-semibold">{order.user?.name || 'Deleted User'}</span>
                    </div>

                    <div className="md:border-l md:border-gray-200 md:pl-6">
                      <span className="text-gray-400 text-xs block uppercase font-bold tracking-wider">Date</span>
                      <span className="text-gray-700 font-medium">{new Date(order.createdAt).toLocaleDateString()}</span>
                    </div>

                    <div className="md:border-l md:border-gray-200 md:pl-6">
                      <span className="text-gray-400 text-xs block uppercase font-bold tracking-wider">Total</span>
                      <span className="text-gray-900 font-extrabold">₹{order.totalAmount.toLocaleString('en-IN')}</span>
                    </div>
                  </div>

                  {/* Status Dropdown Control */}
                  <div className="flex items-center gap-3 justify-between md:justify-end" onClick={(e) => e.stopPropagation()}>
                    <div className="relative">
                      {isStatusLoading ? (
                        <span className="text-xs text-gray-400 flex items-center gap-1.5 px-3 py-1 bg-gray-50 border border-gray-100 rounded-lg">
                          <span className="h-3 w-3 border-2 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></span>
                          <span>Saving...</span>
                        </span>
                      ) : (
                        <select
                          value={order.status}
                          onChange={(e) => handleStatusChange(order._id, e.target.value)}
                          className={`text-xs font-bold border rounded-lg px-2.5 py-1 bg-white focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer ${getStatusStyle(
                            order.status
                          )}`}
                        >
                          <option value="Pending">Pending</option>
                          <option value="Processing">Processing</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Delivered">Delivered</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      )}
                    </div>
                    <button
                      onClick={() => toggleExpand(order._id)}
                      className="text-gray-400 hover:text-indigo-600 p-1.5 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer"
                    >
                      {isExpanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                    </button>
                  </div>
                </div>

                {/* Expanded Details Panel */}
                {isExpanded && (
                  <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-gray-50 space-y-6">
                    {/* Products Grid */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">Order Items</h4>
                      <div className="divide-y divide-gray-50 bg-gray-50/50 rounded-xl px-4 py-2 border border-gray-100">
                        {order.items.map((item) => (
                          <div key={item.product} className="py-3 flex items-center justify-between text-sm gap-4">
                            <div className="flex items-center gap-3 min-w-0">
                              <img
                                src={item.image}
                                alt={item.name}
                                className="h-10 w-10 object-cover rounded-lg border border-gray-100 shrink-0"
                              />
                              <p className="font-semibold text-gray-800 truncate">{item.name}</p>
                            </div>
                            <div className="text-right shrink-0">
                              <span className="text-gray-500 font-medium text-xs">x{item.quantity}</span>
                              <span className="ml-3 font-bold text-gray-900">₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Customer & Delivery details */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm bg-indigo-50/20 border border-indigo-50/50 p-4 rounded-xl">
                      <div className="space-y-2">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-800 flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5" />
                          <span>Delivery Address</span>
                        </h4>
                        <div className="text-gray-600 pl-5 leading-relaxed">
                          <p>{order.shippingAddress.address}</p>
                          <p>
                            {order.shippingAddress.city}, {order.shippingAddress.postalCode}
                          </p>
                          <p>{order.shippingAddress.country}</p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-800 flex items-center gap-1.5">
                          <UserIcon className="h-3.5 w-3.5" />
                          <span>Customer Details</span>
                        </h4>
                        <div className="text-gray-600 pl-5 space-y-1">
                          <p>
                            <span className="font-semibold">Name:</span> {order.user?.name || 'N/A'}
                          </p>
                          <p>
                            <span className="font-semibold">Email:</span> {order.user?.email || 'N/A'}
                          </p>
                          <p>
                            <span className="font-semibold">Payment:</span> {order.paymentMethod}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ManageOrders;
