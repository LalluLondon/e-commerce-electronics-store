require('dotenv').config();
const { Pool } = require('pg');
const { PrismaPg } = require('@prisma/adapter-pg');
const { PrismaClient } = require('@prisma/client');

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

const catalog = {
  categories: [
    { name: 'Mobile Phones', slug: 'mobile-phones', description: 'Latest smartphones' },
    { name: 'Laptops', slug: 'laptops', description: 'Powerful laptops' },
    { name: 'Air Conditioners', slug: 'air-conditioners', description: 'Stay cool' },
    { name: 'Air Coolers', slug: 'air-coolers', description: 'Affordable cooling' },
    { name: 'Smart TVs', slug: 'smart-tvs', description: 'Entertainment redefined' },
    { name: 'Accessories', slug: 'accessories', description: 'Must-have accessories' },
  ],
  brands: [
    'Apple', 'Samsung', 'OnePlus', 'iQOO', 'Google',
    'Dell', 'ASUS', 'Acer', 'Lenovo',
    'LG', 'Voltas', 'Daikin', 'Blue Star',
    'Symphony', 'Bajaj', 'Crompton', 'Havells', 'Orient',
    'Sony', 'Xiaomi', 'TCL',
    'Logitech', 'JBL', 'Anker'
  ],
  products: [
    // Mobile Phones
    { title: "Apple iPhone 16 Pro Max", brand: "Apple", cat: "mobile-phones", price: 149900, stock: 15 },
    { title: "Samsung Galaxy S25 Ultra", brand: "Samsung", cat: "mobile-phones", price: 129999, stock: 20 },
    { title: "OnePlus 13", brand: "OnePlus", cat: "mobile-phones", price: 69999, stock: 30 },
    { title: "iQOO 13", brand: "iQOO", cat: "mobile-phones", price: 54999, stock: 25 },
    { title: "Google Pixel 9 Pro", brand: "Google", cat: "mobile-phones", price: 109999, stock: 10 },
    // Laptops
    { title: "Apple MacBook Air M4", brand: "Apple", cat: "laptops", price: 114900, stock: 12 },
    { title: "Dell XPS 13", brand: "Dell", cat: "laptops", price: 129999, stock: 8 },
    { title: "ASUS TUF Gaming A15", brand: "ASUS", cat: "laptops", price: 84999, stock: 15 },
    { title: "Acer Nitro V", brand: "Acer", cat: "laptops", price: 74999, stock: 18 },
    { title: "Lenovo Legion 5", brand: "Lenovo", cat: "laptops", price: 109999, stock: 10 },
    // Air Conditioners
    { title: "LG Dual Inverter 1.5 Ton AC", brand: "LG", cat: "air-conditioners", price: 44999, stock: 20 },
    { title: "Voltas 1.5 Ton Inverter AC", brand: "Voltas", cat: "air-conditioners", price: 39999, stock: 25 },
    { title: "Daikin 1.5 Ton Split AC", brand: "Daikin", cat: "air-conditioners", price: 47999, stock: 15 },
    { title: "Samsung WindFree AC", brand: "Samsung", cat: "air-conditioners", price: 52999, stock: 10 },
    { title: "Blue Star Inverter AC", brand: "Blue Star", cat: "air-conditioners", price: 41999, stock: 18 },
    // Air Coolers
    { title: "Symphony Diet 3D", brand: "Symphony", cat: "air-coolers", price: 8999, stock: 30 },
    { title: "Bajaj PX97 Torque", brand: "Bajaj", cat: "air-coolers", price: 7499, stock: 25 },
    { title: "Crompton Ozone Desert Cooler", brand: "Crompton", cat: "air-coolers", price: 10999, stock: 20 },
    { title: "Havells Celia Cooler", brand: "Havells", cat: "air-coolers", price: 9999, stock: 15 },
    { title: "Orient Electric AeroCool", brand: "Orient", cat: "air-coolers", price: 8499, stock: 20 },
    // Smart TVs
    { title: "Samsung Crystal 4K UHD TV", brand: "Samsung", cat: "smart-tvs", price: 49999, stock: 12 },
    { title: "LG UHD AI ThinQ TV", brand: "LG", cat: "smart-tvs", price: 54999, stock: 10 },
    { title: "Sony Bravia 4K TV", brand: "Sony", cat: "smart-tvs", price: 79999, stock: 8 },
    { title: "Xiaomi X Series 4K TV", brand: "Xiaomi", cat: "smart-tvs", price: 39999, stock: 20 },
    { title: "TCL QLED 4K TV", brand: "TCL", cat: "smart-tvs", price: 44999, stock: 15 },
    // Accessories
    { title: "Apple AirPods Pro 2", brand: "Apple", cat: "accessories", price: 24999, stock: 50 },
    { title: "Samsung Galaxy Buds 3 Pro", brand: "Samsung", cat: "accessories", price: 14999, stock: 45 },
    { title: "Logitech MX Master 3S", brand: "Logitech", cat: "accessories", price: 9999, stock: 30 },
    { title: "JBL Flip 6 Speaker", brand: "JBL", cat: "accessories", price: 11999, stock: 40 },
    { title: "Anker 20000mAh Power Bank", brand: "Anker", cat: "accessories", price: 3999, stock: 60 },
  ]
};

