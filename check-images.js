require('dotenv').config();
const { Pool } = require('pg');
const { PrismaPg } = require('@prisma/adapter-pg');
const { PrismaClient } = require('@prisma/client');

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  const acs = await prisma.product.findMany({
    where: { category: { slug: { in: ['air-conditioners', 'air-coolers'] } } }
  });

  acs.forEach(p => {
    console.log(`[${p.categorySlug}] ${p.slug}: ${p.images[0]}`);
  });
  
  await prisma.$disconnect();
}

main().catch(console.error);
