require('dotenv').config();
const { Pool } = require('pg');
const { PrismaPg } = require('@prisma/adapter-pg');
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('Start seeding...');

  // 1. Create Admin User
  const hashedPassword = await bcrypt.hash('Admin@123', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@techbite.com' },
    update: {},
    create: {
      email: 'admin@techbite.com',
      name: 'Admin User',
      password: hashedPassword,
      role: 'ADMIN',
    },
  });
  console.log(`Created admin user with email: ${admin.email}`);

  // 2. Create Categories
  const categoriesData = [
    { name: 'Mobile Phones', slug: 'mobile-phones', description: 'Latest smartphones' },
    { name: 'Laptops', slug: 'laptops', description: 'Powerful laptops' },
    { name: 'Air Conditioners', slug: 'air-conditioners', description: 'Stay cool' },
    { name: 'Air Coolers', slug: 'air-coolers', description: 'Affordable cooling' },
    { name: 'Smart TVs', slug: 'smart-tvs', description: 'Entertainment redefined' },
    { name: 'Accessories', slug: 'accessories', description: 'Must-have accessories' },
  ];

  const categories = {};
  for (const c of categoriesData) {
    const category = await prisma.category.upsert({
      where: { slug: c.slug },
      update: {},
      create: c,
    });
    categories[c.slug] = category;
  }
  console.log('Created categories');

  // 3. Create Brands
  const brandsData = [
    { name: 'Apple', slug: 'apple' },
    { name: 'Samsung', slug: 'samsung' },
    { name: 'Sony', slug: 'sony' },
    { name: 'LG', slug: 'lg' },
    { name: 'Dell', slug: 'dell' },
    { name: 'Daikin', slug: 'daikin' },
  ];

  const brands = {};
  for (const b of brandsData) {
    const brand = await prisma.brand.upsert({
      where: { name: b.name },
      update: {},
      create: b,
    });
    brands[b.slug] = brand;
  }
  console.log('Created brands');

  // 4. Create Products
  const productsData = [
    {
      title: 'iPhone 15 Pro Max',
      slug: 'iphone-15-pro-max',
      description: 'The most advanced iPhone ever.',
      price: 1199,
      categoryId: categories['mobile-phones'].id,
      brandId: brands['apple'].id,
      isFeatured: true,
      sku: 'APL-IP15PM',
      quantity: 45,
    },
    {
      title: 'Samsung Galaxy S24 Ultra',
      slug: 'galaxy-s24-ultra',
      description: 'Galaxy AI is here.',
      price: 1299.99,
      salePrice: 1199.99,
      categoryId: categories['mobile-phones'].id,
      brandId: brands['samsung'].id,
      isNewArrival: true,
      sku: 'SAM-GS24U',
      quantity: 32,
    },
    {
      title: 'MacBook Air M3',
      slug: 'macbook-air-m3',
      description: 'Impressively thin. Strikingly powerful.',
      price: 1299,
      categoryId: categories['laptops'].id,
      brandId: brands['apple'].id,
      isBestSeller: true,
      sku: 'APL-MBA-M3',
      quantity: 28,
    },
    {
      title: 'Sony WH-1000XM5',
      slug: 'sony-wh-1000xm5',
      description: 'Industry-leading noise cancellation.',
      price: 399.99,
      salePrice: 348,
      categoryId: categories['accessories'].id,
      brandId: brands['sony'].id,
      isBestSeller: true,
      sku: 'SNY-WH1000XM5',
      quantity: 67,
    },
    {
      title: 'LG OLED evo C3 65"',
      slug: 'lg-oled-c3-65',
      description: 'Self-lit OLED pixels.',
      price: 1999.99,
      salePrice: 1596.99,
      categoryId: categories['smart-tvs'].id,
      brandId: brands['lg'].id,
      sku: 'LG-OLED-C3',
      quantity: 8,
    },
    {
      title: 'Daikin 1.5 Ton 5 Star Split AC',
      slug: 'daikin-1.5-ton-ac',
      description: 'Energy efficient cooling.',
      price: 750,
      categoryId: categories['air-conditioners'].id,
      brandId: brands['daikin'].id,
      sku: 'DAI-15T-5S',
      quantity: 0, // Out of stock
    },
  ];

  for (const p of productsData) {
    const { sku, quantity, ...productInfo } = p;
    const product = await prisma.product.upsert({
      where: { slug: productInfo.slug },
      update: {},
      create: productInfo,
    });

    await prisma.inventory.upsert({
      where: { productId: product.id },
      update: {},
      create: {
        productId: product.id,
        sku: sku,
        quantity: quantity,
      },
    });
  }
  console.log('Created products and inventory');

  console.log('Seeding finished.');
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
