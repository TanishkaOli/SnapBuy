import React from 'react';
import Product from './Product';
  
function ProductList({products, onToggleWishlist, wishlist}) {
   return (
        
    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3 md:gap-4 w-full">
      {products.map(function(item){
      return (
        <Product key= {item.title} {...item} onToggleWishlist={onToggleWishlist} isInWishlist={wishlist}
          />
      );
    })}
    </div>
  );
}


export default ProductList;