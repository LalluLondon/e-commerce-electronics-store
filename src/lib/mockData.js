// Comprehensive mock data for the admin panel
// This will be replaced with Prisma DB queries once connected

export const mockCategories = [
  { id: "cat-1", name: "Mobile Phones", slug: "mobile-phones", description: "Latest smartphones", image: null, _count: { products: 24 } },
  { id: "cat-2", name: "Laptops", slug: "laptops", description: "Powerful laptops", image: null, _count: { products: 18 } },
  { id: "cat-3", name: "Air Conditioners", slug: "air-conditioners", description: "Stay cool", image: null, _count: { products: 12 } },
  { id: "cat-4", name: "Air Coolers", slug: "air-coolers", description: "Affordable cooling", image: null, _count: { products: 8 } },
  { id: "cat-5", name: "Smart TVs", slug: "smart-tvs", description: "Entertainment redefined", image: null, _count: { products: 15 } },
  { id: "cat-6", name: "Accessories", slug: "accessories", description: "Must-have accessories", image: null, _count: { products: 32 } },
];

export const mockBrands = [
  { id: "br-1", name: "Apple", slug: "apple", logo: null, _count: { products: 18 } },
  { id: "br-2", name: "Samsung", slug: "samsung", logo: null, _count: { products: 22 } },
  { id: "br-3", name: "Sony", slug: "sony", logo: null, _count: { products: 8 } },
  { id: "br-4", name: "LG", slug: "lg", logo: null, _count: { products: 10 } },
  { id: "br-5", name: "Dell", slug: "dell", logo: null, _count: { products: 7 } },
  { id: "br-6", name: "HP", slug: "hp", logo: null, _count: { products: 6 } },
  { id: "br-7", name: "Lenovo", slug: "lenovo", logo: null, _count: { products: 5 } },
  { id: "br-8", name: "Daikin", slug: "daikin", logo: null, _count: { products: 4 } },
  { id: "br-9", name: "OnePlus", slug: "oneplus", logo: null, _count: { products: 6 } },
  { id: "br-10", name: "Dyson", slug: "dyson", logo: null, _count: { products: 3 } },
];

