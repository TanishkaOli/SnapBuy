import React, { useState, useEffect } from "react";
import { useNavigate, Link } from 'react-router-dom';
import { getProductData } from "./api";
import { HiArrowSmLeft, HiCheck } from 'react-icons/hi';

function CheckoutPage({ cart }) {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    upiId: ""
  });
  const [errors, setErrors] = useState({});
  const [orderPlaced, setOrderPlaced] = useState(false);

  const productIds = Object.keys(cart);

  useEffect(() => {
    if (productIds.length === 0) {
      navigate("/cart");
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

  const totalPrice = products.reduce((sum, product) => sum + (product.price * (cart[product.id] || 0)), 0).toFixed(2);
  const totalItems = Object.values(cart).reduce((sum, count) => sum + count, 0);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ""
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Invalid email";
    
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) newErrors.phone = "Enter valid 10-digit number";
    
    if (!formData.address.trim()) newErrors.address = "Address is required";
    if (!formData.city.trim()) newErrors.city = "City is required";
    if (!formData.postalCode.trim()) newErrors.postalCode = "Postal code is required";
    
    if (paymentMethod === "upi" && !formData.upiId.trim()) {
      newErrors.upiId = "UPI ID is required";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    // Create order object
    const order = {
      orderId: `ORD-${Date.now()}`,
      items: products.map(p => ({
        id: p.id,
        title: p.title,
        price: p.price,
        quantity: cart[p.id]
      })),
      totalPrice,
      totalItems,
      customerInfo: formData,
      paymentMethod,
      orderDate: new Date().toLocaleDateString(),
      status: "confirmed"
    };

    // Save order to localStorage
    const existingOrders = JSON.parse(localStorage.getItem("orders") || "[]");
    existingOrders.push(order);
    localStorage.setItem("orders", JSON.stringify(existingOrders));

    // Clear cart
    localStorage.setItem("my-cart", "{}");

    // Navigate to confirmation with order data
    navigate("/order-confirmation", { state: { order } });
    setOrderPlaced(true);
  };

  if (loading) {
    return <div className="flex justify-center items-center h-96"><p className="text-2xl">Loading...</p></div>;
  }

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-4 md:px-6 py-6">
      <Link className="text-indigo-500 flex items-center hover:text-indigo-700 mb-6 font-semibold text-sm md:text-base" to="/cart">
        <HiArrowSmLeft className="text-2xl mr-2" /> Back to Cart
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-8">
        {/* Order Summary */}
        <div className="lg:col-span-2">
          <div className="bg-white p-4 md:p-6 rounded-lg shadow-md mb-6 md:mb-8">
            <h2 className="text-lg md:text-2xl font-bold mb-4 md:mb-6">Order Summary</h2>
            <div className="space-y-4">
              {products.map(product => {
                const quantity = cart[product.id];
                return (
                  <div key={product.id} className="flex justify-between items-center border-b pb-4">
                    <div>
                      <p className="font-semibold text-sm md:text-base text-gray-800">{product.title}</p>
                      <p className="text-gray-600 text-xs md:text-sm">Rs. {product.price} × {quantity}</p>
                    </div>
                    <p className="font-bold text-sm md:text-lg">Rs. {(product.price * quantity).toFixed(2)}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Shipping Information */}
          <div className="bg-white p-4 md:p-6 rounded-lg shadow-md mb-6 md:mb-8">
            <h2 className="text-lg md:text-2xl font-bold mb-4 md:mb-6">Shipping Information</h2>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                <div>
                  <label className="block text-xs md:text-sm font-semibold mb-2">Full Name *</label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    className={`w-full border rounded-md p-2 md:p-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 ${errors.fullName ? 'border-red-500' : 'border-gray-300'}`}
                    placeholder="John Doe"
                  />
                  {errors.fullName && <p className="text-red-500 text-xs md:text-sm mt-1">{errors.fullName}</p>}
                </div>
                <div>
                  <label className="block text-xs md:text-sm font-semibold mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`w-full border rounded-md p-2 md:p-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
                    placeholder="john@example.com"
                  />
                  {errors.email && <p className="text-red-500 text-xs md:text-sm mt-1">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label className="block text-xs md:text-sm font-semibold mb-2">Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className={`w-full border rounded-md p-2 md:p-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 ${errors.phone ? 'border-red-500' : 'border-gray-300'}`}
                  placeholder="9876543210"
                />
                {errors.phone && <p className="text-red-500 text-xs md:text-sm mt-1">{errors.phone}</p>}
              </div>

              <div>
                <label className="block text-xs md:text-sm font-semibold mb-2">Address *</label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  className={`w-full border rounded-md p-2 md:p-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 ${errors.address ? 'border-red-500' : 'border-gray-300'}`}
                  placeholder="123 Main Street, Apt 4B"
                  rows="3"
                />
                {errors.address && <p className="text-red-500 text-xs md:text-sm mt-1">{errors.address}</p>}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                <div>
                  <label className="block text-xs md:text-sm font-semibold mb-2">City *</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    className={`w-full border rounded-md p-2 md:p-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 ${errors.city ? 'border-red-500' : 'border-gray-300'}`}
                    placeholder="New York"
                  />
                  {errors.city && <p className="text-red-500 text-xs md:text-sm mt-1">{errors.city}</p>}
                </div>
                <div>
                  <label className="block text-xs md:text-sm font-semibold mb-2">Postal Code *</label>
                  <input
                    type="text"
                    name="postalCode"
                    value={formData.postalCode}
                    onChange={handleInputChange}
                    className={`w-full border rounded-md p-2 md:p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.postalCode ? 'border-red-500' : 'border-gray-300'}`}
                    placeholder="10001"
                  />
                  {errors.postalCode && <p className="text-red-500 text-xs md:text-sm mt-1">{errors.postalCode}</p>}
                </div>
              </div>
            </form>
          </div>

          {/* Payment Method */}
          <div className="bg-white p-4 md:p-6 rounded-lg shadow-md">
            <h2 className="text-lg md:text-2xl font-bold mb-4 md:mb-6">Payment Method</h2>
            <div className="space-y-2 md:space-y-3">
              {/* Cash on Delivery */}
              <div 
                onClick={() => setPaymentMethod("cod")}
                className={`p-3 md:p-4 border-2 rounded-lg cursor-pointer transition ${paymentMethod === "cod" ? 'border-green-500 bg-green-50' : 'border-gray-300 hover:border-gray-400'}`}
              >
                <div className="flex items-center">
                  <div className={`w-4 h-4 md:w-5 md:h-5 rounded-full border-2 mr-2 md:mr-3 flex items-center justify-center ${paymentMethod === "cod" ? 'border-green-500 bg-green-500' : 'border-gray-300'}`}>
                    {paymentMethod === "cod" && <HiCheck className="text-white text-xs md:text-sm" />}
                  </div>
                  <div>
                    <p className="font-bold text-sm md:text-base">💵 Cash on Delivery</p>
                    <p className="text-gray-600 text-xs md:text-sm">Pay when your order arrives</p>
                  </div>
                </div>
              </div>

              {/* UPI Payment */}
              <div 
                onClick={() => setPaymentMethod("upi")}
                className={`p-3 md:p-4 border-2 rounded-lg cursor-pointer transition ${paymentMethod === "upi" ? 'border-purple-500 bg-purple-50' : 'border-gray-300 hover:border-gray-400'}`}
              >
                <div className="flex items-center mb-3">
                  <div className={`w-4 h-4 md:w-5 md:h-5 rounded-full border-2 mr-2 md:mr-3 flex items-center justify-center ${paymentMethod === "upi" ? 'border-purple-500 bg-purple-500' : 'border-gray-300'}`}>
                    {paymentMethod === "upi" && <HiCheck className="text-white text-xs md:text-sm" />}
                  </div>
                  <div>
                    <p className="font-bold text-sm md:text-base">📱 UPI Payment</p>
                    <p className="text-gray-600 text-xs md:text-sm">Google Pay, PhonePe, BHIM, PayTM</p>
                  </div>
                </div>
                {paymentMethod === "upi" && (
                  <div className="ml-6 md:ml-8">
                    <input
                      type="text"
                      name="upiId"
                      value={formData.upiId}
                      onChange={handleInputChange}
                      placeholder="yourname@upi"
                      className={`w-full border rounded-md p-2 text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 ${errors.upiId ? 'border-red-500' : 'border-gray-300'}`}
                    />
                    {errors.upiId && <p className="text-red-500 text-xs mt-1">{errors.upiId}</p>}
                  </div>
                )}
              </div>

              {/* Google Pay */}
              <div 
                onClick={() => setPaymentMethod("gpay")}
                className={`p-3 md:p-4 border-2 rounded-lg cursor-pointer transition ${paymentMethod === "gpay" ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-gray-400'}`}
              >
                <div className="flex items-center">
                  <div className={`w-4 h-4 md:w-5 md:h-5 rounded-full border-2 mr-2 md:mr-3 flex items-center justify-center ${paymentMethod === "gpay" ? 'border-blue-500 bg-blue-500' : 'border-gray-300'}`}>
                    {paymentMethod === "gpay" && <HiCheck className="text-white text-xs md:text-sm" />}
                  </div>
                  <div>
                    <p className="font-bold text-sm md:text-base">🔵 Google Pay</p>
                    <p className="text-gray-600 text-xs md:text-sm">Fast & secure payment with Google Pay</p>
                  </div>
                </div>
              </div>

              {/* Apple Pay */}
              <div 
                onClick={() => setPaymentMethod("apple")}
                className={`p-3 md:p-4 border-2 rounded-lg cursor-pointer transition ${paymentMethod === "apple" ? 'border-gray-900 bg-gray-100' : 'border-gray-300 hover:border-gray-400'}`}
              >
                <div className="flex items-center">
                  <div className={`w-4 h-4 md:w-5 md:h-5 rounded-full border-2 mr-2 md:mr-3 flex items-center justify-center ${paymentMethod === "apple" ? 'border-gray-900 bg-gray-900' : 'border-gray-300'}`}>
                    {paymentMethod === "apple" && <HiCheck className="text-white text-xs md:text-sm" />}
                  </div>
                  <div>
                    <p className="font-bold text-sm md:text-base">🍎 Apple Pay</p>
                    <p className="text-gray-600 text-xs md:text-sm">One-tap payment for iPhone & iPad</p>
                  </div>
                </div>
              </div>

              {/* Net Banking */}
              <div 
                onClick={() => setPaymentMethod("netbanking")}
                className={`p-3 md:p-4 border-2 rounded-lg cursor-pointer transition ${paymentMethod === "netbanking" ? 'border-indigo-500 bg-indigo-50' : 'border-gray-300 hover:border-gray-400'}`}
              >
                <div className="flex items-center">
                  <div className={`w-4 h-4 md:w-5 md:h-5 rounded-full border-2 mr-2 md:mr-3 flex items-center justify-center ${paymentMethod === "netbanking" ? 'border-indigo-500 bg-indigo-500' : 'border-gray-300'}`}>
                    {paymentMethod === "netbanking" && <HiCheck className="text-white text-xs md:text-sm" />}
                  </div>
                  <div>
                    <p className="font-bold text-sm md:text-base">🏦 Net Banking</p>
                    <p className="text-gray-600 text-xs md:text-sm">All major banks supported</p>
                  </div>
                </div>
              </div>

              {/* Digital Wallets */}
              <div 
                onClick={() => setPaymentMethod("wallet")}
                className={`p-3 md:p-4 border-2 rounded-lg cursor-pointer transition ${paymentMethod === "wallet" ? 'border-orange-500 bg-orange-50' : 'border-gray-300 hover:border-gray-400'}`}
              >
                <div className="flex items-center">
                  <div className={`w-4 h-4 md:w-5 md:h-5 rounded-full border-2 mr-2 md:mr-3 flex items-center justify-center ${paymentMethod === "wallet" ? 'border-orange-500 bg-orange-500' : 'border-gray-300'}`}>
                    {paymentMethod === "wallet" && <HiCheck className="text-white text-xs md:text-sm" />}
                  </div>
                  <div>
                    <p className="font-bold text-sm md:text-base">💳 Digital Wallets</p>
                    <p className="text-gray-600 text-xs md:text-sm">Amazon Pay, Freecharge, Mobikwik</p>
                  </div>
                </div>
              </div>

              {/* Credit/Debit Card */}
              <div 
                onClick={() => setPaymentMethod("card")}
                className={`p-3 md:p-4 border-2 rounded-lg cursor-pointer transition ${paymentMethod === "card" ? 'border-teal-600 bg-teal-50' : 'border-gray-300 hover:border-gray-400'}`}
              >
                <div className="flex items-center">
                  <div className={`w-4 h-4 md:w-5 md:h-5 rounded-full border-2 mr-2 md:mr-3 flex items-center justify-center ${paymentMethod === "card" ? 'border-teal-600 bg-teal-600' : 'border-gray-300'}`}>
                    {paymentMethod === "card" && <HiCheck className="text-white text-xs md:text-sm" />}
                  </div>
                  <div>
                    <p className="font-bold text-sm md:text-base">💳 Credit/Debit Card</p>
                    <p className="text-gray-600 text-xs md:text-sm">Visa, MasterCard, American Express</p>
                  </div>
                </div>
              </div>

              {/* EMI Option */}
              <div 
                onClick={() => setPaymentMethod("emi")}
                className={`p-3 md:p-4 border-2 rounded-lg cursor-pointer transition ${paymentMethod === "emi" ? 'border-rose-500 bg-rose-50' : 'border-gray-300 hover:border-gray-400'}`}
              >
                <div className="flex items-center">
                  <div className={`w-4 h-4 md:w-5 md:h-5 rounded-full border-2 mr-2 md:mr-3 flex items-center justify-center ${paymentMethod === "emi" ? 'border-rose-500 bg-rose-500' : 'border-gray-300'}`}>
                    {paymentMethod === "emi" && <HiCheck className="text-white text-xs md:text-sm" />}
                  </div>
                  <div>
                    <p className="font-bold text-sm md:text-base">📊 EMI Option</p>
                    <p className="text-gray-600 text-xs md:text-sm">0% EMI on select credit cards</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Order Total */}
        <div className="bg-white p-4 md:p-6 rounded-lg shadow-md h-fit md:sticky md:top-20">
          <h2 className="text-lg md:text-2xl font-bold mb-4 md:mb-6">Order Total</h2>
          
          <div className="space-y-3 md:space-y-4 border-b border-gray-300 pb-4 md:pb-6 mb-4 md:mb-6">
            <div className="flex justify-between text-sm md:text-base">
              <span className="text-gray-600">Subtotal</span>
              <span className="font-semibold">Rs. {totalPrice}</span>
            </div>
            <div className="flex justify-between text-sm md:text-base">
              <span className="text-gray-600">Shipping</span>
              <span className="font-semibold text-green-600">FREE</span>
            </div>
            <div className="flex justify-between text-sm md:text-base">
              <span className="text-gray-600">Tax (0%)</span>
              <span className="font-semibold">Rs. 0</span>
            </div>
          </div>

          <div className="flex justify-between text-lg md:text-2xl font-bold mb-4 md:mb-6">
            <span>Total:</span>
            <span className="text-teal-600">Rs. {totalPrice}</span>
          </div>

          <button
            onClick={handlePlaceOrder}
            className="w-full bg-teal-600 text-white py-2 md:py-3 rounded-md font-bold hover:bg-teal-700 transition-colors mb-2 md:mb-3 text-sm md:text-base"
          >
            Place Order
          </button>

          <Link
            to="/cart"
            className="w-full block text-center bg-gray-300 text-gray-800 py-2 md:py-3 rounded-md font-bold hover:bg-gray-400 transition-colors text-sm md:text-base"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}

export default CheckoutPage;
