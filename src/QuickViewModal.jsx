import React, { useState } from 'react';
import { HiX, HiHeart, HiStar } from 'react-icons/hi';

function QuickViewModal({ product, isOpen, onClose, onAddToCart, onToggleWishlist, isInWishlist }) {
  const [quantity, setQuantity] = useState(1);

  if (!isOpen || !product) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-scale-up">
        
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-orange-600 to-red-600 px-6 py-4 flex items-center justify-between z-10">
          <h2 className="text-white font-bold text-xl">Quick View</h2>
          <button
            onClick={onClose}
            className="text-white hover:bg-white hover:bg-opacity-20 rounded-full p-2 transition"
          >
            <HiX className="text-2xl" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Product Image */}
            <div className="relative group">
              <img
                src={product.thumbnail}
                alt={product.title}
                className="w-full rounded-lg shadow-lg transform group-hover:scale-110 transition duration-500"
              />
              <button
                onClick={() => onToggleWishlist(product.id)}
                className={`absolute top-4 right-4 p-3 rounded-full transition ${
                  isInWishlist ? 'bg-red-500 text-white' : 'bg-white text-gray-400 hover:text-red-500'
                }`}
              >
                <HiHeart className="text-2xl" />
              </button>
            </div>

            {/* Product Details */}
            <div className="flex flex-col justify-between">
              <div>
                <p className="text-orange-600 text-sm font-bold mb-2">{product.category}</p>
                <h3 className="text-2xl md:text-3xl font-bold mb-2">{product.title}</h3>
                
                {/* Rating */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <HiStar
                        key={i}
                        className={`text-lg ${i < 4 ? 'text-yellow-400' : 'text-gray-300'}`}
                      />
                    ))}
                  </div>
                  <span className="text-gray-600 text-sm">(230 reviews)</span>
                </div>

                {/* Price */}
                <div className="mb-4">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-red-600">Rs. {product.price}</span>
                    <span className="text-lg text-gray-500 line-through">Rs. {Math.round(product.price * 1.3)}</span>
                    <span className="text-green-600 font-bold">Save 25%</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  {product.description}
                </p>

                {/* Stock Status */}
                <div className="mb-6">
                  <p className="text-green-600 font-bold text-sm">✓ In Stock - Ships within 24 hours</p>
                </div>
              </div>

              {/* Quantity & Add to Cart */}
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <span className="text-gray-700 font-semibold">Quantity:</span>
                  <div className="flex items-center border border-gray-300 rounded-lg">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-3 py-2 hover:bg-gray-100 transition"
                    >
                      −
                    </button>
                    <input
                      type="number"
                      value={quantity}
                      onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                      className="w-12 text-center border-l border-r border-gray-300 outline-none"
                    />
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-3 py-2 hover:bg-gray-100 transition"
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  onClick={() => {
                    onAddToCart(product.id, quantity);
                    onClose();
                  }}
                  className="w-full bg-gradient-to-r from-orange-600 to-red-600 text-white font-bold py-3 rounded-lg hover:shadow-lg transition transform hover:scale-105"
                >
                  🛒 Add to Cart
                </button>

                <button
                  onClick={onClose}
                  className="w-full bg-gray-200 text-gray-800 font-bold py-3 rounded-lg hover:bg-gray-300 transition"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default QuickViewModal;