export const mockProducts = [
  { id: "p-1", title: "iPhone 15 Pro Max - 256GB Natural Titanium", slug: "iphone-15-pro-max", description: "The most advanced iPhone ever with A17 Pro chip.", price: 1199, salePrice: null, saleStart: null, saleEnd: null, images: [], gallery: [], isFeatured: true, isNewArrival: false, isBestSeller: true, isPublished: true, warranty: "1 Year Apple Warranty", deliveryInfo: "Free delivery in 2-3 days", categoryId: "cat-1", brandId: "br-1", category: { name: "Mobile Phones" }, brand: { name: "Apple" }, inventory: { quantity: 45, sku: "APL-IP15PM-256", lowStockAlert: 10 }, _count: { reviews: 1245, orderItems: 312 }, createdAt: "2024-09-22T00:00:00Z" },
  { id: "p-2", title: "Samsung Galaxy S24 Ultra", slug: "galaxy-s24-ultra", description: "Galaxy AI is here. Search like never before.", price: 1299.99, salePrice: 1199.99, saleStart: "2024-06-01T00:00:00Z", saleEnd: "2024-06-30T00:00:00Z", images: [], gallery: [], isFeatured: true, isNewArrival: true, isBestSeller: false, isPublished: true, warranty: "1 Year Samsung Warranty", deliveryInfo: "Free delivery", categoryId: "cat-1", brandId: "br-2", category: { name: "Mobile Phones" }, brand: { name: "Samsung" }, inventory: { quantity: 32, sku: "SAM-GS24U-256", lowStockAlert: 10 }, _count: { reviews: 856, orderItems: 198 }, createdAt: "2024-01-17T00:00:00Z" },
  { id: "p-3", title: "MacBook Air M3 15-inch 512GB", slug: "macbook-air-m3", description: "Impressively thin. Strikingly powerful.", price: 1299, salePrice: null, saleStart: null, saleEnd: null, images: [], gallery: [], isFeatured: true, isNewArrival: false, isBestSeller: true, isPublished: true, warranty: "1 Year Apple Warranty", deliveryInfo: "Free delivery in 3-5 days", categoryId: "cat-2", brandId: "br-1", category: { name: "Laptops" }, brand: { name: "Apple" }, inventory: { quantity: 28, sku: "APL-MBA-M3-15", lowStockAlert: 10 }, _count: { reviews: 432, orderItems: 156 }, createdAt: "2024-03-08T00:00:00Z" },
  { id: "p-4", title: "Sony WH-1000XM5 Wireless NC Headphones", slug: "sony-wh-1000xm5", description: "Industry-leading noise cancellation.", price: 399.99, salePrice: 348, saleStart: "2024-06-01T00:00:00Z", saleEnd: "2024-07-15T00:00:00Z", images: [], gallery: [], isFeatured: false, isNewArrival: false, isBestSeller: true, isPublished: true, warranty: "1 Year Sony Warranty", deliveryInfo: "Free delivery", categoryId: "cat-6", brandId: "br-3", category: { name: "Accessories" }, brand: { name: "Sony" }, inventory: { quantity: 67, sku: "SNY-WH1000XM5", lowStockAlert: 15 }, _count: { reviews: 2154, orderItems: 543 }, createdAt: "2023-05-18T00:00:00Z" },
  { id: "p-5", title: "LG OLED evo C3 65\" 4K Smart TV", slug: "lg-oled-c3-65", description: "Self-lit OLED pixels for perfect blacks.", price: 1999.99, salePrice: 1596.99, saleStart: "2024-06-10T00:00:00Z", saleEnd: "2024-06-30T00:00:00Z", images: [], gallery: [], isFeatured: false, isNewArrival: false, isBestSeller: false, isPublished: true, warranty: "2 Year LG Warranty", deliveryInfo: "Free installation", categoryId: "cat-5", brandId: "br-4", category: { name: "Smart TVs" }, brand: { name: "LG" }, inventory: { quantity: 8, sku: "LG-OLED-C3-65", lowStockAlert: 5 }, _count: { reviews: 312, orderItems: 45 }, createdAt: "2023-06-20T00:00:00Z" },
  { id: "p-6", title: "Daikin 1.5 Ton 5 Star Inverter Split AC", slug: "daikin-1.5-ton-5star", description: "Energy efficient cooling for large rooms.", price: 750, salePrice: 650, saleStart: "2024-04-01T00:00:00Z", saleEnd: "2024-08-31T00:00:00Z", images: [], gallery: [], isFeatured: false, isNewArrival: false, isBestSeller: false, isPublished: true, warranty: "5 Year Compressor Warranty", deliveryInfo: "Free installation", categoryId: "cat-3", brandId: "br-8", category: { name: "Air Conditioners" }, brand: { name: "Daikin" }, inventory: { quantity: 3, sku: "DAI-15T-5S-INV", lowStockAlert: 5 }, _count: { reviews: 128, orderItems: 67 }, createdAt: "2024-02-14T00:00:00Z" },
  { id: "p-7", title: "Dell XPS 15 9530", slug: "dell-xps-15-9530", description: "Stunning InfinityEdge display.", price: 1899, salePrice: 1699, saleStart: null, saleEnd: null, images: [], gallery: [], isFeatured: false, isNewArrival: false, isBestSeller: false, isPublished: true, warranty: "1 Year Dell Warranty", deliveryInfo: "Free delivery in 5-7 days", categoryId: "cat-2", brandId: "br-5", category: { name: "Laptops" }, brand: { name: "Dell" }, inventory: { quantity: 15, sku: "DEL-XPS15-9530", lowStockAlert: 5 }, _count: { reviews: 342, orderItems: 89 }, createdAt: "2023-09-01T00:00:00Z" },
  { id: "p-8", title: "OnePlus 12 5G", slug: "oneplus-12-5g", description: "Never Settle. Powered by Snapdragon 8 Gen 3.", price: 899.99, salePrice: 799.99, saleStart: null, saleEnd: null, images: [], gallery: [], isFeatured: false, isNewArrival: true, isBestSeller: false, isPublished: true, warranty: "1 Year OnePlus Warranty", deliveryInfo: "Free delivery", categoryId: "cat-1", brandId: "br-9", category: { name: "Mobile Phones" }, brand: { name: "OnePlus" }, inventory: { quantity: 0, sku: "OP-12-5G-256", lowStockAlert: 10 }, _count: { reviews: 321, orderItems: 234 }, createdAt: "2024-01-23T00:00:00Z" },
  { id: "p-9", title: "iPad Pro 13-inch M4", slug: "ipad-pro-m4-13", description: "The ultimate iPad experience.", price: 1299, salePrice: null, saleStart: null, saleEnd: null, images: [], gallery: [], isFeatured: false, isNewArrival: true, isBestSeller: false, isPublished: true, warranty: "1 Year Apple Warranty", deliveryInfo: "Free delivery", categoryId: "cat-1", brandId: "br-1", category: { name: "Mobile Phones" }, brand: { name: "Apple" }, inventory: { quantity: 21, sku: "APL-IPADP-M4-13", lowStockAlert: 10 }, _count: { reviews: 198, orderItems: 87 }, createdAt: "2024-05-07T00:00:00Z" },
  { id: "p-10", title: "Samsung 55\" QLED 4K Smart TV", slug: "samsung-55-qled", description: "Quantum HDR for brilliant colors.", price: 799.99, salePrice: 599.99, saleStart: "2024-06-01T00:00:00Z", saleEnd: "2024-06-15T00:00:00Z", images: [], gallery: [], isFeatured: false, isNewArrival: false, isBestSeller: false, isPublished: true, warranty: "2 Year Samsung Warranty", deliveryInfo: "Free installation", categoryId: "cat-5", brandId: "br-2", category: { name: "Smart TVs" }, brand: { name: "Samsung" }, inventory: { quantity: 19, sku: "SAM-55-QLED-4K", lowStockAlert: 5 }, _count: { reviews: 432, orderItems: 156 }, createdAt: "2023-11-20T00:00:00Z" },
  { id: "p-11", title: "HP Spectre x360 14", slug: "hp-spectre-x360-14", description: "Premium 2-in-1 convertible laptop.", price: 1399, salePrice: 1249, saleStart: null, saleEnd: null, images: [], gallery: [], isFeatured: false, isNewArrival: false, isBestSeller: false, isPublished: false, warranty: "1 Year HP Warranty", deliveryInfo: "Free delivery", categoryId: "cat-2", brandId: "br-6", category: { name: "Laptops" }, brand: { name: "HP" }, inventory: { quantity: 11, sku: "HP-SPEC-X360-14", lowStockAlert: 5 }, _count: { reviews: 211, orderItems: 78 }, createdAt: "2024-04-15T00:00:00Z" },
  { id: "p-12", title: "Symphony Diet 12T Personal Tower Cooler", slug: "symphony-diet-12t", description: "Personal cooling in compact size.", price: 110, salePrice: 85, saleStart: null, saleEnd: null, images: [], gallery: [], isFeatured: false, isNewArrival: false, isBestSeller: false, isPublished: true, warranty: "1 Year Warranty", deliveryInfo: "Delivery in 3-5 days", categoryId: "cat-4", brandId: "br-10", category: { name: "Air Coolers" }, brand: { name: "Dyson" }, inventory: { quantity: 52, sku: "SYM-DIET-12T", lowStockAlert: 20 }, _count: { reviews: 546, orderItems: 321 }, createdAt: "2024-03-01T00:00:00Z" },
];

