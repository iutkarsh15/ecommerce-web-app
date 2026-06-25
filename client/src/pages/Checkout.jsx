import React, { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import API from '../services/api';
import { MapPin, CreditCard, ShoppingBag, AlertCircle } from 'lucide-react';

const Checkout = () => {
  const { cart, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  // Redirect if cart is empty
  if (cart.length === 0) {
    return <Navigate to="/cart" replace />;
  }

  // Address states
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('');

  // Status states
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!address || !city || !postalCode || !country) {
      setError('Please fill in all shipping details');
      return;
    }

    setLoading(true);
    setError(null);

    const orderPayload = {
      items: cart.map((item) => ({
        product: item.product,
        name: item.name,
        quantity: item.quantity,
        price: item.price,
        image: item.image,
      })),
      shippingAddress: {
        address,
        city,
        postalCode,
        country,
      },
      totalAmount: cartTotal,
    };

    try {
      await API.post('/orders', orderPayload);
      clearCart(); // Reset cart state
      navigate('/my-orders'); // Route to order tracking page
    } catch (err) {
      console.error('Checkout error:', err);
      setError(err.response?.data?.message || 'Failed to place order. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Checkout</h1>
        <p className="text-gray-500 text-sm mt-1">Provide your delivery details and place your order.</p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-150 text-red-700 p-4 rounded-xl flex items-start gap-2.5 text-sm font-medium">
          <AlertCircle className="h-5 w-5 shrink-0 text-red-600" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left Col: Form fields */}
        <div className="lg:col-span-2 space-y-6">
          {/* Shipping details */}
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm space-y-4">
            <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2 border-b border-gray-50 pb-3">
              <MapPin className="h-5 w-5 text-indigo-600" />
              <span>Shipping Address</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2 space-y-1.5">
                <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">Street Address</label>
                <input
                  type="text"
                  required
                  placeholder="Flat No. 405, Block B, Green Heights"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="block w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm shadow-sm transition-all"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">City</label>
                <input
                  type="text"
                  required
                  placeholder="Mumbai"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="block w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm shadow-sm transition-all"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">Postal Code</label>
                <input
                  type="text"
                  required
                  placeholder="400001"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  className="block w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm shadow-sm transition-all"
                />
              </div>

              <div className="md:col-span-2 space-y-1.5">
                <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">Country</label>
                <input
                  type="text"
                  required
                  placeholder="India"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="block w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm shadow-sm transition-all"
                />
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm space-y-4">
            <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2 border-b border-gray-50 pb-3">
              <CreditCard className="h-5 w-5 text-indigo-600" />
              <span>Payment Method</span>
            </h2>
            <div className="flex items-center gap-3 border border-indigo-100 bg-indigo-50/50 p-4 rounded-xl">
              <input
                type="radio"
                checked
                readOnly
                className="h-4 w-4 text-indigo-600 border-gray-300 focus:ring-indigo-500"
              />
              <div>
                <p className="text-gray-900 font-semibold text-sm">Cash on Delivery (COD)</p>
                <p className="text-gray-500 text-xs mt-0.5">Pay with cash when your package is delivered to your door.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Col: Summary and Order submission */}
        <div className="lg:col-span-1">
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm space-y-6">
            <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2 border-b border-gray-50 pb-3">
              <ShoppingBag className="h-5 w-5 text-indigo-600" />
              <span>Review Items</span>
            </h2>

            {/* List mini products */}
            <div className="space-y-3 max-h-48 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div key={item.product} className="flex justify-between items-center text-xs gap-3">
                  <div className="flex items-center gap-2 min-w-0">
                    <img src={item.image} alt={item.name} className="h-8 w-8 object-cover rounded-md border shrink-0" />
                    <p className="text-gray-700 truncate font-medium">{item.name}</p>
                  </div>
                  <span className="text-gray-400 shrink-0 font-medium">x{item.quantity}</span>
                  <span className="text-gray-900 font-bold shrink-0">₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                </div>
              ))}
            </div>

            <hr className="border-gray-50" />

            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-gray-500">
                <span>Subtotal</span>
                <span className="font-semibold text-gray-900">₹{cartTotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-gray-500">
                <span>Shipping</span>
                <span className="text-emerald-600 font-bold uppercase text-xs">Free</span>
              </div>
              <div className="flex justify-between text-base font-extrabold text-gray-900 pt-2 border-t border-gray-50">
                <span>Total Amount</span>
                <span>₹{cartTotal.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white font-bold py-3.5 rounded-xl hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-100 disabled:opacity-55 disabled:cursor-not-allowed cursor-pointer text-sm"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="h-4 w-4 border-2 border-indigo-200 border-t-white rounded-full animate-spin"></span>
                  <span>Placing Order...</span>
                </span>
              ) : (
                <span>Confirm & Place Order</span>
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Checkout;
