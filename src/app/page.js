import React from "react";
import prisma from "@/lib/prisma";
import HeroSection from "../components/HeroSection/HeroSection";
import CategoryNav from "../components/CategoryNav/CategoryNav";
import FlashDeals from "../components/FlashDeals/FlashDeals";
import ProductSection from "../components/ProductSection/ProductSection";
import BrandShowcase from "../components/BrandShowcase/BrandShowcase";
import FeaturedComparisons from "../components/FeaturedComparisons/FeaturedComparisons";
import CustomerReviews from "../components/CustomerReviews/CustomerReviews";
import Newsletter from "../components/Newsletter/Newsletter";
import { Sparkles, Star, Smartphone, Laptop, Wind, Snowflake } from "lucide-react";
import styles from "./page.module.css";

export const revalidate = 60; // Revalidate every 60 seconds

export default async function Home() {
  const [
    banners,
    flashDeals,
    featuredProducts,
    newArrivals,
    mobiles,
    laptops,
    acs,
    coolers
  ] = await Promise.all([
    prisma.heroBanner.findMany({ where: { isActive: true }, orderBy: { sortOrder: 'asc' } }),
    prisma.product.findMany({ where: { isPublished: true, salePrice: { not: null } }, take: 4, include: { category: true } }),
    prisma.product.findMany({ where: { isPublished: true, isFeatured: true }, take: 4, include: { category: true } }),
    prisma.product.findMany({ where: { isPublished: true, isNewArrival: true }, take: 4, include: { category: true } }),
    prisma.product.findMany({ where: { isPublished: true, category: { slug: 'mobile-phones' } }, take: 4, include: { category: true } }),
    prisma.product.findMany({ where: { isPublished: true, category: { slug: 'laptops' } }, take: 4, include: { category: true } }),
    prisma.product.findMany({ where: { isPublished: true, category: { slug: 'air-conditioners' } }, take: 4, include: { category: true } }),
    prisma.product.findMany({ where: { isPublished: true, category: { slug: 'air-coolers' } }, take: 4, include: { category: true } })
  ]);

  return (
    <div className={styles.main}>
      <HeroSection banners={banners} />
      
      <CategoryNav />
      
      <FlashDeals products={flashDeals} />

      <ProductSection 
        title="Featured Products" 
        link="/products?featured=true" 
        icon={Star}
        products={featuredProducts} 
      />
      
      <ProductSection 
        title="New Arrivals" 
        link="/products?new=true" 
        icon={Sparkles}
        products={newArrivals} 
        bgColor="var(--surface)"
      />

      <ProductSection 
        title="Mobile Phones" 
        link="/category/mobile-phones" 
        icon={Smartphone}
        products={mobiles} 
      />

      <ProductSection 
        title="Laptops" 
        link="/category/laptops" 
        icon={Laptop}
        products={laptops} 
        bgColor="var(--surface)"
      />

      <ProductSection 
        title="Air Conditioners" 
        link="/category/air-conditioners" 
        icon={Snowflake}
        products={acs} 
      />

      <ProductSection 
        title="Air Coolers" 
        link="/category/air-coolers" 
        icon={Wind}
        products={coolers} 
        bgColor="var(--surface)"
      />
      
      <BrandShowcase />

      <FeaturedComparisons />

      <CustomerReviews />

      <Newsletter />
    </div>
  );
}