export const mockOrders = [
  { id: "ord-1", orderNumber: "TB-2024-001", userId: "usr-1", user: { name: "Rahul Sharma", email: "rahul@example.com" }, status: "DELIVERED", totalAmount: 1199, shippingAddress: { street: "123 MG Road", city: "Mumbai", state: "Maharashtra", zipCode: "400001" }, orderItems: [{ product: { title: "iPhone 15 Pro Max" }, quantity: 1, price: 1199 }], deliveryTracking: { courier: "Delhivery", trackingNumber: "DL123456789", status: "Delivered" }, coupon: null, createdAt: "2024-06-01T10:30:00Z" },
  { id: "ord-2", orderNumber: "TB-2024-002", userId: "usr-2", user: { name: "Priya Patel", email: "priya@example.com" }, status: "SHIPPED", totalAmount: 1648, shippingAddress: { street: "45 Park Street", city: "Kolkata", state: "West Bengal", zipCode: "700016" }, orderItems: [{ product: { title: "MacBook Air M3" }, quantity: 1, price: 1299 }, { product: { title: "Sony WH-1000XM5" }, quantity: 1, price: 349 }], deliveryTracking: { courier: "BlueDart", trackingNumber: "BD987654321", status: "In Transit" }, coupon: null, createdAt: "2024-06-05T14:20:00Z" },
  { id: "ord-3", orderNumber: "TB-2024-003", userId: "usr-3", user: { name: "Amit Kumar", email: "amit@example.com" }, status: "PROCESSING", totalAmount: 1299.99, shippingAddress: { street: "78 Nehru Place", city: "Delhi", state: "Delhi", zipCode: "110019" }, orderItems: [{ product: { title: "Samsung Galaxy S24 Ultra" }, quantity: 1, price: 1299.99 }], deliveryTracking: null, coupon: { code: "SUMMER20" }, createdAt: "2024-06-08T09:15:00Z" },
  { id: "ord-4", orderNumber: "TB-2024-004", userId: "usr-4", user: { name: "Sneha Reddy", email: "sneha@example.com" }, status: "PENDING", totalAmount: 2549, shippingAddress: { street: "12 Jubilee Hills", city: "Hyderabad", state: "Telangana", zipCode: "500033" }, orderItems: [{ product: { title: "iPad Pro 13-inch M4" }, quantity: 1, price: 1299 }, { product: { title: "Dell XPS 15 9530" }, quantity: 1, price: 1250 }], deliveryTracking: null, coupon: null, createdAt: "2024-06-10T16:45:00Z" },
  { id: "ord-5", orderNumber: "TB-2024-005", userId: "usr-5", user: { name: "Vikram Singh", email: "vikram@example.com" }, status: "CANCELLED", totalAmount: 799.99, shippingAddress: { street: "34 Banjara Hills", city: "Hyderabad", state: "Telangana", zipCode: "500034" }, orderItems: [{ product: { title: "OnePlus 12 5G" }, quantity: 1, price: 799.99 }], deliveryTracking: null, coupon: null, createdAt: "2024-06-02T11:00:00Z" },
  { id: "ord-6", orderNumber: "TB-2024-006", userId: "usr-1", user: { name: "Rahul Sharma", email: "rahul@example.com" }, status: "CONFIRMED", totalAmount: 650, shippingAddress: { street: "123 MG Road", city: "Mumbai", state: "Maharashtra", zipCode: "400001" }, orderItems: [{ product: { title: "Daikin 1.5T AC" }, quantity: 1, price: 650 }], deliveryTracking: null, coupon: { code: "COOL10" }, createdAt: "2024-06-09T08:30:00Z" },
  { id: "ord-7", orderNumber: "TB-2024-007", userId: "usr-6", user: { name: "Meera Joshi", email: "meera@example.com" }, status: "REFUNDED", totalAmount: 1596.99, shippingAddress: { street: "56 FC Road", city: "Pune", state: "Maharashtra", zipCode: "411004" }, orderItems: [{ product: { title: "LG OLED C3 65\"" }, quantity: 1, price: 1596.99 }], deliveryTracking: null, coupon: null, createdAt: "2024-05-28T13:00:00Z" },
];

