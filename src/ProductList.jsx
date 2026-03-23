import React from 'react';
import Product from './Product';
  
<<<<<<< HEAD
function ProductList({products, onToggleWishlist, wishlist}) {
   return (
        
    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3 md:gap-4 w-full">
      {products.map(function(item){
      return (
        <Product key= {item.title} {...item} onToggleWishlist={onToggleWishlist} isInWishlist={wishlist}
=======
function ProductList({products}) {
   return (
        
    <div className="md:grid grid-cols-3 gap-2 space-y-2 md:space-4 ">
      {products.map(function(item){
      return (
        <Product key= {item.title} {...item}
>>>>>>> 5e98a3403c7f2c075420034e796c1d0b093554c8
          />
      );
    })}
    </div>
  );
}


export default ProductList;