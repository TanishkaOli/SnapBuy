import React, { useEffect, useState } from "react";
import { useLocation, Link } from 'react-router-dom';
import { HiCheckCircle, HiHome, HiShoppingCart } from 'react-icons/hi';

function OrderConfirmation() {
  const location = useLocation();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    if (location.state?.order) {
      setOrder(location.state.order);
    } else {
      // Try to get from localStorage if page is refreshed
      const orders = JSON.parse(localStorage.getItem("orders") || "[]");
      if (orders.length > 0) {
        setOrder(orders[orders.length - 1]);
      }
    }
  }, [location.state]);

  if (!order) {
    return (
      <div className="max-w-6xl mx-auto px-3 sm:px-4 md:px-6 py-8 md:py-16 text-center">
        <p className="text-lg md:text-2xl text-gray-700 mb-6">Loading order details...</p>
        <Link to="/" className="text-blue-500 hover:text-blue-700 font-semibold text-sm md:text-base">
          Back to Home
        </Link>
      </div>
    );
  }

  const paymentMethodDisplay = {
    cod: "Cash on Delivery",
    upi: "UPI Payment",
    card: "Credit/Debit Card"
  };

  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-4 md:px-6 py-6">
      {/* Success Message */}
      <div className="text-center mb-8 md:mb-12">
        <div className="flex justify-center mb-4 md:mb-6">
          <HiCheckCircle className="text-5xl md:text-6xl text-green-500" />
        </div>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-2">Order Confirmed!</h1>
        <p className="text-base md:text-xl text-gray-600 mb-2">Thank you for your purchase</p>
        <p className="text-sm md:text-base text-gray-600">A confirmation email has been sent to <span className="font-semibold break-all">{order.customerInfo.email}</span></p>
      </div>

      {/* Order Details */}
      <div className="bg-white p-4 md:p-8 rounded-lg shadow-md mb-6 md:mb-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 mb-6 md:mb-8 pb-6 md:pb-8 border-b">
          <div>
            <p className="text-gray-600 text-xs md:text-sm mb-1">Order Number</p>
            <p className="font-bold text-sm md:text-xl text-gray-800">{order.orderId}</p>
          </div>
          <div>
            <p className="text-gray-600 text-xs md:text-sm mb-1">Order Date</p>
            <p className="font-bold text-sm md:text-xl text-gray-800">{order.orderDate}</p>
          </div>
          <div>
            <p className="text-gray-600 text-xs md:text-sm mb-1">Estimated Delivery</p>
            <p className="font-bold text-sm md:text-xl text-gray-800">3-5 Days</p>
          </div>
          <div>
            <p className="text-gray-600 text-xs md:text-sm mb-1">Status</p>
            <p className="font-bold text-sm md:text-xl text-green-600">{order.status.charAt(0).toUpperCase() + order.status.slice(1)}</p>
          </div>
        </div>

        {/* Order Items */}
        <div className="mb-6 md:mb-8">
          <h2 className="text-lg md:text-2xl font-bold mb-4">Order Items</h2>
          <div className="space-y-3 md:space-y-4">
            {order.items.map((item, idx) => (
              <div key={idx} className="flex justify-between items-center border-b pb-3 md:pb-4">
                <div>
                  <p className="font-semibold text-sm md:text-base text-gray-800">{item.title}</p>
                  <p className="text-gray-600 text-xs md:text-sm">Rs. {item.price} × {item.quantity}</p>
                </div>
                <p className="font-bold text-sm md:text-lg">Rs. {(item.price * item.quantity).toFixed(2)}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Shipping Information */}
        <div className="mb-6 md:mb-8">
          <h2 className="text-lg md:text-2xl font-bold mb-4">Shipping Address</h2>
          <div className="bg-gray-50 p-3 md:p-4 rounded-lg">
            <p className="font-semibold text-sm md:text-base text-gray-800">{order.customerInfo.fullName}</p>
            <p className="text-gray-700 text-xs md:text-sm">{order.customerInfo.address}</p>
            <p className="text-gray-700 text-xs md:text-sm">{order.customerInfo.city}, {order.customerInfo.postalCode}</p>
            <p className="text-gray-700 text-xs md:text-sm mt-2">📱 {order.customerInfo.phone}</p>
            <p className="text-gray-700 text-xs md:text-sm">📧 {order.customerInfo.email}</p>
          </div>
        </div>

        {/* Payment Information */}
        <div className="mb-6 md:mb-8">
          <h2 className="text-lg md:text-2xl font-bold mb-4">Payment Information</h2>
          <div className="bg-blue-50 border border-blue-200 p-3 md:p-4 rounded-lg">
            <p className="text-gray-600 mb-2 text-xs md:text-sm">Payment Method:</p>
            <p className="font-bold text-sm md:text-lg text-gray-800">{paymentMethodDisplay[order.paymentMethod]}</p>
            {order.paymentMethod === "upi" && (
              <p className="text-gray-600 mt-2 text-xs md:text-sm">UPI ID: <span className="font-semibold">{order.customerInfo.upiId}</span></p>
            )}
            {order.paymentMethod === "cod" && (
              <p className="text-gray-600 mt-2 text-xs md:text-sm">💰 Pay when your order arrives</p>
            )}
          </div>
        </div>

        {/* Order Total */}
        <div className="bg-gradient-to-r from-orange-50 to-yellow-50 p-4 md:p-6 rounded-lg">
          <div className="flex justify-between items-end">
            <div>
              <p className="text-gray-600 text-xs md:text-sm mb-1">Total Items</p>
              <p className="text-2xl md:text-3xl font-bold text-gray-800">{order.totalItems}</p>
            </div>
            <div>
              <p className="text-gray-600 text-xs md:text-sm mb-1">Total Amount</p>
              <p className="text-2xl md:text-4xl font-bold text-orange-500">Rs. {order.totalPrice}</p>
            </div>
          </div>
        </div>
      </div>

      {/* What's Next */}
      <div className="bg-gradient-to-r from-green-50 to-blue-50 p-4 md:p-8 rounded-lg mb-6 md:mb-8">
        <h2 className="text-lg md:text-2xl font-bold mb-4 text-gray-800">What's Next?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          <div className="flex gap-2 md:gap-4">
            <div className="text-2xl md:text-3xl flex-shrink-0">📦</div>
            <div>
              <p className="font-bold text-sm md:text-base mb-1">Order Processing</p>
              <p className="text-gray-600 text-xs md:text-sm">Your order is being prepared and will be shipped soon.</p>
            </div>
          </div>
          <div className="flex gap-2 md:gap-4">
            <div className="text-2xl md:text-3xl flex-shrink-0">🚚</div>
            <div>
              <p className="font-bold text-sm md:text-base mb-1">Track Your Order</p>
              <p className="text-gray-600 text-xs md:text-sm">You'll receive tracking details on your email and phone.</p>
            </div>
          </div>
          <div className="flex gap-2 md:gap-4">
            <div className="text-2xl md:text-3xl flex-shrink-0">✅</div>
            <div>
              <p className="font-bold text-sm md:text-base mb-1">Delivery</p>
              <p className="text-gray-600 text-xs md:text-sm">Expected delivery within 3-5 business days.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 mb-6 md:mb-8">
        <Link 
          to="/"
          className="flex items-center justify-center bg-blue-500 text-white py-3 md:py-4 rounded-md font-bold hover:bg-blue-600 transition-colors text-sm md:text-base"
        >
          <HiHome className="text-xl md:text-2xl mr-2" /> Continue Shopping
        </Link>
        <Link 
          to="/cart"
          className="flex items-center justify-center bg-gray-500 text-white py-3 md:py-4 rounded-md font-bold hover:bg-gray-600 transition-colors text-sm md:text-base"
        >
          <HiShoppingCart className="text-xl md:text-2xl mr-2" /> View Cart
        </Link>
      </div>

      {/* Help Section */}
      <div className="mt-8 md:mt-12 p-4 md:p-6 bg-gray-50 rounded-lg border border-gray-200">
        <h3 className="font-bold text-base md:text-lg mb-2">Need Help?</h3>
        <p className="text-gray-700 mb-4 text-sm md:text-base">If you have any questions about your order, please don't hesitate to contact us.</p>
        <div className="space-y-2">
          <p className="text-gray-600 text-xs md:text-sm">📧 Email: <span className="font-semibold">support@mymarket.com</span></p>
          <p className="text-gray-600 text-xs md:text-sm">📞 Phone: <span className="font-semibold">1-800-MARKET-1</span></p>
          <p className="text-gray-600 text-xs md:text-sm">💬 Live Chat: Available 24/7</p>
        </div>
      </div>
    </div>
  );
}

export default OrderConfirmation;