export const mockCustomers = [
  { id: "usr-1", name: "Rahul Sharma", email: "rahul@example.com", phone: "+91 98765 43210", role: "USER", isActive: true, createdAt: "2024-01-15T00:00:00Z", _count: { orders: 2, reviews: 3 }, totalSpent: 1849 },
  { id: "usr-2", name: "Priya Patel", email: "priya@example.com", phone: "+91 87654 32109", role: "USER", isActive: true, createdAt: "2024-02-20T00:00:00Z", _count: { orders: 1, reviews: 1 }, totalSpent: 1648 },
  { id: "usr-3", name: "Amit Kumar", email: "amit@example.com", phone: "+91 76543 21098", role: "USER", isActive: true, createdAt: "2024-03-10T00:00:00Z", _count: { orders: 1, reviews: 2 }, totalSpent: 1299.99 },
  { id: "usr-4", name: "Sneha Reddy", email: "sneha@example.com", phone: "+91 65432 10987", role: "USER", isActive: true, createdAt: "2024-04-05T00:00:00Z", _count: { orders: 1, reviews: 0 }, totalSpent: 2549 },
  { id: "usr-5", name: "Vikram Singh", email: "vikram@example.com", phone: "+91 54321 09876", role: "USER", isActive: false, createdAt: "2024-05-18T00:00:00Z", _count: { orders: 1, reviews: 1 }, totalSpent: 0 },
  { id: "usr-6", name: "Meera Joshi", email: "meera@example.com", phone: "+91 43210 98765", role: "USER", isActive: true, createdAt: "2024-03-25T00:00:00Z", _count: { orders: 1, reviews: 2 }, totalSpent: 1596.99 },
];

