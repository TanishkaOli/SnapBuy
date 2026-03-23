import React, { useEffect, useState } from 'react';
<<<<<<< HEAD
import { Link, useParams } from 'react-router-dom';
import { HiArrowSmLeft, HiHeart, HiStar, HiShoppingCart, HiCheck, HiTruck, HiRefresh } from 'react-icons/hi';
import NotFound from './NotFound';
import Loading from './Loading';
import ImageCarousel from './ImageCarousel';
import VariantSelector from './VariantSelector';
import ProductSpecifications from './ProductSpecifications';
import ReviewsSection from './ReviewsSection';
import RelatedProducts from './RelatedProducts';
import { getProductById, getRelatedProducts } from './productsData';

function ProductDetail({ onAddToCart, onToggleWishlist, isInWishlist }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [count, setCount] = useState(1);
  const [relatedProducts, setRelatedProducts] = useState([]);

  useEffect(() => {
    const productData = getProductById(parseInt(id));
    if (productData) {
      setProduct(productData);
      const related = getRelatedProducts(parseInt(id), 4);
      setRelatedProducts(related);
    }
    setLoading(false);
  }, [id]);

  if (loading) {
    return <Loading />;
  }

  if (!product) {
    return <NotFound />;
  }

  const handleAddToCart = () => {
    onAddToCart(product.id, count);
    setCount(1);
  };

  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b px-4 md:px-6 py-3">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-sm text-gray-600">
          <Link to="/" className="hover:text-orange-600 transition flex items-center gap-1">
            <HiArrowSmLeft /> Home
          </Link>
          <span>/</span>
          <span className="text-gray-900 font-medium">{product.category}</span>
          <span>/</span>
          <span className="text-orange-600 font-medium line-clamp-1">{product.title}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Image Section */}
          <div>
            <ImageCarousel images={product.images || [product.image]} />
          </div>

          {/* Product Info Section */}
          <div className="space-y-6">
            {/* Title and Rating */}
            <div>
              <h1 className="text-2xl md:text-4xl font-bold text-gray-900 mb-4">
                {product.title}
              </h1>

              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <HiStar
                        key={i}
                        className={`text-xl ${
                          i < Math.round(product.rating)
                            ? 'text-yellow-400'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="font-semibold text-gray-900">{product.rating}</span>
                </div>
                <span className="text-gray-600">({product.reviews} reviews)</span>
              </div>

              <p className="text-gray-700">{product.description}</p>
            </div>

            {/* Price Section */}
            <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-lg p-6 border border-orange-200">
              <div className="flex items-baseline gap-3 mb-3">
                <span className="text-4xl font-bold text-orange-600">${product.price}</span>
                {product.originalPrice && (
                  <>
                    <span className="text-2xl text-gray-500 line-through">
                      ${product.originalPrice}
                    </span>
                    <span className="bg-red-600 text-white px-3 py-1 rounded-full text-lg font-bold">
                      {discountPercent}% OFF
                    </span>
                  </>
                )}
              </div>
              <p className="text-sm text-green-700 font-semibold">
                💰 You Save: ${(product.originalPrice - product.price).toFixed(2)}
              </p>
            </div>

            {/* Stock & Delivery Info */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className={`rounded-lg p-4 flex items-center gap-3 ${
                product.inStock
                  ? 'bg-green-50 border border-green-200'
                  : 'bg-red-50 border border-red-200'
              }`}>
                <HiCheck className={`text-2xl ${
                  product.inStock ? 'text-green-600' : 'text-red-600'
                }`}/>
                <div>
                  <p className="font-semibold text-gray-900">
                    {product.inStock ? 'In Stock' : 'Out of Stock'}
                  </p>
                  {product.inStock && (
                    <p className="text-sm text-gray-600">Free pickup available</p>
                  )}
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-center gap-3">
                <HiTruck className="text-2xl text-blue-600" />
                <div>
                  <p className="font-semibold text-gray-900">
                    Delivery in {product.deliveryDays} days
                  </p>
                  <p className="text-sm text-gray-600">Free Shipping</p>
                </div>
              </div>

              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 flex items-center gap-3">
                <HiRefresh className="text-2xl text-purple-600" />
                <div>
                  <p className="font-semibold text-gray-900">Returns</p>
                  <p className="text-sm text-gray-600">30 days return</p>
                </div>
              </div>
            </div>

            {/* Variants */}
            <VariantSelector variants={product.variants || {}} />

            {/* Quantity & Add to Cart */}
            <div className="space-y-3 pt-4 border-t">
              <div className="flex items-center gap-4">
                <label className="font-semibold text-gray-900">Quantity:</label>
                <select
                  value={count}
                  onChange={(e) => setCount(Number(e.target.value))}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                    <option key={num} value={num}>{num}</option>
                  ))}
                </select>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className={`flex-1 py-3 px-6 rounded-lg font-bold text-white flex items-center justify-center gap-2 transition-all transform hover:scale-105 ${
                    product.inStock
                      ? 'bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700'
                      : 'bg-gray-400 cursor-not-allowed'
                  }`}
                >
                  <HiShoppingCart className="text-xl" />
                  {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                </button>

                <button
                  onClick={() => onToggleWishlist(product.id)}
                  className={`py-3 px-6 rounded-lg font-bold transition-all ${
                    isInWishlist && isInWishlist[product.id]
                      ? 'bg-red-600 text-white hover:bg-red-700'
                      : 'bg-gray-200 text-red-600 hover:bg-red-50'
                  }`}
                >
                  <HiHeart className="text-xl" />
                </button>
              </div>

              {/* Buy Now Button */}
              <button className="w-full py-3 bg-white border-2 border-orange-600 text-orange-600 rounded-lg font-bold hover:bg-orange-50 transition">
                🛒 Buy Now
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 gap-3 p-4 bg-gray-100 rounded-lg">
              <div className="text-center">
                <p className="text-2xl">✓</p>
                <p className="text-xs font-semibold text-gray-900">100% Authentic</p>
              </div>
              <div className="text-center">
                <p className="text-2xl">🛡️</p>
                <p className="text-xs font-semibold text-gray-900">Secure Payment</p>
              </div>
              <div className="text-center">
                <p className="text-2xl">📦</p>
                <p className="text-xs font-semibold text-gray-900">Free Returns</p>
              </div>
              <div className="text-center">
                <p className="text-2xl">⏱️</p>
                <p className="text-xs font-semibold text-gray-900">24/7 Support</p>
              </div>
            </div>
          </div>
        </div>

        {/* Specifications */}
        <ProductSpecifications specs={product.specs} />

        {/* Reviews */}
        <ReviewsSection
          reviews={product.reviews_list}
          rating={product.rating}
          reviewCount={product.reviews}
        />

        {/* Related Products */}
        <RelatedProducts
          products={relatedProducts}
          onToggleWishlist={onToggleWishlist}
          wishlist={isInWishlist}
        />
      </div>
    </div>
  );
=======
import {Link, useParams} from 'react-router-dom';
import { getProductData} from './api';
import Loading from './Loading';
import {HiArrowSmLeft, HiArrowSmRight} from "react-icons/hi";
import NotFound from './NotFound';


function ProductDetail({ onAddToCart }) {
  const id = +useParams().id;
  const [product, setProduct] = useState();
  const [loading, setLoading] = useState(true);
  const [count, setCount] = useState(1);


useEffect(
  function() {
    const p = getProductData(id);
    p.then(function(product) {
      console.log("api ka response aa gaya",product);
    setProduct(product);
      setLoading(false);
  });

    p.catch(function (error) {
      console.log("api m kuch error aaya",error);
      setLoading(false);
    });
},
  [id]
);

function handleCountChange(event) {
  setCount(+event.target.value);}

  function handleButtonClick() {
    onAddToCart(id, count);
  }


  
  if(loading) {
    return <Loading />
  }

  if(!product) {
    return <NotFound />;
  }

  return (
    
  <>
        <Link className="mt-2 text-indigo-500 flex items-center"to="/">< HiArrowSmLeft className="text-5xl" /> Back 
      </Link>
      <div className="ml-3 mt-4 px-4">

      <img className="w-20" src = {product.thumbnail}/>
      <h1 className="text-4xl mb-2">{product.title}</h1>
      <h1 className="font-bold mb-2">{product.price}</h1>
      <p className="text-4xl mb-2">{product.description}</p>

        <input 
          value={count}
          onChange={handleCountChange}
          className="border border-gray-400 rounded-md w-12 p-2"
          type="number"
          />
        <button onClick={handleButtonClick} 
          className="bg-orange-500 text-white py-2 px-8 ml-2 rounded-md">
          Add to cart
        </button>
</div>
     <div className="flex justify-between px-5 ">
       <div>
         {id > 1 && ( 
      <Link className="mt-2 text-indigo-500 flex items-center"to={"/products/" + (id - 1)}>< HiArrowSmLeft className="text-2xl" /> Previous 
      </Link>
      )}
         </div>
       <div>
      <Link className="mt-2 text-indigo-500 flex items-center"
    to={"/products/" + (id + 1)}>< HiArrowSmRight className="text-2xl" />Next 
    </Link>
         </div>
     </div>
  </>);

 
>>>>>>> 5e98a3403c7f2c075420034e796c1d0b093554c8
}

export default ProductDetail;

