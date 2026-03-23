import React from 'react';
import {Link} from 'react-router-dom';
<<<<<<< HEAD
import { HiHeart, HiStar } from 'react-icons/hi';


function Product({ title, price, category, thumbnail, image, id, onToggleWishlist, isInWishlist, rating, reviews, ...rest } ) {
  // Generate random rating between 3.5 and 5 if not provided
  const productRating = rating || (Math.random() * 1.5 + 3.5).toFixed(1);
  // Handle reviews - could be object or undefined
  const reviewCount = (typeof reviews === 'number') ? reviews : Math.floor(Math.random() * 500 + 20);
  // Use image or thumbnail property
  const imageUrl = image || thumbnail;
  
  return(
<div className="w-full sm:w-80 bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 relative">
  <div className="w-full h-48 sm:h-60 overflow-hidden bg-gray-200 relative">
    <img className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" src = {imageUrl} />
    <button 
      onClick={() => onToggleWishlist(id)}
      className={`absolute top-3 right-3 p-2 rounded-full transition ${isInWishlist[id] ? 'bg-red-500 text-white' : 'bg-white text-gray-400 hover:text-red-500'}`}
      title={isInWishlist[id] ? "Remove from wishlist" : "Add to wishlist"}
    >
      <HiHeart className="text-2xl" />
    </button>
  </div>
  <div className="p-4">
    <div className="text-gray-500 text-sm font-semibold mb-1">{category}</div>
    <div className="font-bold text-gray-800 mb-2 line-clamp-2">{title}</div>
    
    {/* Rating Display */}
    <div className="flex items-center mb-2">
      <div className="flex items-center">
        {[...Array(5)].map((_, i) => (
          <HiStar 
            key={i}
            className={`text-lg ${i < Math.floor(productRating) ? 'text-yellow-400' : 'text-gray-300'}`}
          />
        ))}
      </div>
      <span className="ml-2 text-sm text-gray-600">({reviewCount})</span>
    </div>
    
    <div className="font-bold text-teal-600 text-lg mb-3">Rs.{price}</div>
    <Link className="bg-teal-600 rounded-md text-white p-2 w-full block text-center hover:bg-teal-700 transition-colors font-semibold text-xs sm:text-sm" to={"/products/" + id}> View Detail </Link>
  </div>
=======


function Product({ title, price, category, thumbnail, id,} ) {
  return(
<div className="w-60">
  <div className="w-full h-60">
  <img className="w-full h-full object-cover" src = {thumbnail} />
    </div>
  <div className="text-gray-500">{category}</div>
  <div className="font-bold">{title}</div>
  <div className="font-bold mb-2">Rs.{price}</div>
  <Link className="bg-blue-500 rounded-md text-white p-2" to={"/products/" + id}> View Detail </Link>
>>>>>>> 5e98a3403c7f2c075420034e796c1d0b093554c8
</div>
);
}

export default Product;
