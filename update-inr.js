const fs = require('fs');
const path = require('path');
require('dotenv').config();
const { Pool } = require('pg');
const { PrismaPg } = require('@prisma/adapter-pg');
const { PrismaClient } = require('@prisma/client');

async function updateDatabase() {
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  const adapter = new PrismaPg(pool);
  const prisma = new PrismaClient({ adapter });

  console.log('Updating USD products to INR...');

  const updates = [
    { title: 'iPhone 15 Pro Max', price: 99900 },
    { title: 'Samsung Galaxy S24 Ultra', price: 109900, salePrice: 99900 },
    { title: 'MacBook Air M3', price: 109900 },
    { title: 'Sony WH-1000XM5', price: 32900, salePrice: 28900 },
    { title: 'LG OLED evo C3 65"', price: 165900, salePrice: 134900 },
    { title: 'Daikin 1.5 Ton 5 Star Split AC', price: 62900 },
  ];

  for (const p of updates) {
    const products = await prisma.product.findMany({ where: { title: { contains: p.title } } });
    for (const prod of products) {
      await prisma.product.update({
        where: { id: prod.id },
        data: {
          price: p.price,
          salePrice: p.salePrice || null,
        }
      });
      console.log(`Updated ${prod.title} to INR.`);
    }
  }

  await prisma.$disconnect();
}

const replacements = [
  {
    file: 'src/app/admin/(dashboard)/coupons/page.js',
    replaces: [
      { from: '`$${c.discount}`', to: '`₹${c.discount}`' },
      { from: '`$${c.minPurchase}`', to: '`₹${c.minPurchase}`' },
      { from: 'Fixed Amount ($)', to: 'Fixed Amount (₹)' },
      { from: 'Minimum Purchase ($)', to: 'Minimum Purchase (₹)' },
    ]
  },
  {
    file: 'src/app/admin/(dashboard)/products/[id]/page.js',
    replaces: [
      { from: 'Price ($) *', to: 'Price (₹) *' },
      { from: 'Sale Price ($)', to: 'Sale Price (₹)' },
    ]
  },
  {
    file: 'src/app/admin/(dashboard)/page.js',
    replaces: [
      { from: '<h3>${(stats.totalRevenue || 0).toLocaleString()}</h3>', to: '<h3>₹{(stats.totalRevenue || 0).toLocaleString()}</h3>' },
      { from: '<td>${(order.totalAmount || 0).toLocaleString()}</td>', to: '<td>₹{(order.totalAmount || 0).toLocaleString()}</td>' },
      { from: '<span>${p.revenue.toLocaleString()}</span>', to: '<span>₹{p.revenue.toLocaleString()}</span>' },
    ]
  },
  {
    file: 'src/app/admin/(dashboard)/pricing/page.js',
    replaces: [
      { from: '— ${p.price}', to: '— ₹{p.price}' },
    ]
  },
  {
    file: 'src/app/cart/page.js',
    replaces: [
      { from: '<span>$0.00</span>', to: '<span>₹0.00</span>' },
      { from: '<span>$0.00</span>', to: '<span>₹0.00</span>' },
    ]
  },
  {
    file: 'src/app/checkout/page.js',
    replaces: [
      { from: '<span>$0.00</span>', to: '<span>₹0.00</span>' },
      { from: '<span>$0.00</span>', to: '<span>₹0.00</span>' },
    ]
  },
  {
    file: 'src/app/product/[slug]/page.js',
    replaces: [
      { from: 'className={styles.price}>${currentPrice', to: 'className={styles.price}>₹{currentPrice' },
      { from: 'className={styles.originalPrice}>${product.price', to: 'className={styles.originalPrice}>₹{product.price' },
    ]
  },
  {
    file: 'src/components/ProductCard/ProductCard.jsx',
    replaces: [
      { from: '${currentPrice.toFixed(2)}', to: '₹{currentPrice.toFixed(2)}' },
      { from: 'className={styles.originalPrice}>${originalPrice', to: 'className={styles.originalPrice}>₹{originalPrice' },
    ]
  }
];

function updateCode() {
  console.log('Updating currency symbols...');
  for (const item of replacements) {
    const filePath = path.join(process.cwd(), item.file);
    if (!fs.existsSync(filePath)) {
        console.warn(`File not found: ${filePath}`);
        continue;
    }
    let content = fs.readFileSync(filePath, 'utf8');
    for (const rep of item.replaces) {
      // Need global replace for multiple occurrences
      content = content.split(rep.from).join(rep.to);
    }
    fs.writeFileSync(filePath, content);
    console.log(`Updated ${item.file}`);
  }
}

async function main() {
  await updateDatabase();
  updateCode();
  console.log('All done!');
}

main().catch(console.error);
