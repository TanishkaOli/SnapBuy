import React from 'react';
import { Link } from 'react-router-dom';

function OrdersPage() {
  const orders = [
    {
      id: '#ORD-2024001',
      date: 'March 18, 2024',
      total: '$89.99',
      status: 'Delivered',
      items: 3,
      items_list: 'Wireless Headphones, Phone Case, Screen Protector'
    },
    {
      id: '#ORD-2024002',
      date: 'March 15, 2024',
      total: '$245.50',
      status: 'In Transit',
      items: 2,
      items_list: 'Smart Watch, USB-C Cable'
    },
    {
      id: '#ORD-2024003',
      date: 'March 10, 2024',
      total: '$156.00',
      status: 'Processing',
      items: 4,
      items_list: 'Laptop Stand, Keyboard, Mouse, Monitor'
    },
    {
      id: '#ORD-2024004',
      date: 'March 5, 2024',
      total: '$72.30',
      status: 'Delivered',
      items: 2,
      items_list: 'Phone Stand, Car Mount'
    }
  ];

  const getStatusColor = (status) => {
    switch(status) {
      case 'Delivered':
        return 'bg-green-100 text-green-800';
      case 'In Transit':
        return 'bg-blue-100 text-blue-800';
      case 'Processing':
        return 'bg-yellow-100 text-yellow-800';
      case 'Cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'Delivered':
        return '✓';
      case 'In Transit':
        return '📦';
      case 'Processing':
        return '⏳';
      case 'Cancelled':
        return '✕';
      default:
        return '●';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 py-8">
        
        {/* Header */}
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">📦 My Orders</h1>
            <p className="text-gray-600">Track and manage your orders</p>
          </div>
          <Link
            to="/"
            className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition"
          >
            Continue Shopping
          </Link>
        </div>

        {/* Orders List */}
        <div className="space-y-4">
          {orders.map(order => (
            <div
              key={order.id}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{order.id}</h3>
                  <p className="text-sm text-gray-600">Ordered on {order.date}</p>
                </div>
                
                <div className="flex items-center gap-3">
                  <span className={`px-4 py-2 rounded-full text-sm font-semibold ${getStatusColor(order.status)}`}>
                    {getStatusIcon(order.status)} {order.status}
                  </span>
                </div>
              </div>

              {/* Order Details */}
              <div className="bg-gray-50 rounded-lg p-4 mb-4">
                <p className="text-sm text-gray-600 mb-2">
                  <strong>{order.items} items:</strong> {order.items_list}
                </p>
                <div className="flex justify-between items-center">
                  <p className="text-sm text-gray-600">Order Total: <span className="font-bold text-lg text-orange-600">{order.total}</span></p>
                </div>
              </div>

              {/* Order Actions */}
              <div className="flex flex-col sm:flex-row gap-2">
                {order.status === 'Delivered' ? (
                  <>
                    <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm font-medium">
                      📝 Write Review
                    </button>
                    <button className="flex-1 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition text-sm font-medium">
                      🔄 Reorder
                    </button>
                  </>
                ) : (
                  <>
                    <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm font-medium">
                      🚚 Track Order
                    </button>
                    <button className="flex-1 px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition text-sm font-medium">
                      ❌ Cancel Order
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Empty State Placeholder*/}
        {orders.length === 0 && (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <div className="text-6xl mb-4">📦</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">No Orders Yet</h2>
            <p className="text-gray-600 mb-6">Start shopping and track your orders here!</p>
            <Link
              to="/"
              className="inline-block px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition"
            >
              Start Shopping
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default OrdersPage;
