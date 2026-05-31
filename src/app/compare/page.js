import React from "react";
import prisma from "@/lib/prisma";
import Link from "next/link";
import styles from "./compare.module.css";
import CompareSelector from "./CompareSelector";

export default async function ComparePage({ searchParams }) {
  const resolvedParams = await searchParams;
  const slug1 = resolvedParams.p1;
  const slug2 = resolvedParams.p2;

  // Fetch product 1
  let product1 = null;
  if (slug1) {
    product1 = await prisma.product.findUnique({
      where: { slug: slug1 },
      include: { brand: true, inventory: true, category: true, reviews: true }
    });
  }

  // Fetch product 2
  let product2 = null;
  if (slug2) {
    product2 = await prisma.product.findUnique({
      where: { slug: slug2 },
      include: { brand: true, inventory: true, category: true, reviews: true }
    });
  }

  if (!product1 && !product2) {
    return (
      <div className={styles.pageContainer}>
        <h1 className={styles.pageTitle}>Product Comparison</h1>
        <div className={styles.emptyState}>
          <h2>No products selected to compare.</h2>
          <p>Go to the storefront and select products to compare them side-by-side.</p>
          <Link href="/products" className={styles.browseBtn}>Browse Products</Link>
        </div>
      </div>
    );
  }

  // Calculate Average Ratings
  const getRating = (reviews) => {
    if (!reviews || reviews.length === 0) return "No ratings yet";
    const avg = reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length;
    return `${avg.toFixed(1)} / 5.0 (${reviews.length} reviews)`;
  };

  return (
    <div className={styles.pageContainer}>
      <h1 className={styles.pageTitle}>Compare Products</h1>

      <div className={styles.comparisonGrid}>
        
        {/* Row 1: Labels & Headers */}
        <div className={styles.columnHeader} style={{ justifyContent: 'flex-end', paddingBottom: '1rem' }}>
          <h3 style={{ color: '#64748b' }}>Features</h3>
        </div>
        
        <div className={styles.columnHeader}>
          {product1 && (
            <>
              <div className={styles.imageWrapper}>
                <img src={product1.images?.[0]} alt={product1.title} className={styles.productImg} />
              </div>
              <Link href={`/product/${product1.slug}`} className={styles.productTitle}>
                {product1.title}
              </Link>
              <span className={styles.productPrice}>₹{(product1.salePrice || product1.price).toLocaleString()}</span>
              <Link href="/cart" className={styles.buyBtn}>Add to Cart</Link>
            </>
          )}
        </div>

        <div className={styles.columnHeader} style={{ position: 'relative' }}>
          {product1 && <div className={styles.vsBadge}>VS</div>}
          
          {product2 ? (
            <>
              <div className={styles.imageWrapper}>
                <img src={product2.images?.[0]} alt={product2.title} className={styles.productImg} />
              </div>
              <Link href={`/product/${product2.slug}`} className={styles.productTitle}>
                {product2.title}
              </Link>
              <span className={styles.productPrice}>₹{(product2.salePrice || product2.price).toLocaleString()}</span>
              <Link href="/cart" className={styles.buyBtn}>Add to Cart</Link>
            </>
          ) : (
            <CompareSelector currentProductSlug={product1?.slug} />
          )}
        </div>

        {/* Row 2: Brand */}
        <div className={styles.featureRow}>
          <div className={styles.featureLabel}>Brand</div>
          <div className={styles.featureValue}>{product1?.brand?.name || "—"}</div>
          <div className={styles.featureValue}>{product2?.brand?.name || (product2 ? "—" : "")}</div>
        </div>

        {/* Row 3: Category */}
        <div className={styles.featureRow}>
          <div className={styles.featureLabel}>Category</div>
          <div className={styles.featureValue}>{product1?.category?.name || "—"}</div>
          <div className={styles.featureValue}>{product2?.category?.name || (product2 ? "—" : "")}</div>
        </div>

        {/* Row 4: Ratings */}
        <div className={styles.featureRow}>
          <div className={styles.featureLabel}>User Rating</div>
          <div className={styles.featureValue}>{product1 ? getRating(product1.reviews) : "—"}</div>
          <div className={styles.featureValue}>{product2 ? getRating(product2.reviews) : ""}</div>
        </div>

        {/* Row 5: Warranty */}
        <div className={styles.featureRow}>
          <div className={styles.featureLabel}>Warranty</div>
          <div className={styles.featureValue}>{product1?.warranty || "1 Year Manufacturer"}</div>
          <div className={styles.featureValue}>{product2 ? (product2.warranty || "1 Year Manufacturer") : ""}</div>
        </div>

        {/* Row 6: Availability */}
        <div className={styles.featureRow}>
          <div className={styles.featureLabel}>Availability</div>
          <div className={styles.featureValue}>
            {product1?.inventory?.quantity > 0 ? (
              <span className={styles.inStock}>In Stock ({product1.inventory.quantity})</span>
            ) : (
              <span className={styles.outOfStock}>Out of Stock</span>
            )}
          </div>
          <div className={styles.featureValue}>
            {product2 ? (
              product2.inventory?.quantity > 0 ? (
                <span className={styles.inStock}>In Stock ({product2.inventory.quantity})</span>
              ) : (
                <span className={styles.outOfStock}>Out of Stock</span>
              )
            ) : ""}
          </div>
        </div>

      </div>
    </div>
  );
}
