import React, { useEffect, useState } from "react";
import { getProductData } from "./api";
import { Link } from 'react-router-dom';
import { HiArrowSmLeft, HiHeart, HiShoppingCart } from 'react-icons/hi';

function WishlistPage({ wishlist, onRemoveFromWishlist, onAddToCart }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const productIds = Object.keys(wishlist);

  useEffect(() => {
    if (productIds.length === 0) {
      setLoading(false);
      return;
    }

    Promise.all(productIds.map(id => getProductData(id))).then(allProducts => {
      setProducts(allProducts);
      setLoading(false);
    }).catch(err => {
      console.log("Error fetching products", err);
      setLoading(false);
    });
  }, [productIds.join(',')]);

  if (loading) {
    return <div className="flex justify-center items-center h-96"><p className="text-2xl">Loading...</p></div>;
  }

  if (Object.keys(wishlist).length === 0) {
    return (
      <div className="max-w-6xl mx-auto px-3 sm:px-4 md:px-6 py-8">
        <Link className="text-indigo-500 flex items-center hover:text-indigo-700 mb-6 font-semibold text-sm md:text-base" to="/">
          <HiArrowSmLeft className="text-2xl mr-2" /> Back to Shopping
        </Link>
        <div className="text-center py-12 md:py-16">
          <HiHeart className="text-5xl md:text-6xl text-red-400 mx-auto mb-4 opacity-50" />
          <p className="text-2xl md:text-3xl font-bold text-gray-700 mb-4">Your Wishlist is Empty</p>
          <p className="text-gray-600 mb-6 text-sm md:text-base">Add items to your wishlist and they'll appear here</p>
          <Link className="inline-block bg-blue-500 text-white px-6 py-2 md:py-3 rounded-md hover:bg-blue-600 font-semibold text-sm md:text-base" to="/">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-4 md:px-6 py-6">
      <Link className="text-indigo-500 flex items-center hover:text-indigo-700 mb-6 font-semibold text-sm md:text-base" to="/">
        <HiArrowSmLeft className="text-2xl mr-2" /> Back to Shopping
      </Link>
      
      <div className="flex items-center mb-6 md:mb-8 flex-wrap gap-3">
        <HiHeart className="text-3xl md:text-4xl text-red-500" />
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold">My Wishlist</h1>
        <span className="ml-auto md:ml-4 bg-red-500 text-white px-3 py-1 rounded-full text-xs md:text-sm font-bold">
          {productIds.length} {productIds.length === 1 ? 'item' : 'items'}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {products.map(product => {
          return (
            <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
              {/* Product Image */}
              <div className="relative w-full h-40 md:h-48 bg-gray-200 overflow-hidden">
                <img 
                  src={product.thumbnail} 
                  alt={product.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
                <button
                  onClick={() => onRemoveFromWishlist(product.id)}
                  className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition"
                  title="Remove from wishlist"
                >
                  <HiHeart className="text-lg md:text-xl" />
                </button>
              </div>

              {/* Product Info */}
              <div className="p-3 md:p-4">
                <p className="text-gray-500 text-xs md:text-sm font-semibold mb-1">{product.category}</p>
                <p className="font-bold text-sm md:text-base text-gray-800 mb-2 line-clamp-2 h-12 md:h-14">{product.title}</p>
                
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="text-lg md:text-2xl font-bold text-orange-500">Rs. {product.price}</p>
                    <p className="text-xs text-gray-600">Stock available</p>
                  </div>
                  {product.rating && (
                    <div className="text-center">
                      <p className="text-base md:text-lg font-bold text-yellow-500">⭐ {product.rating}</p>
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <button
                    onClick={() => onAddToCart(product.id, 1)}
                    className="w-full bg-teal-600 text-white py-2 rounded-md hover:bg-teal-700 transition font-semibold flex items-center justify-center text-sm md:text-base"
                  >
                    <HiShoppingCart className="text-lg md:text-xl mr-2" /> Add to Cart
                  </button>
                  <Link
                    to={`/products/${product.id}`}
                    className="w-full block text-center bg-gray-200 text-gray-800 py-2 rounded-md hover:bg-gray-300 transition font-semibold text-sm md:text-base"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Continue Shopping Button */}
      <div className="mt-8 md:mt-12 text-center">
        <h2 className="text-lg md:text-2xl font-bold text-gray-800 mb-4">Found what you like?</h2>
        <Link 
          to="/"
          className="inline-block bg-green-500 text-white px-6 md:px-8 py-2 md:py-3 rounded-md font-bold hover:bg-green-600 transition text-sm md:text-base"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}

export default WishlistPage;
