import React from "react";
import prisma from "@/lib/prisma";
import ProductCard from "@/components/ProductCard/ProductCard";
import FilterSidebar from "./FilterSidebar";
import SortDropdown from "./SortDropdown";
import styles from "./products.module.css";

export default async function ProductsPage({ searchParams }) {
  const resolvedParams = await searchParams;
  const { q, category, brand, minPrice, maxPrice, rating, inStock, sort } = resolvedParams;

  // Build the Prisma where clause dynamically based on URL params
  const whereClause = {
    isPublished: true,
  };

  if (q) {
    whereClause.title = { contains: q, mode: "insensitive" };
  }

  if (category) {
    const cats = category.split(",");
    whereClause.category = {
      is: {
        OR: [
          { slug: { in: cats } },
          { id: { in: cats } }
        ]
      }
    };
  }

  if (brand) {
    const brands = brand.split(",");
    whereClause.brand = { slug: { in: brands } };
  }

  if (minPrice || maxPrice) {
    whereClause.price = {};
    if (minPrice) whereClause.price.gte = parseFloat(minPrice);
    if (maxPrice) whereClause.price.lte = parseFloat(maxPrice);
  }

  if (inStock === "true") {
    whereClause.inventory = { quantity: { gt: 0 } };
  }

  // Build sorting object
  let orderBy = { createdAt: "desc" }; // default newest
  if (sort === "price-asc") {
    orderBy = { price: "asc" };
  } else if (sort === "price-desc") {
    orderBy = { price: "desc" };
  } else if (sort === "popularity") {
    // Fake popularity by showing best sellers and featured first
    orderBy = [
      { isBestSeller: "desc" },
      { isFeatured: "desc" },
      { createdAt: "desc" }
    ];
  }

  // Fetch products
  let products = await prisma.product.findMany({
    where: whereClause,
    include: { 
      category: true,
      brand: true,
      inventory: true,
      reviews: true 
    },
    orderBy
  });

  // Since Prisma doesn't natively support filtering by computed average of relations,
  // we do the rating filter in JavaScript. (Fine for small-medium catalogues).
  if (rating) {
    const minRating = parseInt(rating, 10);
    products = products.filter(p => {
      if (!p.reviews || p.reviews.length === 0) return false;
      const avg = p.reviews.reduce((acc, r) => acc + r.rating, 0) / p.reviews.length;
      return avg >= minRating;
    });
  }

  // Fetch static data for the sidebar
  const categoriesData = await prisma.category.findMany({ orderBy: { name: 'asc' } });
  const brandsData = await prisma.brand.findMany({ orderBy: { name: 'asc' } });

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.container}>
        
        {/* Bacola style Sidebar on Desktop / Offcanvas on Mobile */}
        <FilterSidebar categories={categoriesData} brands={brandsData} />
        
        <main className={styles.main}>
          <div className={styles.headerRow}>
            <h1>{q ? `Search Results for "${q}"` : "All Products"}</h1>
            <SortDropdown totalResults={products.length} />
          </div>

          {products.length > 0 ? (
            <div className={styles.grid}>
              {products.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className={styles.noProducts}>
              <h3>No products found matching your criteria.</h3>
              <p>Try adjusting your filters, clearing your search query, or removing price constraints.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