export const mockReviews = [
  { id: "rev-1", rating: 5, comment: "Absolutely incredible machine. Best phone I've ever owned.", isApproved: true, userId: "usr-1", user: { name: "Rahul Sharma" }, productId: "p-1", product: { title: "iPhone 15 Pro Max" }, createdAt: "2024-06-05T00:00:00Z" },
  { id: "rev-2", rating: 5, comment: "The camera system is top tier. Galaxy AI is game changing.", isApproved: true, userId: "usr-2", user: { name: "Priya Patel" }, productId: "p-2", product: { title: "Samsung Galaxy S24 Ultra" }, createdAt: "2024-06-06T00:00:00Z" },
  { id: "rev-3", rating: 4, comment: "Best noise cancellation on the market. Very comfortable.", isApproved: true, userId: "usr-3", user: { name: "Amit Kumar" }, productId: "p-4", product: { title: "Sony WH-1000XM5" }, createdAt: "2024-06-07T00:00:00Z" },
  { id: "rev-4", rating: 2, comment: "Product arrived damaged. Returning it.", isApproved: false, userId: "usr-5", user: { name: "Vikram Singh" }, productId: "p-8", product: { title: "OnePlus 12 5G" }, createdAt: "2024-06-08T00:00:00Z" },
  { id: "rev-5", rating: 5, comment: "Picture quality is stunning. The blacks are truly black.", isApproved: true, userId: "usr-6", user: { name: "Meera Joshi" }, productId: "p-5", product: { title: "LG OLED C3 65\"" }, createdAt: "2024-06-04T00:00:00Z" },
  { id: "rev-6", rating: 3, comment: "Good laptop but runs hot under heavy load.", isApproved: false, userId: "usr-1", user: { name: "Rahul Sharma" }, productId: "p-7", product: { title: "Dell XPS 15 9530" }, createdAt: "2024-06-09T00:00:00Z" },
];

