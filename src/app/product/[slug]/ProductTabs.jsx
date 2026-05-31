"use client";

import React, { useState } from "react";
import styles from "./productDetail.module.css";
import { Star } from "lucide-react";

export default function ProductTabs({ product }) {
  const [activeTab, setActiveTab] = useState("specs");

  return (
    <div className={styles.tabsSection}>
      <div className={styles.tabsHeader}>
        <button 
          className={`${styles.tabBtn} ${activeTab === "specs" ? styles.tabActive : ""}`}
          onClick={() => setActiveTab("specs")}
        >
          Specifications
        </button>
        <button 
          className={`${styles.tabBtn} ${activeTab === "reviews" ? styles.tabActive : ""}`}
          onClick={() => setActiveTab("reviews")}
        >
          Reviews ({product.reviews?.length || 0})
        </button>
        <button 
          className={`${styles.tabBtn} ${activeTab === "warranty" ? styles.tabActive : ""}`}
          onClick={() => setActiveTab("warranty")}
        >
          Warranty & Delivery
        </button>
      </div>

      <div className={styles.tabContent}>
        {activeTab === "specs" && (
          <table className={styles.specsTable}>
            <tbody>
              <tr>
                <th>Brand</th>
                <td>{product.brand?.name || "N/A"}</td>
              </tr>
              <tr>
                <th>Category</th>
                <td>{product.category?.name || "N/A"}</td>
              </tr>
              <tr>
                <th>SKU</th>
                <td>{product.inventory?.sku || "N/A"}</td>
              </tr>
              <tr>
                <th>Stock Status</th>
                <td>
                  {product.inventory?.quantity > 0 
                    ? `In Stock (${product.inventory.quantity} units)` 
                    : "Out of Stock"}
                </td>
              </tr>
              {/* Generate some fake realistic specs based on category */}
              {product.category?.slug === "mobile-phones" && (
                <>
                  <tr><th>Operating System</th><td>Latest OS</td></tr>
                  <tr><th>Network</th><td>5G Supported</td></tr>
                </>
              )}
              {product.category?.slug === "laptops" && (
                <>
                  <tr><th>Processor</th><td>Latest Gen Processor</td></tr>
                  <tr><th>RAM</th><td>16GB DDR5</td></tr>
                </>
              )}
            </tbody>
          </table>
        )}

        {activeTab === "reviews" && (
          <div className={styles.reviewList}>
            {product.reviews && product.reviews.length > 0 ? (
              product.reviews.map((review) => (
                <div key={review.id} className={styles.reviewCard}>
                  <div className={styles.reviewStars}>
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        size={16} 
                        fill={i < review.rating ? "currentColor" : "none"} 
                        color={i < review.rating ? "currentColor" : "#cbd5e1"} 
                      />
                    ))}
                  </div>
                  <p className={styles.reviewComment}>{review.comment}</p>
                  <span className={styles.reviewMeta}>
                    By {review.user?.name || "Verified Buyer"} on {new Date(review.createdAt).toLocaleDateString()}
                  </span>
                </div>
              ))
            ) : (
              <p className={styles.noReviews}>No reviews yet. Be the first to review this product!</p>
            )}
          </div>
        )}

        {activeTab === "warranty" && (
          <div className={styles.infoGrid} style={{ marginBottom: 0 }}>
            <div className={styles.infoCard}>
              <div>
                <h4>Warranty Coverage</h4>
                <p>{product.warranty || "1 Year Manufacturer Warranty"}</p>
              </div>
            </div>
            <div className={styles.infoCard}>
              <div>
                <h4>Delivery Information</h4>
                <p>{product.deliveryInfo || "Free standard delivery within 3-5 business days."}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
