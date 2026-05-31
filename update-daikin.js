require('dotenv').config();
const { Pool } = require('pg');
const { PrismaPg } = require('@prisma/adapter-pg');
const { PrismaClient } = require('@prisma/client');

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  const img = 'https://www.daikinindia.com/sites/default/files/styles/product_detail_page_main_image/public/2023-02/FTKM_0.png';
  
  await prisma.product.update({
    where: { slug: 'daikin-1.5-ton-ac' },
    data: {
      images: [img],
      gallery: [img, img, img, img]
    }
  });

  console.log('Updated daikin-1.5-ton-ac successfully!');
  await prisma.$disconnect();
}

main().catch(console.error);
