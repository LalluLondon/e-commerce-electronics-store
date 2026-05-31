require('dotenv').config();
const { Pool } = require('pg');
const { PrismaPg } = require('@prisma/adapter-pg');
const { PrismaClient } = require('@prisma/client');

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

const categoryImages = {
  'mobile-phones': [
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800',
    'https://images.unsplash.com/photo-1598327105666-5b89351cb31b?w=800',
    'https://images.unsplash.com/photo-1533228100845-08145b01de14?w=800',
    'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=800'
  ],
  'laptops': [
    'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800',
    'https://images.unsplash.com/photo-1531297172867-4b44ca3d5966?w=800',
    'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=800',
    'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=800'
  ],
  'smart-tvs': [
    'https://images.unsplash.com/photo-1593784991095-a205069470b6?w=800',
    'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800',
    'https://images.unsplash.com/photo-1461151304267-38535e780c79?w=800',
    'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=800'
  ],
  'accessories': [
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800',
    'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800',
    'https://images.unsplash.com/photo-1608223616335-e117178de3db?w=800',
    'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800'
  ],
  'air-conditioners': [
    'https://images.unsplash.com/photo-1620619934274-124b17bd967c?w=800',
    'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800',
    'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800',
    'https://images.unsplash.com/photo-1527030126234-08d4cdba8fba?w=800'
  ],
  'air-coolers': [
    'https://images.unsplash.com/photo-1620619934274-124b17bd967c?w=800',
    'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800',
    'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800',
    'https://images.unsplash.com/photo-1527030126234-08d4cdba8fba?w=800'
  ]
};

const officialImages = {
  'iphone-15-pro-max': 'https://www.apple.com/v/iphone-17-pro/e/images/meta/iphone-17-pro_overview__eumhhclcpuaa_og.png?202605150315',
  'apple-iphone-16-pro-max': 'https://www.apple.com/v/iphone-17-pro/e/images/meta/iphone-17-pro_overview__eumhhclcpuaa_og.png?202605150315',
  'samsung-galaxy-s24-ultra': 'https://images.samsung.com/in/smartphones/galaxy-s24-ultra/images/galaxy-s24-ultra-share-image.jpg',
  'samsung-galaxy-s25-ultra': 'https://images.samsung.com/in/smartphones/galaxy-s25-ultra/images/galaxy-s25-ultra-share-image.jpg',
  'apple-macbook-air-m4': 'https://www.apple.com/v/macbook-air/z/images/meta/macbook_air_mx__ez5y0k5yy7au_og.png?202605072050',
  'macbook-air-m3': 'https://www.apple.com/v/macbook-air/z/images/meta/macbook_air_mx__ez5y0k5yy7au_og.png?202605072050',
  'dell-xps-13': 'https://dellstatic.luroconnect.com/media/catalog/product/cache/aea44efbb88b0d6988b99b2515b27ae3/n/o/notebook-da16260-t-gray-copilot-gallery-1_1.png',
  'oneplus-13': 'https://www.oneplus.com/content/dam/oasis/page/common/logo/OnePlus_Logo.png'
};

async function main() {
  console.log('Updating product images...');

  const products = await prisma.product.findMany({ include: { category: true } });

  for (const product of products) {
    const isOfficial = officialImages[product.slug];
    
    // Pick category fallback images
    const fallbacks = categoryImages[product.category?.slug] || categoryImages['accessories'];
    
    // Main image is official if exists, else first fallback
    const mainImg = isOfficial || fallbacks[0];
    
    // We need Main Image (thumbnail is just main image), and 3 gallery images
    // The gallery should include the main image as well.
    let gallery = [mainImg, fallbacks[1], fallbacks[2], fallbacks[3]];
    
    // Images array
    const images = [mainImg];

    await prisma.product.update({
      where: { id: product.id },
      data: {
        images,
        gallery
      }
    });
    console.log(`Updated images for: ${product.title}`);
  }

  console.log('Finished updating images!');
  await prisma.$disconnect();
}

main().catch(async (e) => {
  console.error(e);
  await prisma.$disconnect();
  process.exit(1);
});
