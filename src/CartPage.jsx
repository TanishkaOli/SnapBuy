<<<<<<< HEAD
import React, {useEffect, useState} from "react";
import {getProductData} from "./api";
import { Link } from 'react-router-dom';
import { HiArrowSmLeft } from 'react-icons/hi';

function CartPage({cart, onRemoveFromCart}) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const productIds = Object.keys(cart);

  useEffect (function () {
    if (productIds.length === 0) {
      setLoading(false);
      return;
    }
    
    Promise.all(productIds.map(id => getProductData(id))).then(function(allProducts) {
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

  if (Object.keys(cart).length === 0) {
    return (
      <div className="max-w-6xl mx-auto px-3 sm:px-4 md:px-6 py-8">
        <Link className="text-indigo-500 flex items-center hover:text-indigo-700 mb-6 text-sm md:text-base" to="/"><HiArrowSmLeft className="text-2xl mr-2" /> Back to Shopping</Link>
        <div className="text-center py-16">
          <p className="text-2xl sm:text-3xl font-bold text-gray-700 mb-4">Your Cart is Empty</p>
          <Link className="bg-blue-500 text-white px-6 py-2 rounded-md hover:bg-blue-600 inline-block text-sm md:text-base" to="/">Continue Shopping</Link>
        </div>
      </div>
    );
  }

  const totalPrice = products.reduce((sum, product) => sum + (product.price * (cart[String(product.id)] || 0)), 0).toFixed(2);
  const totalItems = Object.values(cart).reduce((sum, count) => sum + count, 0);
    
  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-4 md:px-6 py-6">
      <Link className="text-indigo-500 flex items-center hover:text-indigo-700 mb-6 font-semibold text-sm md:text-base" to="/"><HiArrowSmLeft className="text-2xl mr-2" /> Back to Shopping</Link>
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6">Shopping Cart</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-8">
        <div className="lg:col-span-2">
          {products.map(function(product){
            const quantity = cart[String(product.id)];
            return (
              <div key={product.id} className="bg-white p-4 md:p-6 rounded-lg shadow-md mb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between border border-gray-200 hover:shadow-lg transition gap-3 md:gap-4">
                <div className="flex items-center flex-1 gap-3 md:gap-4 w-full">
                  <img src={product.image || product.thumbnail} alt={product.title} className="w-16 h-16 md:w-24 md:h-24 object-cover rounded-md flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-sm md:text-lg mb-1 md:mb-2 line-clamp-2">{product.title}</p>
                    <p className="text-gray-600 mb-1 md:mb-2 text-xs md:text-sm">{product.category}</p>
                    <p className="text-lg md:text-2xl font-bold text-orange-500">Rs. {product.price}</p>
                  </div>
                </div>
                <div className="text-right ml-auto w-full sm:w-auto">
                  <p className="text-gray-600 mb-2 text-sm">Qty: <span className="font-bold">{quantity}</span></p>
                  <p className="text-lg md:text-2xl font-bold mb-3">Rs. {(product.price * quantity).toFixed(2)}</p>
                  <button 
                    onClick={() => onRemoveFromCart(String(product.id))}
                    className="bg-red-500 text-white px-3 md:px-4 py-2 rounded-md hover:bg-red-600 transition font-semibold text-sm md:text-base w-full sm:w-auto"
                  >
                    Remove
                  </button>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="bg-white p-4 md:p-6 rounded-lg shadow-md border border-gray-200 h-fit md:sticky md:top-20">
          <h2 className="text-lg md:text-2xl font-bold mb-4">Order Summary</h2>
          <div className="border-t border-b border-gray-300 py-3 md:py-4 mb-4">
            <div className="flex justify-between mb-2 text-sm md:text-base">
              <span>Total Items:</span>
              <span className="font-bold">{totalItems}</span>
            </div>
            <div className="flex justify-between mb-2 text-sm md:text-base">
              <span>Subtotal:</span>
              <span className="font-bold">Rs. {totalPrice}</span>
            </div>
          </div>
          <div className="flex justify-between text-lg md:text-2xl font-bold mb-4 md:mb-6">
            <span>Total:</span>
            <span className="text-teal-600">Rs. {totalPrice}</span>
          </div>
          <Link 
            to="/checkout"
            className="w-full block text-center bg-teal-600 text-white py-2 md:py-3 rounded-md font-bold hover:bg-teal-700 transition text-sm md:text-base"
          >
            Proceed to Checkout
          </Link>
        </div>
      </div>

    </div>
  );
=======
import React, {useEffect} from "react";
import {getProductData} from "./api";


function CartPage({cart}) {
  const [products, setProducts] = useState([]);
  const productIds = Object.keys(cart);
  console.log("product ids",productIds);

  useEffect (function () {
    for(let i = 0;i< productIds.length;i++) {
      getProductData(productIds[i]).then(function(product) {
        console.log("Product",product);
        setProducts([...products,product]);
      });
    }
  },[]);
    
  return <div>{products.map(function(p){return <div key={p.id}>{p.name}</div>})}</div>
  
>>>>>>> 5e98a3403c7f2c075420034e796c1d0b093554c8
}

export default CartPage;