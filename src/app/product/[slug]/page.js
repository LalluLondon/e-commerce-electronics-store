import React from "react";
import prisma from "@/lib/prisma";
import Link from "next/link";
import { notFound } from "next/navigation";
import styles from "./productDetail.module.css";
import { Shield, Truck, ShoppingCart, Zap, GitCompare } from "lucide-react";
import ProductGallery from "./ProductGallery";
import ProductTabs from "./ProductTabs";
import ProductCard from "@/components/ProductCard/ProductCard";
import ProductActions from "./ProductActions";

export default async function ProductDetailPage({ params }) {
  const resolvedParams = await params;
  const { slug } = resolvedParams;

  const product = await prisma.product.findUnique({
    where: { slug },
    include: { 
      category: true, 
      brand: true, 
      inventory: true,
      reviews: {
        include: { user: true },
        orderBy: { createdAt: "desc" }
      }
    }
  });

  if (!product) return notFound();

  // Fetch Related Products (same category, excluding current)
  const relatedProducts = await prisma.product.findMany({
    where: { 
      categoryId: product.categoryId,
      id: { not: product.id },
      isPublished: true
    },
    take: 4,
    include: { category: true }
  });

  const currentPrice = product.salePrice || product.price;
  const originalPrice = product.price;
  const discountPercentage = product.salePrice ? Math.round((1 - product.salePrice / product.price) * 100) : 0;
  const emiAmount = Math.round(currentPrice / 12);
  const inStock = product.inventory?.quantity > 0;

  return (
    <div className={styles.pageContainer}>
      <div className={styles.container}>
        
        <ProductGallery images={product.gallery && product.gallery.length > 0 ? product.gallery : product.images} title={product.title} />

        <div className={styles.productInfo}>
          <div className={styles.headerInfo}>
            <div className={styles.badges}>
              {product.isNewArrival && <span className={`${styles.badge} ${styles.badgeNew}`}>New Arrival</span>}
              {product.isFeatured && <span className={`${styles.badge} ${styles.badgeFeatured}`}>Featured</span>}
              {product.isBestSeller && <span className={`${styles.badge} ${styles.badgeBest}`}>Best Seller</span>}
            </div>
            
            <span className={styles.category}>{product.category?.name}</span>
            <h1 className={styles.title}>{product.title}</h1>
            
            <div className={styles.priceRow}>
              <span className={styles.price}>₹{currentPrice.toLocaleString()}</span>
              {product.salePrice && (
                <>
                  <span className={styles.originalPrice}>₹{originalPrice.toLocaleString()}</span>
                  <span className={styles.discountBadge}>{discountPercentage}% OFF</span>
                </>
              )}
            </div>
            <div className={styles.emiText}>
              EMI starts at ₹{emiAmount.toLocaleString()}/mo. No Cost EMI available.
            </div>
          </div>

          <p className={styles.description}>{product.description}</p>

          <div className={styles.infoGrid}>
            <div className={styles.infoCard}>
              <Shield className={styles.infoIcon} size={20} />
              <div>
                <h4>Warranty</h4>
                <p>{product.warranty || "1 Year Warranty"}</p>
              </div>
            </div>
            <div className={styles.infoCard}>
              <Truck className={styles.infoIcon} size={20} />
              <div>
                <h4>Delivery</h4>
                <p>{product.deliveryInfo || "Free Delivery"}</p>
              </div>
            </div>
          </div>

          <div className={styles.actions}>
            <p className={inStock ? styles.inStock : styles.outOfStock}>
              {inStock ? `✓ In Stock (${product.inventory.quantity} units)` : "✗ Out of Stock"}
            </p>
            
            <ProductActions productId={product.id} inStock={inStock} />
            
            <Link href={`/compare?p1=${product.slug}`} className={styles.compareBtn}>
              <GitCompare size={18} /> Compare with other products
            </Link>
          </div>
        </div>
      </div>

      <ProductTabs product={product} />

      {relatedProducts.length > 0 && (
        <div className={styles.relatedSection}>
          <h2>Similar Products You Might Like</h2>
          <div className={styles.relatedGrid}>
            {relatedProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
