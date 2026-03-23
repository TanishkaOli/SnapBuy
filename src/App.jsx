import React, { useState } from 'react';
<<<<<<< HEAD
import EnhancedNavbar from './EnhancedNavbar';
=======
import Navbar from './Navbar';
>>>>>>> 5e98a3403c7f2c075420034e796c1d0b093554c8
import Footer from './Footer';
import ProductDetail from './ProductDetail';
import ProductListPage from './ProductListPage';
import { Routes, Route } from 'react-router-dom';
import NotFound from './NotFound';
import SignUpPage from './SignUpPage';
import CartPage from './CartPage';
<<<<<<< HEAD
import CheckoutPage from './CheckoutPage';
import OrderConfirmation from './OrderConfirmation';
import WishlistPage from './WishlistPage';
import ProfilePage from './ProfilePage';
import OrdersPage from './OrdersPage';
import Toast, { useToast } from './Toast';
=======
>>>>>>> 5e98a3403c7f2c075420034e796c1d0b093554c8

function App() {
  const savedDataString = localStorage.getItem("my-cart") || "{}";
  const savedData = JSON.parse(savedDataString);
<<<<<<< HEAD
  const savedWishlistString = localStorage.getItem("my-wishlist") || "{}";
  const savedWishlistData = JSON.parse(savedWishlistString);

  const [cart, setCart] = useState(savedData);
  const [wishlist, setWishlist] = useState(savedWishlistData);
  const { toasts, showToast, removeToast } = useToast();

  const handleAddToCart = (productId, count) => {
    const id = String(productId);
    let oldCount = cart[id] || 0;
    const newCart = { ...cart, [id]: oldCount + count };
    setCart(newCart);
    const cartString = JSON.stringify(newCart);
    localStorage.setItem("my-cart", cartString);
    showToast('✅ Item added to cart!', 'success', 2500);
  };

  const handleRemoveFromCart = (productId) => {
    const id = String(productId);
    const newCart = { ...cart };
    delete newCart[id];
    setCart(newCart);
    const cartString = JSON.stringify(newCart);
    localStorage.setItem("my-cart", cartString);
    showToast('❌ Item removed from cart', 'info', 2000);
  };

  const handleToggleWishlist = (productId) => {
    const id = String(productId);
    const newWishlist = { ...wishlist };
    if (newWishlist[id]) {
      delete newWishlist[id];
      showToast('❤️ Removed from wishlist', 'info', 2000);
    } else {
      newWishlist[id] = true;
      showToast('❤️ Added to wishlist!', 'success', 2000);
    }
    setWishlist(newWishlist);
    const wishlistString = JSON.stringify(newWishlist);
    localStorage.setItem("my-wishlist", wishlistString);
  };

  const handleRemoveFromWishlist = (productId) => {
    const id = String(productId);
    const newWishlist = { ...wishlist };
    delete newWishlist[id];
    setWishlist(newWishlist);
    const wishlistString = JSON.stringify(newWishlist);
    localStorage.setItem("my-wishlist", wishlistString);
    showToast('❤️ Removed from wishlist', 'info', 2000);
=======

  const [cart, setCart] = useState(savedData);
  const handleAddToCart = (productId, count) => {
    let oldCount = cart[productId] || 0;

    const newCart = { ...cart, [productId]: oldCount + count };
    setCart(newCart);
    const cartString = JSON.stringify(newCart);
    localStorage.setItem("my-cart", cartString);
>>>>>>> 5e98a3403c7f2c075420034e796c1d0b093554c8
  };

  const totalCount = Object.keys(cart).reduce(function(previous, current) {
    return previous + cart[current];
  }, 0);

<<<<<<< HEAD
  const wishlistCount = Object.keys(wishlist).length;

  return (
    <div className="bg-gray-100 h-screen overflow-scroll flex flex-col ">
      <EnhancedNavbar cartCount={totalCount} wishlistCount={wishlistCount} />
      <Toast toasts={toasts} removeToast={removeToast} />
      <div className="grow">
        <Routes>
          <Route index element={<ProductListPage onToggleWishlist={handleToggleWishlist} wishlist={wishlist} handleAddToCart={handleAddToCart} />}></Route>
          <Route path="/products/:id" element={<ProductDetail onAddToCart={handleAddToCart} onToggleWishlist={handleToggleWishlist} isInWishlist={wishlist} />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/wishlist" element={<WishlistPage wishlist={wishlist} onRemoveFromWishlist={handleRemoveFromWishlist} onAddToCart={handleAddToCart} />} />
          <Route path="/cart" element={<CartPage cart={cart} onRemoveFromCart={handleRemoveFromCart}/>} />
          <Route path="/checkout" element={<CheckoutPage cart={cart} />} />
          <Route path="/order-confirmation" element={<OrderConfirmation />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="*" element={<NotFound />} />
=======
  return (
    <div className="bg-gray-100 h-screen overflow-scroll flex flex-col ">
      <Navbar productCount={totalCount} />
      <div className="grow">
        <Routes>
          <Route index element={<ProductListPage />}></Route>
          <Route path="/products/:id" element={<ProductDetail onAddToCart={handleAddToCart} />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="*" element={<NotFound />} />
          <Route path="/cart" element={<CartPage cart={cart}/>} />
>>>>>>> 5e98a3403c7f2c075420034e796c1d0b093554c8
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default App;