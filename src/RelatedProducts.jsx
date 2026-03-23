import React from 'react';
import { Link } from 'react-router-dom';
import { HiStar, HiHeart } from 'react-icons/hi';

function RelatedProducts({ products = [], onToggleWishlist, wishlist }) {
  if (!products || products.length === 0) {
    return null;
  }

  return (
    <div className="mt-16 border-t pt-12">
      <h2 className="text-3xl font-bold text-gray-900 mb-8">🔗 Related Products</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {products.map((product) => (
          <Link
            key={product.id}
            to={`/products/${product.id}`}
            className="group bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
          >
            {/* Image */}
            <div className="relative bg-gray-100 h-48 overflow-hidden">
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />

              {/* Discount Badge */}
              {product.originalPrice && (
                <div className="absolute top-3 right-3 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                  {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                </div>
              )}

              {/* Stock Status */}
              <div className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold ${
                product.inStock
                  ? 'bg-green-100 text-green-800'
                  : 'bg-red-100 text-red-800'
              }`}>
                {product.inStock ? '✓ In Stock' : '✕ Out of Stock'}
              </div>

              {/* Wishlist Button */}
              <button
                onClick={(e) => {
                  e.preventDefault();
                  onToggleWishlist && onToggleWishlist(product.id);
                }}
                className={`absolute bottom-3 right-3 p-2 rounded-full shadow-md transition-all ${
                  wishlist && wishlist[product.id]
                    ? 'bg-red-500 text-white'
                    : 'bg-white text-red-500 hover:bg-red-50'
                }`}
              >
                <HiHeart className="text-lg" />
              </button>
            </div>

            {/* Content */}
            <div className="p-3 md:p-4">
              <h3 className="text-sm md:text-base font-semibold text-gray-900 group-hover:text-orange-600 transition line-clamp-2 mb-2">
                {product.title}
              </h3>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-3">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <HiStar
                      key={i}
                      className={`text-xs ${
                        i < Math.round(product.rating)
                          ? 'text-yellow-400'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs text-gray-600">
                  {product.rating} ({product.reviews})
                </span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-2 mb-3">
                <span className="text-lg md:text-xl font-bold text-orange-600">
                  ${product.price}
                </span>
                {product.originalPrice && (
                  <span className="text-xs md:text-sm text-gray-500 line-through">
                    ${product.originalPrice}
                  </span>
                )}
              </div>

              {/* Delivery Info */}
              <p className="text-xs text-green-600 font-medium mb-3">
                ✓ Free delivery in {product.deliveryDays} days
              </p>

              {/* Quick Purchase Button */}
              <button
                onClick={(e) => {
                  e.preventDefault();
                }}
                className="w-full py-2 bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-lg font-medium text-sm hover:from-orange-700 hover:to-red-700 transition transform hover:scale-105"
              >
                View Details
              </button>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default RelatedProducts;
