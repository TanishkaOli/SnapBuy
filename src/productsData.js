// Enhanced Products Database with 50+ items across all categories

export const enhancedProducts = [
  // ============ ELECTRONICS ============
  {
    id: 1,
    title: "iPhone 15 Pro Max",
    price: 999,
    originalPrice: 1199,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1592286927505-1def25115558?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1592286927505-1def25115558?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1511707267537-b85faf00021e?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop"
    ],
    rating: 4.8,
    reviews: 2543,
    inStock: true,
    deliveryDays: 2,
    description: "Latest iPhone with A18 Pro chip, 48MP camera, 120Hz display",
    specs: {
      processor: "A18 Pro",
      ram: "8GB",
      storage: "256GB",
      display: "6.7 inch OLED",
      camera: "48MP + 12MP",
      battery: "4685 mAh",
      warranty: "1 Year"
    },
    variants: {
      color: ["Space Black", "Silver", "Gold", "Deep Purple"],
      storage: ["256GB", "512GB", "1TB"]
    },
    reviews_list: [
      { user: "Rajesh Kumar", rating: 5, date: "Mar 20", text: "Excellent phone! Amazing camera quality." },
      { user: "Priya Singh", rating: 5, date: "Mar 18", text: "Best display ever seen. Totally worth it!" },
      { user: "Amit Patel", rating: 4, date: "Mar 15", text: "Great phone but battery could be better." }
    ]
  },
  {
    id: 2,
    title: "Samsung Galaxy S24 Ultra",
    price: 1099,
    originalPrice: 1299,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1511707267537-b85faf00021e?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1511707267537-b85faf00021e?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1592286927505-1def25115558?w=400&h=400&fit=crop"
    ],
    rating: 4.7,
    reviews: 1890,
    inStock: true,
    deliveryDays: 2,
    description: "Flagship android phone with S24 processor",
    specs: {
      processor: "Snapdragon 8 Gen 3",
      ram: "12GB",
      storage: "512GB",
      display: "6.8 inch AMOLED",
      camera: "200MP + 50MP",
      battery: "5000 mAh",
      warranty: "2 Years"
    },
    variants: {
      color: ["Black", "Silver", "Blue"],
      storage: ["256GB", "512GB"]
    },
    reviews_list: [
      { user: "Vikram Sharma", rating: 5, date: "Mar 19", text: "Powerful phone with amazing performance!" },
      { user: "Neha Desai", rating: 4, date: "Mar 17", text: "Good overall but design could be better." }
    ]
  },
  {
    id: 3,
    title: "MacBook Pro 16\" M3 Max",
    price: 3499,
    originalPrice: 3999,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop"
    ],
    rating: 4.9,
    reviews: 892,
    inStock: true,
    deliveryDays: 3,
    description: "Premium laptop for professionals and creators",
    specs: {
      processor: "Apple M3 Max",
      ram: "36GB",
      storage: "512GB SSD",
      display: "16 inch Retina",
      battery: "Up to 18 hours",
      weight: "2.1 kg",
      warranty: "1 Year"
    },
    variants: {
      color: ["Space Black", "Silver"],
      storage: ["512GB", "1TB", "2TB"]
    },
    reviews_list: [
      { user: "Dev Malhotra", rating: 5, date: "Mar 18", text: "Best laptop for development work!" }
    ]
  },
  {
    id: 4,
    title: "Sony WH-1000XM5 Headphones",
    price: 349,
    originalPrice: 399,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop"
    ],
    rating: 4.8,
    reviews: 3421,
    inStock: true,
    deliveryDays: 1,
    description: "Premium noise-canceling wireless headphones",
    specs: {
      driver: "40mm",
      frequency: "4Hz - 40kHz",
      noiseCanceling: "Yes",
      battery: "30 hours",
      weight: "250g",
      warranty: "2 Years"
    },
    variants: {
      color: ["Black", "Silver", "Cream"]
    },
    reviews_list: [
      { user: "Arjun Nair", rating: 5, date: "Mar 19", text: "Best noise cancellation! Worth every penny." }
    ]
  },
  {
    id: 5,
    title: "iPad Air 11\"",
    price: 599,
    originalPrice: 699,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=400&fit=crop"
    ],
    rating: 4.7,
    reviews: 1563,
    inStock: true,
    deliveryDays: 2,
    description: "Perfect tablet for work and creativity",
    specs: {
      processor: "M1 chip",
      display: "11 inch Liquid Retina",
      storage: "128GB",
      battery: "15.3 hours",
      warranty: "1 Year"
    },
    variants: {
      color: ["Space Gray", "Silver", "Blue"],
      storage: ["128GB", "256GB", "512GB"]
    },
    reviews_list: []
  },
  {
    id: 6,
    title: "Dell XPS 13 Laptop",
    price: 999,
    originalPrice: 1199,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1588872657840-218e7e66e3f0?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1588872657840-218e7e66e3f0?w=400&h=400&fit=crop"
    ],
    rating: 4.6,
    reviews: 987,
    inStock: true,
    deliveryDays: 3,
    description: "Ultra-thin and lightweight laptop",
    specs: {
      processor: "Intel Core i7",
      ram: "16GB",
      storage: "512GB SSD",
      display: "13.3 FHD",
      battery: "10 hours",
      weight: "1.2 kg"
    },
    variants: {
      color: ["Silver", "Frost"],
      storage: ["512GB", "1TB"]
    },
    reviews_list: []
  },
  {
    id: 7,
    title: "Samsung 55\" Smart TV",
    price: 599,
    originalPrice: 799,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=400&h=400&fit=crop"
    ],
    rating: 4.5,
    reviews: 654,
    inStock: true,
    deliveryDays: 4,
    description: "4K Ultra HD Smart TV with QLED",
    specs: {
      size: "55 inches",
      resolution: "4K UHD",
      refreshRate: "120Hz",
      type: "QLED",
      smartTV: "Tizen OS",
      warranty: "2 Years"
    },
    variants: {
      color: ["Black"]
    },
    reviews_list: []
  },
  {
    id: 8,
    title: "GoPro Hero 12",
    price: 499,
    originalPrice: 599,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&h=400&fit=crop"
    ],
    rating: 4.7,
    reviews: 523,
    inStock: true,
    deliveryDays: 2,
    description: "Action camera for adventure enthusiasts",
    specs: {
      sensor: "1/1.3 CMOS",
      video: "5.3K60 / 4K60",
      waterproof: "33ft",
      battery: "1.76 hours",
      weight: "153g"
    },
    variants: {
      color: ["Black", "White"]
    },
    reviews_list: []
  },

  // ============ FASHION ============
  {
    id: 9,
    title: "Nike Air Max 270",
    price: 129,
    originalPrice: 159,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=400&h=400&fit=crop"
    ],
    rating: 4.6,
    reviews: 2100,
    inStock: true,
    deliveryDays: 3,
    description: "Iconic Air Max sneakers with maximum comfort",
    specs: {
      brand: "Nike",
      type: "Sneaker",
      material: "Mesh & Synthetic",
      sole: "Rubber",
      collection: "Air Max"
    },
    variants: {
      size: ["6", "7", "8", "9", "10", "11", "12", "13"],
      color: ["Black/White", "White/Red", "Gray/Blue", "All Black"]
    },
    reviews_list: [
      { user: "Rohan Kumar", rating: 5, date: "Mar 19", text: "Very comfortable for daily wear!" },
      { user: "Simran Kaur", rating: 4, date: "Mar 17", text: "Great shoes but sizing runs small." }
    ]
  },
  {
    id: 10,
    title: "Levi's 501 Jeans",
    price: 79,
    originalPrice: 99,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1542272604-787c62d465d1?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1542272604-787c62d465d1?w=400&h=400&fit=crop"
    ],
    rating: 4.7,
    reviews: 1876,
    inStock: true,
    deliveryDays: 2,
    description: "Classic denim jeans - iconic fit",
    specs: {
      brand: "Levi's",
      type: "Denim",
      fit: "Original fit",
      material: "100% Cotton",
      wash: "Dark Blue"
    },
    variants: {
      size: ["28", "30", "32", "34", "36", "38", "40"],
      color: ["Dark Blue", "Black", "Light Blue"]
    },
    reviews_list: []
  },
  {
    id: 11,
    title: "Columbia Fleece Jacket",
    price: 89,
    originalPrice: 129,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=400&h=400&fit=crop"
    ],
    rating: 4.5,
    reviews: 543,
    inStock: true,
    deliveryDays: 2,
    description: "Warm and cozy fleece jacket for winter",
    specs: {
      brand: "Columbia",
      material: "Polyester fleece",
      lining: "Mesh",
      pockets: "2 front pockets"
    },
    variants: {
      size: ["XS", "S", "M", "L", "XL", "XXL"],
      color: ["Black", "Navy", "Gray", "Red"]
    },
    reviews_list: []
  },
  {
    id: 12,
    title: "Adidas Ultraboost Shoes",
    price: 179,
    originalPrice: 229,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop"
    ],
    rating: 4.8,
    reviews: 1543,
    inStock: true,
    deliveryDays: 2,
    description: "Premium running shoes with Boost technology",
    specs: {
      brand: "Adidas",
      type: "Running shoe",
      technology: "Boost",
      material: "Primeknit",
      sole: "Continental rubber"
    },
    variants: {
      size: ["5", "6", "7", "8", "9", "10", "11", "12"],
      color: ["Black", "White", "Gray", "Core Black/Ftwwht"]
    },
    reviews_list: []
  },
  {
    id: 13,
    title: "Tommy Hilfiger T-Shirt",
    price: 49,
    originalPrice: 69,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop"
    ],
    rating: 4.4,
    reviews: 876,
    inStock: true,
    deliveryDays: 2,
    description: "Classic cotton t-shirt from Tommy Hilfiger",
    specs: {
      brand: "Tommy Hilfiger",
      material: "100% Cotton",
      fit: "Classic fit",
      care: "Machine wash"
    },
    variants: {
      size: ["XS", "S", "M", "L", "XL", "XXL"],
      color: ["White", "Navy", "Black", "Light Blue", "Red"]
    },
    reviews_list: []
  },
  {
    id: 14,
    title: "Ray-Ban Sunglasses",
    price: 159,
    originalPrice: 199,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop"
    ],
    rating: 4.7,
    reviews: 2234,
    inStock: true,
    deliveryDays: 1,
    description: "Iconic Ray-Ban Aviator sunglasses",
    specs: {
      brand: "Ray-Ban",
      type: "Aviator",
      lensType: "Polarized",
      material: "Metal frame",
      uvProtection: "100% UVA/UVB"
    },
    variants: {
      color: ["Gold/Brown", "Silver/Blue", "Gun/Gray"]
    },
    reviews_list: []
  },

  // ============ SPORTS ============
  {
    id: 15,
    title: "Yoga Mat Premium",
    price: 39,
    originalPrice: 59,
    category: "Sports",
    image: "https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?w=400&h=400&fit=crop"
    ],
    rating: 4.6,
    reviews: 1200,
    inStock: true,
    deliveryDays: 2,
    description: "Non-slip yoga mat for all fitness levels",
    specs: {
      length: "183 cm",
      width: "61 cm",
      thickness: "6 mm",
      material: "NBR Foam",
      weight: "680g",
      nonSlip: "Yes"
    },
    variants: {
      color: ["Purple", "Blue", "Green", "Black", "Pink"]
    },
    reviews_list: []
  },
  {
    id: 16,
    title: "Dumbbells Set 20kg",
    price: 79,
    originalPrice: 109,
    category: "Sports",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=400&fit=crop"
    ],
    rating: 4.7,
    reviews: 654,
    inStock: true,
    deliveryDays: 3,
    description: "Adjustable dumbbell set for home workouts",
    specs: {
      totalWeight: "20 kg",
      adjustable: "Yes",
      material: "Steel & Rubber",
      pieces: "2 dumbbells",
      warranty: "5 Years"
    },
    variants: {
      weight: ["5kg", "10kg", "15kg", "20kg", "25kg"]
    },
    reviews_list: []
  },
  {
    id: 17,
    title: "Treadmill Electric",
    price: 399,
    originalPrice: 599,
    category: "Sports",
    image: "https://images.unsplash.com/photo-1534796636912-3be954aac24d?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1534796636912-3be954aac24d?w=400&h=400&fit=crop"
    ],
    rating: 4.5,
    reviews: 432,
    inStock: true,
    deliveryDays: 4,
    description: "Motorized treadmill for home fitness",
    specs: {
      speed: "0.5 - 16 km/h",
      incline: "0 - 15%",
      width: "68 cm",
      length: "170 cm",
      maxWeight: "120 kg",
      display: "LCD Digital"
    },
    variants: {
      color: ["Black"]
    },
    reviews_list: []
  },
  {
    id: 18,
    title: "Bicycle Mountain Bike",
    price: 299,
    originalPrice: 399,
    category: "Sports",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop"
    ],
    rating: 4.6,
    reviews: 876,
    inStock: true,
    deliveryDays: 3,
    description: "Durable mountain bike for trails and paths",
    specs: {
      frameSize: "18 inches",
      material: "Steel",
      wheels: "26 inch",
      brakes: "Disc brakes",
      gears: "21 speed",
      weight: "15 kg"
    },
    variants: {
      color: ["Black", "Red", "Blue", "Green"],
      size: ["18 inch", "20 inch", "22 inch"]
    },
    reviews_list: []
  },
  {
    id: 19,
    title: "Badminton Racket Set",
    price: 49,
    originalPrice: 69,
    category: "Sports",
    image: "https://images.unsplash.com/photo-1627003892826-039523244ee6?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1627003892826-039523244ee6?w=400&h=400&fit=crop"
    ],
    rating: 4.4,
    reviews: 543,
    inStock: true,
    deliveryDays: 2,
    description: "Set of 2 badminton rackets with shuttlecocks",
    specs: {
      pieces: "2 rackets + 10 shuttles",
      material: "Aluminum",
      stringType: "Synthetic",
      weightPerRacket: "85g"
    },
    variants: {
      color: ["Red/Blue", "Black/Yellow", "Green/Orange"]
    },
    reviews_list: []
  },
  {
    id: 20,
    title: "Swimming Goggles Pro",
    price: 29,
    originalPrice: 49,
    category: "Sports",
    image: "https://images.unsplash.com/photo-1576610616656-570d07d02e47?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1576610616656-570d07d02e47?w=400&h=400&fit=crop"
    ],
    rating: 4.5,
    reviews: 734,
    inStock: true,
    deliveryDays: 1,
    description: "Comfortable swimming goggles with UV protection",
    specs: {
      lensType: "Polycarbonate",
      uvProtection: "Yes",
      antiMist: "Yes",
      adjustable: "Yes",
      material: "Silicone seal"
    },
    variants: {
      color: ["Black", "Blue", "Clear", "Smoke"]
    },
    reviews_list: []
  },

  // ============ HOME & GARDEN ============
  {
    id: 21,
    title: "Coffee Maker Automatic",
    price: 79,
    originalPrice: 119,
    category: "Home & Garden",
    image: "https://images.unsplash.com/photo-1517668808822-9ebb02ae2a0e?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1517668808822-9ebb02ae2a0e?w=400&h=400&fit=crop"
    ],
    rating: 4.6,
    reviews: 987,
    inStock: true,
    deliveryDays: 2,
    description: "Programmable coffee maker with timer",
    specs: {
      capacity: "1.5 liters",
      power: "900W",
      features: ["Timer", "Keep warm function", "Auto shutdown"],
      material: "Stainless Steel",
      warranty: "2 Years"
    },
    variants: {
      color: ["Stainless Steel", "Black", "White"]
    },
    reviews_list: []
  },
  {
    id: 22,
    title: "Plant Pot Set 5 pieces",
    price: 34,
    originalPrice: 54,
    category: "Home & Garden",
    image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=400&fit=crop"
    ],
    rating: 4.3,
    reviews: 456,
    inStock: true,
    deliveryDays: 2,
    description: "Ceramic plant pots with drainage holes",
    specs: {
      pieces: "5",
      material: "Ceramic",
      sizes: ["Small", "Medium", "Large"],
      drainage: "Yes",
      colors: "Assorted"
    },
    variants: {
      color: ["Mixed", "Monochrome"]
    },
    reviews_list: []
  },
  {
    id: 23,
    title: "Bed Sheet Set Cotton",
    price: 49,
    originalPrice: 79,
    category: "Home & Garden",
    image: "https://images.unsplash.com/photo-1540932626986-b8627db8af67?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1540932626986-b8627db8af67?w=400&h=400&fit=crop"
    ],
    rating: 4.7,
    reviews: 1234,
    inStock: true,
    deliveryDays: 2,
    description: "100% cotton bed sheet set - Queen size",
    specs: {
      material: "100% Cotton",
      threadCount: "400 TC",
      size: "Queen",
      pieces: "4 (2 bed sheets, 2 pillowcases)",
      warranty: "1 Year"
    },
    variants: {
      color: ["White", "Blue", "Green", "Gray", "Beige", "Pink"],
      size: ["Single", "Double", "Queen", "King"]
    },
    reviews_list: []
  },
  {
    id: 24,
    title: "Wall Shelf Floating",
    price: 44,
    originalPrice: 64,
    category: "Home & Garden",
    image: "https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=400&h=400&fit=crop"
    ],
    rating: 4.5,
    reviews: 654,
    inStock: true,
    deliveryDays: 3,
    description: "Modern floating wall shelf with brackets",
    specs: {
      length: "60 cm",
      depth: "20 cm",
      material: "Wood",
      capacity: "10 kg",
      installation: "Wall-mounted"
    },
    variants: {
      color: ["Walnut", "White", "Black", "Natural"],
      size: ["40cm", "60cm", "80cm"]
    },
    reviews_list: []
  },
  {
    id: 25,
    title: "Vacuum Cleaner Cordless",
    price: 199,
    originalPrice: 299,
    category: "Home & Garden",
    image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&h=400&fit=crop"
    ],
    rating: 4.6,
    reviews: 823,
    inStock: true,
    deliveryDays: 3,
    description: "Lightweight cordless vacuum cleaner",
    specs: {
      power: "120W",
      runtimeMax: "40 minutes",
      suction: "12000 PA",
      dustCapacity: "0.5L",
      warranty: "2 Years",
      weight: "2.2 kg"
    },
    variants: {
      color: ["White", "Gray", "Silver"]
    },
    reviews_list: []
  },

  // ============ BOOKS ============
  {
    id: 26,
    title: "Atomic Habits",
    price: 18,
    originalPrice: 25,
    category: "Books",
    image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=400&h=400&fit=crop"
    ],
    rating: 4.9,
    reviews: 5432,
    inStock: true,
    deliveryDays: 2,
    description: "By James Clear - Build Better Habits in 254 Pages",
    specs: {
      author: "James Clear",
      pages: "254",
      language: "English",
      format: "Paperback",
      publisher: "Avery",
      isbn: "0735211299"
    },
    variants: {
      format: ["Paperback", "Hardcover", "eBook"]
    },
    reviews_list: [
      { user: "Priya Sharma", rating: 5, date: "Mar 20", text: "Life-changing book! Highly recommended." }
    ]
  },
  {
    id: 27,
    title: "The Silent Patient",
    price: 16,
    originalPrice: 22,
    category: "Books",
    image: "https://images.unsplash.com/photo-1507842217343-583f20270319?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1507842217343-583f20270319?w=400&h=400&fit=crop"
    ],
    rating: 4.7,
    reviews: 2145,
    inStock: true,
    deliveryDays: 2,
    description: "By Alex Michaelides - Psychological Thriller",
    specs: {
      author: "Alex Michaelides",
      pages: "336",
      language: "English",
      format: "Paperback"
    },
    variants: {
      format: ["Paperback", "Hardcover", "eBook"]
    },
    reviews_list: []
  },
  {
    id: 28,
    title: "Python Programming",
    price: 39,
    originalPrice: 59,
    category: "Books",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=400&fit=crop"
    ],
    rating: 4.8,
    reviews: 1876,
    inStock: true,
    deliveryDays: 2,
    description: "Complete Guide to Python Programming",
    specs: {
      author: "Mark Lutz",
      pages: "400",
      language: "English",
      format: "Paperback"
    },
    variants: {
      format: ["Paperback", "eBook"]
    },
    reviews_list: []
  },
  {
    id: 29,
    title: "Becoming",
    price: 20,
    originalPrice: 28,
    category: "Books",
    image: "https://images.unsplash.com/photo-1495446815901-a7297e627c47?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1495446815901-a7297e627c47?w=400&h=400&fit=crop"
    ],
    rating: 4.6,
    reviews: 3456,
    inStock: true,
    deliveryDays: 2,
    description: "By Michelle Obama - Memoir",
    specs: {
      author: "Michelle Obama",
      pages: "426",
      language: "English",
      format: "Hardcover"
    },
    variants: {
      format: ["Hardcover", "Paperback", "eBook"]
    },
    reviews_list: []
  },
  {
    id: 30,
    title: "The Lean Startup",
    price: 19,
    originalPrice: 26,
    category: "Books",
    image: "https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?w=400&h=400&fit=crop"
    ],
    rating: 4.5,
    reviews: 2234,
    inStock: true,
    deliveryDays: 2,
    description: "By Eric Ries - Business Strategy",
    specs: {
      author: "Eric Ries",
      pages: "320",
      language: "English",
      format: "Paperback"
    },
    variants: {
      format: ["Paperback", "eBook"]
    },
    reviews_list: []
  }
];

// Function to get product by ID (handles both string and number IDs)
export const getProductById = (id) => {
  const numId = parseInt(id);
  return enhancedProducts.find(product => product.id === numId);
};

// Function to get all products
export const getAllProducts = () => {
  return enhancedProducts;
};

// Function to get related products (same category, different id)
export const getRelatedProducts = (productId, limit = 4) => {
  const product = getProductById(productId);
  if (!product) return [];
  
  return enhancedProducts
    .filter(p => p.category === product.category && p.id !== productId)
    .slice(0, limit);
};
