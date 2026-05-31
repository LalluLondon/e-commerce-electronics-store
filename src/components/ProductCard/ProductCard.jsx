"use client";

import React from "react";
import Link from "next/link";
import { Heart, Star, Plus, Image as ImageIcon, Loader2 } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";
import styles from "./ProductCard.module.css";

const ProductCard = ({ product }) => {
  const [adding, setAdding] = React.useState(false);
  const { addToCart } = useCartStore();
  const currentPrice = product.salePrice || product.price;
  const originalPrice = product.salePrice ? product.price : null;
  const discountPercent = originalPrice 
    ? Math.round(((originalPrice - currentPrice) / originalPrice) * 100) 
    : 0;

  const categoryName = product.category?.name || "Product";
  
  // Use a deterministic mock value if reviews aren't loaded to prevent hydration mismatch
  const fallbackReviews = product.id ? (product.id.charCodeAt(0) * 5) % 500 : 124;
  const reviewCount = product.reviews?.length ?? fallbackReviews;

  return (
    <div className={styles.card}>
      <div className={styles.badges}>
        {discountPercent > 0 && (
          <span className={styles.discountBadge}>{discountPercent}% OFF</span>
        )}
        {product.salePrice && (
          <span className={styles.flashBadge}>Sale</span>
        )}
      </div>

      <button className={styles.wishlistBtn} aria-label="Add to wishlist" suppressHydrationWarning>
        <Heart size={16} />
      </button>
      
      <Link href={`/product/${product.slug}`} className={styles.imageWrapper}>
        {product.images && product.images.length > 0 ? (
          <img src={product.images[0]} alt={product.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        ) : (
          <ImageIcon size={48} color="#cbd5e1" />
        )}
      </Link>
      
      <div className={styles.category}>{categoryName}</div>
      <Link href={`/product/${product.slug}`}>
        <h3 className={styles.title}>{product.title}</h3>
      </Link>
      
      <div className={styles.rating}>
        <Star size={14} className={styles.star} fill="currentColor" />
        <Star size={14} className={styles.star} fill="currentColor" />
        <Star size={14} className={styles.star} fill="currentColor" />
        <Star size={14} className={styles.star} fill="currentColor" />
        <Star size={14} className={styles.star} />
        <span className={styles.reviewCount}>({reviewCount})</span>
      </div>
      
      <div className={styles.priceRow}>
        <div>
          <span className={`${styles.price} ${product.salePrice ? styles.discounted : ''}`}>
            ₹{currentPrice.toFixed(2)}
          </span>
          {originalPrice && (
            <span className={styles.originalPrice}>₹{originalPrice.toFixed(2)}</span>
          )}
        </div>
        <button 
          className={styles.addToCart} 
          aria-label="Add to cart"
          disabled={adding}
          suppressHydrationWarning
          onClick={async (e) => {
            e.preventDefault();
            setAdding(true);
            await addToCart(product.id, 1);
            setAdding(false);
          }}
        >
          {adding ? <Loader2 size={20} className="animate-spin" /> : <Plus size={20} />}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;

