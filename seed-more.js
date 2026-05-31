require('dotenv').config();
const { Pool } = require('pg');
const { PrismaPg } = require('@prisma/adapter-pg');
const { PrismaClient } = require('@prisma/client');

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

const originalImages = {
  // ACs
  'daikin-1-5-ton-5-star-split-ac': 'https://www.daikinindia.com/sites/default/files/styles/product_detail_page_main_image/public/2023-02/FTKM_0.png',
  'daikin-1-5-ton-split-ac': 'https://www.daikinindia.com/sites/default/files/styles/product_detail_page_main_image/public/2023-02/FTKM_0.png',
  'lg-dual-inverter-1-5-ton-ac': 'https://www.lg.com/in/images/air-conditioners/md07542250/gallery/RS-Q19TNZE-Air-Conditioners-Front-View-D-01.jpg',
  'voltas-1-5-ton-inverter-ac': 'https://www.voltas.com/cdn/shop/files/185V_Vectra_Pearl_1.png',
  'samsung-windfree-ac': 'https://images.samsung.com/is/image/samsung/p6pim/in/ar18cylzawp-na/gallery/in-ar-5500-ar18cylzawp-na-535359738?$650_519_PNG$',
  'blue-star-inverter-ac': 'https://www.bluestarindia.com/media/259163/iaq-ac.png',
  
  // Coolers
  'symphony-diet-3d': 'https://symphonylimited.com/wp-content/uploads/2021/05/Diet-3D-55i-1.jpg',
  'bajaj-px97-torque': 'https://m.media-amazon.com/images/I/61M-13oAijL._SX679_.jpg',
  'crompton-ozone-desert-cooler': 'https://m.media-amazon.com/images/I/51r-E+BqToL._SX679_.jpg',
  'havells-celia-cooler': 'https://m.media-amazon.com/images/I/61r-b3gW-SL._SX679_.jpg',
  'orient-electric-aerocool': 'https://m.media-amazon.com/images/I/71R3yE5uGmL._SX679_.jpg'
};

const newProducts = [
  {
    title: 'Samsung Galaxy Z Fold 6',
    slug: 'samsung-galaxy-z-fold-6',
    description: 'The ultimate foldable experience.',
    price: 164999,
    salePrice: 154999,
    isPublished: true,
    categorySlug: 'mobile-phones',
    brandSlug: 'samsung',
    images: ['https://images.samsung.com/is/image/samsung/p6pim/in/sm-f946bzekins/gallery/in-galaxy-z-fold5-f946-sm-f946bzekins-thumb-537424683?$344_344_PNG$'],
    inventory: 10
  },
  {
    title: 'Xiaomi 14 Ultra',
    slug: 'xiaomi-14-ultra',
    description: 'Photography redefined with Leica optics.',
    price: 99999,
    salePrice: 94999,
    isPublished: true,
    categorySlug: 'mobile-phones',
    brandSlug: 'xiaomi',
    images: ['https://i01.appmifile.com/v1/MI_18455B3E4DA706226CF7535A58E875F0267/pms_1708688461.32049818.png'],
    inventory: 15
  },
  {
    title: 'HP Spectre x360',
    slug: 'hp-spectre-x360',
    description: 'Premium 2-in-1 laptop.',
    price: 134999,
    salePrice: 129999,
    isPublished: true,
    categorySlug: 'laptops',
    brandSlug: 'lenovo', // putting it here for now
    images: ['https://m.media-amazon.com/images/I/71x2Ene8XTL._SX679_.jpg'],
    inventory: 8
  },
  {
    title: 'Razer Blade 16',
    slug: 'razer-blade-16',
    description: 'The ultimate gaming laptop.',
    price: 249999,
    salePrice: 239999,
    isPublished: true,
    categorySlug: 'laptops',
    brandSlug: 'asus', // putting it here for now
    images: ['https://m.media-amazon.com/images/I/71g04mXvLlL._SX679_.jpg'],
    inventory: 5
  },
  {
    title: 'Samsung Neo QLED 8K',
    slug: 'samsung-neo-qled-8k',
    description: 'Experience true 8K resolution.',
    price: 314999,
    salePrice: 299999,
    isPublished: true,
    categorySlug: 'smart-tvs',
    brandSlug: 'samsung',
    images: ['https://images.samsung.com/is/image/samsung/p6pim/in/qa65qn900ckxxl/gallery/in-qled-qn900c-qa65qn900ckxxl-thumb-536067744?$344_344_PNG$'],
    inventory: 3
  },
  {
    title: 'Sony Bravia XR OLED',
    slug: 'sony-bravia-xr-oled',
    description: 'Cognitive Processor XR delivers absolute realism.',
    price: 249900,
    salePrice: 229900,
    isPublished: true,
    categorySlug: 'smart-tvs',
    brandSlug: 'sony',
    images: ['https://m.media-amazon.com/images/I/81Pj2HqH4ML._SX679_.jpg'],
    inventory: 7
  }
];

async function main() {
  console.log('Updating existing AC & Cooler images...');

  const products = await prisma.product.findMany();

  for (const product of products) {
    if (originalImages[product.slug]) {
      const img = originalImages[product.slug];
      await prisma.product.update({
        where: { id: product.id },
        data: {
          images: [img],
          gallery: [img, img, img, img] // just populate gallery with same image for now
        }
      });
      console.log(`Updated images for: ${product.title}`);
    }
  }

  console.log('Seeding new products...');
  for (const np of newProducts) {
    const existing = await prisma.product.findUnique({ where: { slug: np.slug } });
    if (!existing) {
      const cat = await prisma.category.findUnique({ where: { slug: np.categorySlug } });
      const brand = await prisma.brand.findUnique({ where: { slug: np.brandSlug } });
      
      if (cat && brand) {
        await prisma.product.create({
          data: {
            title: np.title,
            slug: np.slug,
            description: np.description,
            price: np.price,
            salePrice: np.salePrice,
            isPublished: np.isPublished,
            categoryId: cat.id,
            brandId: brand.id,
            images: np.images,
            gallery: [np.images[0], np.images[0], np.images[0], np.images[0]],
            inventory: {
              create: { 
                quantity: np.inventory,
                sku: np.slug.toUpperCase()
              }
            }
          }
        });
        console.log(`Created new product: ${np.title}`);
      } else {
        console.log(`Could not create ${np.title} - missing category or brand.`);
      }
    } else {
      console.log(`Product ${np.title} already exists.`);
    }
  }

  console.log('Finished updating and seeding!');
  await prisma.$disconnect();
}

main().catch(async (e) => {
  console.error(e);
  await prisma.$disconnect();
  process.exit(1);
});
