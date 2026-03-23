import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { HiShoppingCart, HiHeart, HiMenu, HiX, HiChevronDown, HiUser, HiLogout, HiSearch, HiLocationMarker } from 'react-icons/hi';

function EnhancedNavbar({ cartCount = 0, wishlistCount = 0 }) {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoryDropdown, setCategoryDropdown] = useState(false);
  const [accountDropdown, setAccountDropdown] = useState(false);
  const [searchValue, setSearchValue] = useState('');

  const handleSearch = (e) => {
    if (e.key === 'Enter' && searchValue.trim()) {
      navigate(`/?search=${encodeURIComponent(searchValue.trim())}`);
      setSearchValue('');
    }
  };

  const handleCategoryClick = (category) => {
    navigate(`/?category=${encodeURIComponent(category)}`);
    setCategoryDropdown(false);
  };

  const categories = ['Electronics', 'Fashion', 'Home & Garden', 'Sports', 'Books'];

  return (
    <>
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-orange-600 to-red-600 text-white text-xs md:text-sm py-2 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <span>Welcome to SnapBuy - Your favorite e-commerce destination!</span>
          <div className="flex gap-4 text-xs">
            <a href="#" className="hover:text-orange-100 transition">Help Center</a>
            <a href="#" className="hover:text-orange-100 transition">Track Order</a>
            <a href="#" className="hover:text-orange-100 transition">Sell on SnapBuy</a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="bg-white border-b-2 border-orange-600 sticky top-0 z-40 shadow-md">
        <div className="max-w-7xl mx-auto px-3 md:px-6 py-3 md:py-4">
          <div className="flex items-center justify-between gap-3 md:gap-6">
            
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 flex-shrink-0">
              <span className="text-2xl">🛍️</span>
              <span className="font-bold text-xl md:text-2xl bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent hidden sm:inline">
                SnapBuy
              </span>
            </Link>

            {/* Search Bar - Desktop */}
            <div className="hidden md:flex flex-1 max-w-md items-center bg-gray-100 rounded-full px-4 py-2">
              <HiSearch className="text-gray-500 text-xl" />
              <input
                type="text"
                placeholder="Search for products..."
                className="bg-transparent ml-3 outline-none flex-1 text-sm"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                onKeyPress={handleSearch}
              />
            </div>

            {/* Location Selector - Desktop */}
            <div className="hidden lg:flex items-center gap-2 px-3 py-2 hover:bg-gray-50 rounded-lg cursor-pointer transition">
              <HiLocationMarker className="text-orange-600 text-xl" />
              <div className="text-xs">
                <p className="text-gray-600">Deliver to</p>
                <p className="font-semibold">Mumbai</p>
              </div>
            </div>

            {/* Right Icons */}
            <div className="flex items-center gap-2 md:gap-4">
              
              {/* Account Dropdown - Desktop */}
              <div className="hidden md:block relative">
                <button
                  onClick={() => setAccountDropdown(!accountDropdown)}
                  className="flex items-center gap-1 px-3 py-2 hover:bg-gray-100 rounded-lg transition text-gray-700 font-medium text-sm"
                >
                  <HiUser className="text-xl" />
                  <span className="hidden lg:inline">Account</span>
                  <HiChevronDown className={`text-lg transition ${accountDropdown ? 'rotate-180' : ''}`} />
                </button>

                {accountDropdown && (
                  <div className="absolute right-0 mt-0 w-48 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50">
                    <Link to="/profile" className="px-4 py-2 hover:bg-gray-50 block">👤 My Profile</Link>
                    <Link to="/orders" className="px-4 py-2 hover:bg-gray-50 block">📦 My Orders</Link>
                    <Link to="/wishlist" className="px-4 py-2 hover:bg-gray-50 block">❤️ Wishlist</Link>
                    <hr className="my-2" />
                    <button className="w-full text-left px-4 py-2 hover:bg-gray-50 flex items-center gap-2 text-red-600">
                      <HiLogout /> Logout
                    </button>
                  </div>
                )}
              </div>

              {/* Wishlist Icon */}
              <Link to="/wishlist" className="relative p-2 hover:bg-gray-100 rounded-lg transition hidden sm:block">
                <HiHeart className="text-2xl text-red-500 hover:scale-110 transition" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              {/* Cart Icon */}
              <Link to="/cart" className="relative p-2 hover:bg-gray-100 rounded-lg transition">
                <HiShoppingCart className="text-2xl md:text-3xl text-teal-600 hover:scale-110 transition" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 hover:bg-gray-100 rounded-lg"
              >
                {mobileMenuOpen ? (
                  <HiX className="text-2xl" />
                ) : (
                  <HiMenu className="text-2xl" />
                )}
              </button>
            </div>
          </div>

          {/* Category Bar - Desktop */}
          <div className="hidden md:flex items-center gap-2 mt-3 pt-3 border-t border-gray-200">
            <div className="relative">
              <button
                onClick={() => setCategoryDropdown(!categoryDropdown)}
                className="flex items-center gap-2 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition font-semibold text-sm"
              >
                ☰ All Categories
                <HiChevronDown className={`transition ${categoryDropdown ? 'rotate-180' : ''}`} />
              </button>

              {categoryDropdown && (
                <div className="absolute top-full left-0 mt-0 w-48 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50">
                  {categories.map(cat => (
                    <button
                      key={cat}
                      onClick={() => handleCategoryClick(cat)}
                      className="w-full text-left px-4 py-2 hover:bg-orange-50 hover:text-orange-600 block transition font-medium text-sm"
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Category Links */}
            <div className="hidden lg:flex gap-1 ml-auto">
              {categories.slice(0, 3).map(cat => (
                <button
                  key={cat}
                  onClick={() => handleCategoryClick(cat)}
                  className="px-4 py-2 hover:text-orange-600 transition font-medium text-sm"
                >
                  {cat}
                </button>
              ))}
              <button className="px-4 py-2 hover:text-orange-600 transition font-medium text-sm flex items-center gap-1">
                More <HiChevronDown />
              </button>
            </div>
          </div>

          {/* Mobile Search Bar */}
          <div className="md:hidden flex items-center gap-2 mt-3 bg-gray-100 rounded-full px-3 py-2">
            <HiSearch className="text-gray-500 text-lg" />
            <input
              type="text"
              placeholder="Search..."
              className="bg-transparent outline-none flex-1 text-sm"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              onKeyPress={handleSearch}
            />
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200 py-4 px-4 space-y-3 animate-slide-down">
            <Link to="/" className="block px-4 py-2 hover:bg-gray-50 rounded-lg font-medium">
              🏠 Home
            </Link>
            <button
              onClick={() => setCategoryDropdown(!categoryDropdown)}
              className="w-full text-left px-4 py-2 hover:bg-gray-50 rounded-lg font-medium flex items-center justify-between"
            >
              📂 Categories
              <HiChevronDown className={`transition ${categoryDropdown ? 'rotate-180' : ''}`} />
            </button>
            {categoryDropdown && (
              <div className="pl-4 space-y-2">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => {
                      handleCategoryClick(cat);
                      setMobileMenuOpen(false);
                    }}
                    className="block w-full text-left py-2 text-gray-600 hover:text-orange-600 transition"
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}
            <Link to="/wishlist" className="block px-4 py-2 hover:bg-gray-50 rounded-lg font-medium">
              ❤️ Wishlist ({wishlistCount})
            </Link>
            <Link to="/cart" className="block px-4 py-2 hover:bg-gray-50 rounded-lg font-medium">
              🛒 Cart ({cartCount})
            </Link>
            <hr/>
            <Link to="/profile" className="block px-4 py-2 hover:bg-gray-50 rounded-lg font-medium">
              👤 My Account
            </Link>
            <button className="w-full text-left px-4 py-2 hover:bg-red-50 text-red-600 rounded-lg font-medium">
              🚪 Logout
            </button>
          </div>
        )}
      </nav>
    </>
  );
}

export default EnhancedNavbar;
