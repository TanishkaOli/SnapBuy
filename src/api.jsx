import axios from "axios";
<<<<<<< HEAD
import { getAllProducts, getProductById } from './productsData';

// Use local enhanced products data first, fallback to API
export function getProductData(id) {
  return new Promise(async (resolve, reject) => {
    const numId = parseInt(id);
    
    // Try to find in local enhanced products first
    const localProduct = getProductById(numId);
    if (localProduct) {
      resolve(localProduct);
      return;
    }
    
    // If not found locally, fetch from API
    try {
      const response = await axios.get(`https://dummyjson.com/products/${numId}`);
      const product = response.data;
      
      // Enhance API product with missing properties
      resolve({
        id: product.id,
        title: product.title,
        price: product.price,
        originalPrice: Math.round(product.price * 1.3),
        category: product.category,
        image: product.thumbnail,
        images: [product.thumbnail, ...(product.images || [])],
        rating: product.rating,
        reviews: product.reviews?.length || 0,
        inStock: true,
        deliveryDays: 2,
        description: product.description,
        specs: {},
        variants: {
          color: ['Default'],
          size: ['One Size']
        },
        reviews_list: product.reviews || []
      });
    } catch (error) {
      reject(new Error('Product not found'));
    }
  });
}

export function getProductList() {
  return new Promise(async (resolve) => {
    try {
      // Get local enhanced products
      const localProducts = getAllProducts();
      
      // Fetch API products
      const response = await axios.get("https://dummyjson.com/products");
      const apiProducts = response.data.products || [];
      
      // Enhance API products to match our structure
      const enhancedApiProducts = apiProducts.map(product => ({
        id: product.id + 200, // Offset IDs to avoid conflicts
        title: product.title,
        price: Math.round(product.price),
        originalPrice: Math.round(product.price * 1.3),
        category: product.category,
        image: product.thumbnail,
        images: [product.thumbnail, ...(product.images || [])],
        rating: product.rating,
        reviews: product.reviews?.length || 0,
        inStock: true,
        deliveryDays: Math.floor(Math.random() * 3) + 1,
        description: product.description,
        specs: {},
        variants: {
          color: ['Default'],
          size: ['One Size']
        },
        reviews_list: product.reviews || []
      }));
      
      // Merge both arrays - new enhanced products first, then API products
      const allProducts = [...localProducts, ...enhancedApiProducts];
      resolve(allProducts);
    } catch (error) {
      console.log("Error fetching from API, using local products only", error);
      // Fallback to just local products if API fails
      resolve(getAllProducts());
    }
  });
}
=======

export function getProductData(id) {
    return axios.get(" https://dummyjson.com/products/" + id).then(function (response) {
      return response.data;
    });

}

export function getProductList() {
return axios.get(" https://dummyjson.com/products").then(function (response) {
  return response.data.products;
});
  }
>>>>>>> 5e98a3403c7f2c075420034e796c1d0b093554c8
  
