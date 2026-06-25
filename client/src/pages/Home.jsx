import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../services/api';
import ProductCard from '../components/products/ProductCard';
import Loader from '../components/ui/Loader';
import { ArrowRight, ShieldCheck, Truck, RotateCcw, Sparkles } from 'lucide-react';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        const { data } = await API.get('/products');
        // Get the first 4 products for featured section
        setProducts(data.slice(0, 4));
        setLoading(false);
      } catch (err) {
        console.error('Error fetching featured products:', err);
        setError('Could not load featured products. Please try again later.');
        setLoading(false);
      }
    };

    fetchFeaturedProducts();
  }, []);

  const handleCategoryClick = (category) => {
    navigate(`/products?category=${category}`);
  };

  const categories = [
    { name: 'Electronics', count: '4 Items', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300' },
    { name: 'Fashion', count: '2 Items', image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=300' },
    { name: 'Home & Living', count: '3 Items', image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=300' },
  ];

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-950 via-slate-900 to-teal-950 text-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(16,185,129,0.15),transparent)] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-semibold px-3 py-1.5 rounded-full">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Summer Sale Is Live!</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-none">
              Elevate Your <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">Everyday</span> Shopping
            </h1>
            <p className="text-slate-300 text-base sm:text-lg max-w-xl mx-auto lg:mx-0">
              Discover curated premium essentials across electronics, contemporary fashion, and modern home decor. Curated for performance and durability.
            </p>
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
              <Link
                to="/products"
                className="inline-flex items-center justify-center gap-2 bg-indigo-600 text-white font-semibold py-3 px-6 rounded-xl hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-950/50"
              >
                <span>Browse Products</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/products?category=Electronics"
                className="inline-flex items-center justify-center border border-slate-700 text-slate-200 font-semibold py-3 px-6 rounded-xl hover:bg-slate-800/50 transition-colors"
              >
                View Electronics
              </Link>
            </div>
          </div>
          <div className="hidden lg:block relative justify-self-center">
            <div className="w-[450px] h-[450px] rounded-3xl bg-gradient-to-tr from-emerald-500 to-teal-600 opacity-20 blur-2xl absolute -inset-4"></div>
            <img
              src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80"
              alt="Featured product"
              className="relative rounded-2xl shadow-2xl w-full max-w-md object-cover aspect-square border border-slate-700/50"
            />
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 py-8 px-6 bg-white border border-gray-100 rounded-2xl shadow-sm">
          <div className="flex items-center gap-4">
            <div className="bg-indigo-50 p-3 rounded-xl">
              <Truck className="h-6 w-6 text-indigo-600" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-sm">Free & Fast Delivery</h3>
              <p className="text-gray-500 text-xs mt-0.5">On all orders above ₹1,999</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="bg-indigo-50 p-3 rounded-xl">
              <ShieldCheck className="h-6 w-6 text-indigo-600" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-sm">Cash on Delivery</h3>
              <p className="text-gray-500 text-xs mt-0.5">Pay safely at your doorstep</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="bg-indigo-50 p-3 rounded-xl">
              <RotateCcw className="h-6 w-6 text-indigo-600" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-sm">Easy 30-Day Returns</h3>
              <p className="text-gray-500 text-xs mt-0.5">Hassle-free moneyback policy</p>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Category */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center space-y-3 mb-10">
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Shop by Category</h2>
          <p className="text-gray-500 text-sm max-w-md">Find the perfect products curated for your specific everyday needs.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <div
              key={cat.name}
              onClick={() => handleCategoryClick(cat.name)}
              className="group relative h-48 rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors z-10"></div>
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 z-20 flex flex-col justify-end p-6">
                <h3 className="text-white text-xl font-bold">{cat.name}</h3>
                <span className="text-slate-200 text-xs mt-1 inline-flex items-center gap-1">
                  <span>Explore products</span>
                  <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-10">
          <div className="space-y-2">
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Featured Products</h2>
            <p className="text-gray-500 text-sm">Explore our trending items and new store arrivals.</p>
          </div>
          <Link
            to="/products"
            className="text-indigo-600 hover:text-indigo-800 font-semibold text-sm flex items-center gap-1"
          >
            <span>View All</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {loading ? (
          <Loader />
        ) : error ? (
          <div className="bg-red-50 text-red-700 p-4 rounded-xl border border-red-150 text-center text-sm font-medium">
            {error}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
