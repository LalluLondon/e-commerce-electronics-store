"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { Trash2, Plus, Minus, ArrowLeft, Loader2 } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";
import styles from "./cart.module.css";

export default function CartPage() {
  const { 
    cart, 
    getCartTotal, 
    fetchCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    isLoading
  } = useCartStore();

  useEffect(() => {
    fetchCart();
  }, []);

  const items = cart?.items || [];
  const subtotal = getCartTotal();
  // Mock tax and shipping for realism
  const shipping = items.length > 0 ? (subtotal > 100000 ? 0 : 500) : 0; 
  const grandTotal = subtotal + shipping;

  if (isLoading && !items.length) {
    return (
      <div className={styles.cartContainer} style={{ display: 'flex', justifyContent: 'center', padding: '5rem' }}>
        <Loader2 className="animate-spin" size={48} color="#2563eb" />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className={styles.cartContainer}>
        <h1 className={styles.pageTitle}>Shopping Cart</h1>
        <div style={{ textAlign: "center", padding: "4rem", background: "white", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
          <h2 style={{ color: "#0f172a", marginBottom: "1rem" }}>Your cart is empty</h2>
          <p style={{ color: "#64748b", marginBottom: "2rem" }}>Looks like you haven't added anything to your cart yet.</p>
          <Link href="/products" className={styles.checkoutBtn} style={{ display: "inline-block", width: "auto", padding: "1rem 2rem" }}>
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.cartContainer}>
      <h1 className={styles.pageTitle}>Shopping Cart</h1>
      
      <div className={styles.cartLayout}>
        <div>
          <div className={styles.cartItems}>
            <div className={styles.cartHeader}>
              <div>Product</div>
              <div>Price</div>
              <div>Quantity</div>
              <div>Subtotal</div>
            </div>

            {items.map((item) => {
              const product = item.product;
              const price = product.salePrice || product.price;
              const itemSubtotal = price * item.quantity;

              return (
                <div key={item.id} className={styles.cartItem}>
                  <div className={styles.productInfo}>
                    <Link href={`/product/${product.slug}`} className={styles.productImage}>
                      <img src={product.images[0]} alt={product.title} />
                    </Link>
                    <Link href={`/product/${product.slug}`} className={styles.productTitle}>
                      {product.title}
                    </Link>
                  </div>
                  
                  <div className={styles.price}>
                    ₹{price.toFixed(2)}
                  </div>
                  
                  <div className={styles.qtyControls}>
                    <button 
                      className={styles.qtyBtn} 
                      disabled={item.quantity <= 1 || isLoading}
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      <Minus size={14} />
                    </button>
                    <span className={styles.qtyValue}>{item.quantity}</span>
                    <button 
                      className={styles.qtyBtn}
                      disabled={isLoading}
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  
                  <div className={styles.subtotalCol}>
                    <span>₹{itemSubtotal.toFixed(2)}</span>
                    <button 
                      className={styles.removeBtn} 
                      onClick={() => removeFromCart(item.id)}
                      disabled={isLoading}
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className={styles.actionsRow}>
            <Link href="/products" className={styles.continueShoppingBtn}>
              <ArrowLeft size={18} /> Continue Shopping
            </Link>
            <button 
              className={styles.clearCartBtn}
              onClick={() => {
                if (confirm("Are you sure you want to clear your cart?")) {
                  clearCart();
                }
              }}
              disabled={isLoading}
            >
              <Trash2 size={18} /> Clear Cart
            </button>
          </div>
        </div>

        <div className={styles.cartSummary}>
          <h3 className={styles.summaryTitle}>Cart Totals</h3>
          
          <div className={styles.summaryRow}>
            <span>Subtotal</span>
            <span>₹{subtotal.toFixed(2)}</span>
          </div>
          
          <div className={styles.summaryRow}>
            <span>Shipping</span>
            <span>{shipping === 0 ? "Free" : `₹${shipping.toFixed(2)}`}</span>
          </div>

          {/* We will wire up coupon logic in the checkout or here later */}
          <div className={styles.couponSection}>
            <input type="text" placeholder="Coupon code" className={styles.couponInput} />
            <button className={styles.couponBtn}>Apply</button>
          </div>

          <div className={`${styles.summaryRow} ${styles.total}`}>
            <span>Total</span>
            <span style={{ color: "#2563eb" }}>₹{grandTotal.toFixed(2)}</span>
          </div>

          <Link href="/checkout" className={styles.checkoutBtn}>
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </div>
  );
}
