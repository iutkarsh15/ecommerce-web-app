import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import API from '../services/api';
import { useCart } from '../context/CartContext';
import Loader from '../components/ui/Loader';
import { ChevronLeft, ShoppingCart, Info, Check } from 'lucide-react';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  // States
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const fetchProductDetails = async () => {
      setLoading(true);
      setError(null);
      try {
        const { data } = await API.get(`/products/${id}`);
        setProduct(data);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching product details:', err);
        setError('Failed to load product details. It may not exist.');
        setLoading(false);
      }
    };

    fetchProductDetails();
  }, [id]);

  const handleIncrement = () => {
    if (quantity < product.stock) {
      setQuantity(quantity + 1);
    }
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) return <Loader fullScreen={true} />;

  if (error) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <div className="bg-red-50 text-red-700 p-4 rounded-xl border border-red-150 inline-block font-medium">
          {error}
        </div>
        <div>
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-indigo-600 hover:text-indigo-800 font-semibold"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Back to Products</span>
          </Link>
        </div>
      </div>
    );
  }

  if (!product) return null;

  const isOutOfStock = product.stock <= 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Back button */}
      <div>
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-1.5 text-gray-500 hover:text-indigo-600 transition-colors font-medium cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>Back</span>
        </button>
      </div>

      {/* Product Details Section */}
      <div className="bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        {/* Left Col: Image */}
        <div className="relative rounded-2xl overflow-hidden bg-gray-50 aspect-square">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover object-center"
          />
          {isOutOfStock && (
            <div className="absolute inset-0 bg-black/45 backdrop-blur-[1px] flex items-center justify-center">
              <span className="bg-red-600 text-white font-bold text-base px-6 py-2 rounded-full shadow-lg">
                Out of Stock
              </span>
            </div>
          )}
        </div>

        {/* Right Col: Details */}
        <div className="flex flex-col justify-center space-y-6">
          <div className="space-y-3">
            <span className="inline-block bg-indigo-50 text-indigo-700 text-xs font-semibold px-3 py-1 rounded-full">
              {product.category}
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight leading-tight">
              {product.name}
            </h1>
            <div className="flex items-center gap-4">
              <span className="text-2xl sm:text-3xl font-black text-gray-900">₹{product.price.toLocaleString('en-IN')}</span>
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                product.stock > 5
                  ? 'bg-emerald-50 text-emerald-700'
                  : product.stock > 0
                  ? 'bg-amber-50 text-amber-700'
                  : 'bg-red-50 text-red-700'
              }`}>
                {product.stock > 5 ? `${product.stock} in stock` : product.stock > 0 ? `Only ${product.stock} left in stock` : 'Out of stock'}
              </span>
            </div>
          </div>

          <hr className="border-gray-100" />

          {/* Description */}
          <div className="space-y-2">
            <h3 className="text-gray-900 font-bold text-sm uppercase tracking-wider flex items-center gap-1.5">
              <Info className="h-4 w-4 text-indigo-600" />
              <span>Description</span>
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-line">
              {product.description}
            </p>
          </div>

          <hr className="border-gray-100" />

          {/* Add to Cart Actions */}
          {!isOutOfStock && (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-gray-700 text-sm font-semibold">Quantity:</span>
                <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden shadow-sm">
                  <button
                    onClick={handleDecrement}
                    disabled={quantity <= 1}
                    className="px-3 py-1.5 bg-gray-50 text-gray-600 hover:bg-gray-100 font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                  >
                    -
                  </button>
                  <span className="px-5 text-sm font-bold text-gray-800">{quantity}</span>
                  <button
                    onClick={handleIncrement}
                    disabled={quantity >= product.stock}
                    className="px-3 py-1.5 bg-gray-50 text-gray-600 hover:bg-gray-100 font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={handleAddToCart}
                  className={`w-full sm:w-auto min-w-[200px] flex items-center justify-center gap-2 font-bold py-3 px-8 rounded-xl transition-all shadow-md cursor-pointer ${
                    added
                      ? 'bg-emerald-600 text-white shadow-emerald-100'
                      : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-100'
                  }`}
                >
                  {added ? (
                    <>
                      <Check className="h-5 w-5" />
                      <span>Added to Cart!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="h-5 w-5" />
                      <span>Add to Cart</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {isOutOfStock && (
            <div className="bg-red-50 text-red-700 p-4 rounded-xl border border-red-100 text-sm font-semibold flex items-center gap-2">
              <Info className="h-4 w-4 shrink-0" />
              <span>We're sorry! This product is currently out of stock. Please check back later.</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