const toSlug = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

async function main() {
  console.log('Seeding catalog...');

  const categoryMap = {};
  for (const c of catalog.categories) {
    categoryMap[c.slug] = await prisma.category.upsert({
      where: { slug: c.slug },
      update: {},
      create: c,
    });
  }
  console.log('Categories synced.');

  const brandMap = {};
  for (const b of catalog.brands) {
    const slug = toSlug(b);
    brandMap[slug] = await prisma.brand.upsert({
      where: { slug },
      update: {},
      create: { name: b, slug },
    });
  }
  console.log('Brands synced.');

  for (const p of catalog.products) {
    const slug = toSlug(p.title);
    const brandId = brandMap[toSlug(p.brand)]?.id;
    const categoryId = categoryMap[p.cat]?.id;

    if (!brandId || !categoryId) {
      console.warn(`Missing brand or category for ${p.title}`);
      continue;
    }

    const mainImage = `https://picsum.photos/seed/${slug}-main/800/800`;
    const images = [
      mainImage,
      `https://picsum.photos/seed/${slug}-1/800/800`,
      `https://picsum.photos/seed/${slug}-2/800/800`,
      `https://picsum.photos/seed/${slug}-3/800/800`
    ];

    const description = `Experience the next level of performance and design with the ${p.title}. Crafted by ${p.brand}, this premium product delivers unparalleled reliability and cutting-edge features. Perfect for your everyday needs, it combines elegant aesthetics with powerful functionality. Grab yours today and elevate your lifestyle!`;

    const product = await prisma.product.upsert({
      where: { slug },
      update: {
        price: p.price,
        description,
        images,
        gallery: images,
        isPublished: true,
      },
      create: {
        title: p.title,
        slug,
        description,
        price: p.price,
        categoryId,
        brandId,
        isPublished: true,
        images,
        gallery: images,
      },
    });

    const sku = `SKU-${slug.substring(0, 10).toUpperCase()}-${Math.floor(Math.random() * 1000)}`;

    await prisma.inventory.upsert({
      where: { productId: product.id },
      update: { quantity: p.stock },
      create: {
        productId: product.id,
        sku,
        quantity: p.stock,
      },
    });
    
    // Add some fake reviews to make it realistic
    const numReviews = Math.floor(Math.random() * 5) + 1;
    
    // Fetch an existing user (the admin) to attach reviews to
    const adminUser = await prisma.user.findFirst();
    
    for (let i = 0; i < numReviews; i++) {
        await prisma.review.create({
            data: {
                productId: product.id,
                rating: Math.floor(Math.random() * 2) + 4, // 4 or 5 stars
                comment: `Great product, really enjoying the ${p.title}!`,
                userId: adminUser.id,
            }
        });
    }

    console.log(`Synced product: ${p.title}`);
  }

  console.log('Catalog seeding complete.');
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
