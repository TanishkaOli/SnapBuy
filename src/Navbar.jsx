import React from 'react';
import { HiShoppingCart, HiHeart } from "react-icons/hi";
import { Link } from 'react-router-dom';

function Navbar({productCount, wishlistCount}) {
  return (
    <div className ="bg-white shadow-md border-b-4 border-teal-600">
    <div className = "max-w-7xl py-3 px-4 md:px-6 flex justify-between items-center mx-auto ">
      <Link to="/" className="hover:opacity-80 transition flex items-center gap-1 md:gap-2">
        <div className="flex items-center">
          <span className="text-2xl md:text-3xl font-black text-teal-600">SnapBuy</span>
          <span className="text-lg md:text-2xl text-gray-600 ml-1 md:ml-2">🛍️</span>
        </div>
      </Link>
      <div className="flex items-center gap-3 md:gap-6">
        <Link to="/wishlist" className="flex flex-col items-center hover:opacity-80 cursor-pointer transition relative">
          <HiHeart className="text-4xl md:text-5xl text-red-500" />
          {wishlistCount > 0 && <span className="absolute -top-1 -right-1 md:-top-2 md:-right-2 bg-red-600 text-white rounded-full w-4 h-4 md:w-5 md:h-5 flex items-center justify-center text-xs font-bold">{wishlistCount}</span>}
        </Link>
        <Link to="/cart" className="flex flex-col items-center hover:opacity-80 cursor-pointer transition relative">
          <HiShoppingCart className="text-5xl md:text-6xl text-teal-600" />
          {productCount > 0 && <span className="absolute -top-1 -right-1 md:-top-2 md:-right-2 bg-red-600 text-white rounded-full w-4 h-4 md:w-5 md:h-6 flex items-center justify-center text-xs md:text-sm font-bold">{productCount}</span>}
        </Link>
      </div>
        </div>
      </div>
  );
  
}

export default Navbar;