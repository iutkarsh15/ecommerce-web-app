import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { ShoppingCart, Eye } from 'lucide-react';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const isOutOfStock = product.stock <= 0;

  return (
    <div className="group bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-all duration-300 flex flex-col h-full">
      {/* Product Image Wrapper */}
      <div className="relative aspect-square overflow-hidden bg-gray-50">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {/* Category Badge */}
        <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm text-gray-700 text-xs font-semibold px-2.5 py-1 rounded-full shadow-sm">
          {product.category}
        </span>
        {/* Out of Stock Overlay */}
        {isOutOfStock && (
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px] flex items-center justify-center">
            <span className="bg-red-600 text-white font-bold text-sm px-4 py-1.5 rounded-full shadow-md">
              Out of Stock
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-gray-900 font-semibold hover:text-indigo-600 transition-colors line-clamp-1">
          <Link to={`/products/${product._id}`}>{product.name}</Link>
        </h3>
        <p className="text-gray-500 text-xs mt-1.5 line-clamp-2 flex-grow">
          {product.description}
        </p>

        {/* Pricing & Stock Status */}
        <div className="mt-4 flex items-baseline justify-between">
          <span className="text-lg font-bold text-gray-900">₹{product.price.toLocaleString('en-IN')}</span>
          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
            product.stock > 5
              ? 'bg-emerald-50 text-emerald-700'
              : product.stock > 0
              ? 'bg-amber-50 text-amber-700'
              : 'bg-red-50 text-red-700'
          }`}>
            {product.stock > 5 ? `${product.stock} in stock` : product.stock > 0 ? `Only ${product.stock} left` : 'Out of stock'}
          </span>
        </div>

        {/* Action Buttons */}
        <div className="mt-4 grid grid-cols-5 gap-2 border-t border-gray-50 pt-3">
          <Link
            to={`/products/${product._id}`}
            className="col-span-2 flex items-center justify-center gap-1 border border-gray-200 text-gray-700 text-xs font-medium py-2 rounded-lg hover:bg-gray-50 hover:text-indigo-600 transition-colors"
          >
            <Eye className="h-4 w-4" />
            <span>Details</span>
          </Link>

          <button
            onClick={() => addToCart(product)}
            disabled={isOutOfStock}
            className={`col-span-3 flex items-center justify-center gap-1.5 text-xs font-medium py-2 rounded-lg transition-colors cursor-pointer ${
              isOutOfStock
                ? 'bg-gray-150 text-gray-400 cursor-not-allowed border border-gray-100'
                : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm shadow-indigo-100'
            }`}
          >
            <ShoppingCart className="h-4 w-4" />
            <span>Add to Cart</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
