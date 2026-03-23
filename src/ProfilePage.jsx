import React from 'react';
import { Link } from 'react-router-dom';

function ProfilePage() {
  const userProfile = {
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '+91 98765 43210',
    address: '123 Main St, Mumbai, MH 400001',
    accountCreated: 'January 15, 2024'
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">👤 My Profile</h1>
          <p className="text-gray-600">Manage your account information</p>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-6">
          <div className="flex items-start justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                {userProfile.firstName} {userProfile.lastName}
              </h2>
              <p className="text-gray-600 mt-1">Account Member since {userProfile.accountCreated}</p>
            </div>
            <button className="px-6 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition">
              Edit Profile
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">📧 Email Address</label>
              <p className="text-gray-800 bg-gray-50 p-3 rounded-lg">{userProfile.email}</p>
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">📱 Phone Number</label>
              <p className="text-gray-800 bg-gray-50 p-3 rounded-lg">{userProfile.phone}</p>
            </div>

            {/* Address */}
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">📍 Address</label>
              <p className="text-gray-800 bg-gray-50 p-3 rounded-lg">{userProfile.address}</p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <Link
            to="/orders"
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition text-center"
          >
            <div className="text-4xl mb-3">📦</div>
            <h3 className="font-bold text-gray-900 mb-1">My Orders</h3>
            <p className="text-sm text-gray-600">Track & manage orders</p>
          </Link>

          <Link
            to="/wishlist"
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition text-center"
          >
            <div className="text-4xl mb-3">❤️</div>
            <h3 className="font-bold text-gray-900 mb-1">Wishlist</h3>
            <p className="text-sm text-gray-600">View saved items</p>
          </Link>

          <Link
            to="/cart"
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition text-center"
          >
            <div className="text-4xl mb-3">🛒</div>
            <h3 className="font-bold text-gray-900 mb-1">My Cart</h3>
            <p className="text-sm text-gray-600">Review your cart</p>
          </Link>
        </div>

        {/* Account Settings */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-6">⚙️ Account Settings</h3>
          
          <div className="space-y-4">
            <button className="w-full text-left px-4 py-3 flex items-center justify-between bg-gray-50 hover:bg-gray-100 rounded-lg transition">
              <span className="font-medium text-gray-700">Change Password</span>
              <span className="text-gray-400">→</span>
            </button>

            <button className="w-full text-left px-4 py-3 flex items-center justify-between bg-gray-50 hover:bg-gray-100 rounded-lg transition">
              <span className="font-medium text-gray-700">Notification Preferences</span>
              <span className="text-gray-400">→</span>
            </button>

            <button className="w-full text-left px-4 py-3 flex items-center justify-between bg-gray-50 hover:bg-gray-100 rounded-lg transition">
              <span className="font-medium text-gray-700">Saved Addresses</span>
              <span className="text-gray-400">→</span>
            </button>

            <button className="w-full text-left px-4 py-3 flex items-center justify-between bg-red-50 hover:bg-red-100 rounded-lg transition">
              <span className="font-medium text-red-700">🚪 Logout</span>
              <span className="text-red-400">→</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;