export const mockCoupons = [
  { id: "coup-1", code: "SUMMER20", discountType: "percentage", discountValue: 20, expiryDate: "2024-08-31T00:00:00Z", isActive: true, usageLimit: 100, usedCount: 34, minOrderAmount: 500, createdAt: "2024-06-01T00:00:00Z" },
  { id: "coup-2", code: "COOL10", discountType: "percentage", discountValue: 10, expiryDate: "2024-07-31T00:00:00Z", isActive: true, usageLimit: 50, usedCount: 12, minOrderAmount: 300, createdAt: "2024-06-05T00:00:00Z" },
  { id: "coup-3", code: "FLAT500", discountType: "fixed", discountValue: 500, expiryDate: "2024-06-30T00:00:00Z", isActive: false, usageLimit: 200, usedCount: 200, minOrderAmount: 2000, createdAt: "2024-05-15T00:00:00Z" },
  { id: "coup-4", code: "NEWUSER", discountType: "percentage", discountValue: 15, expiryDate: "2024-12-31T00:00:00Z", isActive: true, usageLimit: null, usedCount: 89, minOrderAmount: 100, createdAt: "2024-01-01T00:00:00Z" },
];

export const mockComparisons = [
  { id: "comp-1", title: "iPhone 15 Pro Max vs Samsung Galaxy S24 Ultra", slug: "iphone-15-pro-vs-s24-ultra", productA: { id: "p-1", title: "iPhone 15 Pro Max" }, productB: { id: "p-2", title: "Samsung Galaxy S24 Ultra" }, content: "A detailed comparison of the two flagship smartphones.", isPublished: true, createdAt: "2024-06-01T00:00:00Z" },
  { id: "comp-2", title: "MacBook Air M3 vs Dell XPS 15", slug: "macbook-air-vs-dell-xps", productA: { id: "p-3", title: "MacBook Air M3" }, productB: { id: "p-7", title: "Dell XPS 15 9530" }, content: "Which premium laptop is right for you?", isPublished: true, createdAt: "2024-06-05T00:00:00Z" },
];

export const mockBanners = [
  { id: "ban-1", title: "MacBook Pro M3 Max", subtitle: "Mind-blowing.", description: "The most advanced Mac ever built.", buttonText: "Shop Now", buttonLink: "/product/macbook-pro-m3", image: null, bgColor: "#f5f5f7", isActive: true, sortOrder: 1, createdAt: "2024-06-01T00:00:00Z" },
  { id: "ban-2", title: "Summer AC Sale", subtitle: "Stay Cool", description: "Up to 40% off on premium air conditioners.", buttonText: "Shop ACs", buttonLink: "/category/air-conditioners", image: null, bgColor: "#e0f2fe", isActive: true, sortOrder: 2, createdAt: "2024-06-05T00:00:00Z" },
  { id: "ban-3", title: "iPhone 15 Pro. Titanium.", subtitle: "Limited Offer", description: "Aerospace-grade titanium design.", buttonText: "Buy Now", buttonLink: "/product/iphone-15-pro", image: null, bgColor: "#fafafa", isActive: true, sortOrder: 3, createdAt: "2024-06-03T00:00:00Z" },
];

export const dashboardStats = {
  totalRevenue: 128459.97,
  totalOrders: 156,
  totalProducts: 109,
  totalCustomers: 89,
  dailySales: [
    { day: "Mon", amount: 3200 }, { day: "Tue", amount: 4500 }, { day: "Wed", amount: 2800 },
    { day: "Thu", amount: 5100 }, { day: "Fri", amount: 6300 }, { day: "Sat", amount: 8900 }, { day: "Sun", amount: 7200 },
  ],
  monthlySales: [
    { month: "Jan", amount: 12400 }, { month: "Feb", amount: 15600 }, { month: "Mar", amount: 18200 },
    { month: "Apr", amount: 14900 }, { month: "May", amount: 21300 }, { month: "Jun", amount: 28400 },
  ],
  topProducts: [
    { title: "iPhone 15 Pro Max", sold: 312, revenue: 374088 },
    { title: "Sony WH-1000XM5", sold: 543, revenue: 188964 },
    { title: "MacBook Air M3", sold: 156, revenue: 202644 },
    { title: "Samsung Galaxy S24 Ultra", sold: 198, revenue: 237599 },
    { title: "Symphony Diet 12T", sold: 321, revenue: 27285 },
  ],
  inventoryAlerts: {
    outOfStock: 1,
    lowStock: 3,
  },
};
