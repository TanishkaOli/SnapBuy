import React,{ useState , useEffect } from 'react';
import ProductList from './ProductList';
import { getProductList } from './api';
import NoMatching from './NoMatching'; 
import Loading from './Loading';
<<<<<<< HEAD
import HeroBanner from './HeroBanner';
import SkeletonLoader from './SkeletonLoader';
import { useSearchParams } from 'react-router-dom';

function ProductListPage({ onToggleWishlist, wishlist, handleAddToCart }) {
  const [searchParams] = useSearchParams();
  const [productList , setProductList] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [query, setQuery] = useState(searchParams.get('search') || "");
  const [sort, setSort] = useState("default");
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || "all");
  const [categories, setCategories] = useState([]);
=======

function ProductListPage() {
  const [productList , setProductList] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("default");
>>>>>>> 5e98a3403c7f2c075420034e796c1d0b093554c8

  useEffect(
    function () {
     const xyz = getProductList();

      xyz.then(function (products) {
        setProductList(products);
<<<<<<< HEAD
        // Extract unique categories
        const uniqueCategories = [...new Set(products.map(p => p.category))];
        setCategories(uniqueCategories);
=======
>>>>>>> 5e98a3403c7f2c075420034e796c1d0b093554c8
        setLoading(false);
        return products[0];
       });
    },
    []
  );

<<<<<<< HEAD
  // Update filters when URL params change
  useEffect(() => {
    const searchQuery = searchParams.get('search');
    const categoryQuery = searchParams.get('category');
    
    if (searchQuery) {
      setQuery(searchQuery);
    } else {
      setQuery("");
    }
    
    if (categoryQuery) {
      setSelectedCategory(categoryQuery);
    } else {
      setSelectedCategory("all");
    }
  }, [searchParams]);

=======
>>>>>>> 5e98a3403c7f2c075420034e796c1d0b093554c8

  
 let data = productList.filter(function (item) {
        
      const lowerCaseTitle = item.title.toLowerCase();
      const lowerCaseQuery = query.toLowerCase();
<<<<<<< HEAD
      
      // Search filter
      const matchesSearch = lowerCaseTitle.indexOf(lowerCaseQuery) != -1;
      
      // Price filter
      const matchesPrice = item.price >= priceRange[0] && item.price <= priceRange[1];
      
      // Category filter
      const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
      
      return matchesSearch && matchesPrice && matchesCategory;
=======
         
      return lowerCaseTitle.indexOf(lowerCaseQuery) != -1; 
      
>>>>>>> 5e98a3403c7f2c075420034e796c1d0b093554c8
    });

    if (sort == "price") {
      data.sort(function (x, y) {
        return x.price - y.price;
      });
    } else if (sort == "name") {
      data.sort(function(x, y) {
        return x.title < y.title ? -1 : 1; 
      });
    } else if (sort == "hprice") {
      data.sort(function (x, y) {
        return (y.price - x.price);
      });
    }
  

  
  function handleQueryChange(event) {
  setQuery(event.target.value);
  }
    function handleSortChange(event) {
      setSort(event.target.value);
  }

<<<<<<< HEAD
  function handlePriceChange(newValue) {
    setPriceRange(newValue);
  }

  function handleCategoryChange(event) {
    setSelectedCategory(event.target.value);
  }

if (loading) {
  return (
    <div className="max-w-7xl mx-auto p-3 sm:p-4 md:p-6">
      <SkeletonLoader type="banner" />
      <div className="mt-8">
        <SkeletonLoader type="product" count={6} />
      </div>
    </div>
  );
=======
if (loading) {
  return <Loading />;
>>>>>>> 5e98a3403c7f2c075420034e796c1d0b093554c8
}
  
  return ( 
    
<<<<<<< HEAD
    <div className="max-w-7xl mx-auto p-3 sm:p-4 md:p-6">
      {/* Hero Banner */}
      <HeroBanner />
      
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 text-gray-800 mt-8">Our Products</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6">
        {/* Filters Sidebar */}
        <div className="md:col-span-1">
          <div className="bg-white p-4 md:p-6 rounded-lg shadow-md h-fit sticky top-20 border-l-4 border-teal-600">
          <h2 className="text-2xl font-bold mb-6">Filters</h2>
          
          {/* Search */}
          <div className="mb-6">
            <label className="block text-sm font-semibold mb-2">Search</label>
            <input 
              value={query}
              placeholder="Search products..." 
              className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              onChange={handleQueryChange}
            />
          </div>

          {/* Price Filter */}
          <div className="mb-6 pb-6 border-b border-gray-200">
            <label className="block text-sm font-semibold mb-3">Price Range</label>
            <div className="space-y-2">
              <input 
                type="range" 
                min="0" 
                max="1000" 
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], +e.target.value])}
                className="w-full"
              />
              <div className="flex justify-between text-sm">
                <span>Rs. {priceRange[0]}</span>
                <span>Rs. {priceRange[1]}</span>
              </div>
              <button 
                onClick={() => setPriceRange([0, 1000])}
                className="text-blue-500 text-sm hover:text-blue-700"
              >
                Reset
              </button>
            </div>
          </div>

          {/* Category Filter */}
          <div className="mb-6 pb-6 border-b border-gray-200">
            <label className="block text-sm font-semibold mb-3">Category</label>
            <select 
              value={selectedCategory}
              onChange={handleCategoryChange}
              className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-teal-600"
            >
              <option value="all">All Categories</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Results Count */}
          <div className="p-3 bg-teal-50 rounded-lg border border-teal-200">
            <p className="text-sm text-gray-700">
              <span className="font-bold text-teal-600">{data.length}</span> products found
            </p>
          </div>

          {/* Clear All Filters */}
          {(query || priceRange[1] !== 1000 || selectedCategory !== "all") && (
            <button 
              onClick={() => {
                setQuery("");
                setPriceRange([0, 1000]);
                setSelectedCategory("all");
              }}
              className="w-full mt-4 bg-red-500 text-white py-2 rounded-md hover:bg-red-600 transition font-semibold text-sm"
            >
              Clear All Filters
            </button>
          )}
        </div>
        </div>

        {/* Products Grid */}
        <div className="lg:col-span-3">
          {/* Sort Option */}
          <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <p className="text-gray-600 text-sm sm:text-base">Showing {data.length} results</p>
            <select 
              onChange={handleSortChange} 
              className="bg-white border border-gray-300 rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600 w-full sm:w-auto"
              value={sort}
            >
              <option value="default">DEFAULT SORTING</option>
              <option value="name">Sort By Name</option>
              <option value="price">Sort by Price Low to High</option>
              <option value="hprice">Sort by Price High to Low</option>
            </select>
          </div>

          {/* Products List */}
          {data.length > 0 && <ProductList products = {data} onToggleWishlist={onToggleWishlist} wishlist={wishlist} />}
          {data.length == 0 && <NoMatching />}
        </div>
      </div>
=======
    <div className="p-2 max-w-6xl mx-auto bg-white px-9 py-12.5 my-16 ">
              <input className="bg-gray-200"
              value = {query}
              placeholder="search" 
              className="border border-gray-700 rounded-md mb-5 "
              onChange = {handleQueryChange}
              />

            <select onChange={handleSortChange} 
            className="mb-5 bg-gray-200 rounded-md mr-2"
             value = {sort}
            >
            
            <option value="default">DEFAULT SORTING</option>
            <option value="name">Sort By Name</option>
            <option value="price">Sort by Price Low to High</option>
            <option value="hprice">Sort by Price High to Low</option>
            
          </select>
          


        {data.length > 0 && <ProductList products = {data} />}
        {data.length == 0 && <NoMatching />}

    
        
>>>>>>> 5e98a3403c7f2c075420034e796c1d0b093554c8

    </div>
   
    );
<<<<<<< HEAD
}
=======
} 

   
    

  
>>>>>>> 5e98a3403c7f2c075420034e796c1d0b093554c8

export default ProductListPage;