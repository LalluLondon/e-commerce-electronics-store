"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { X, ShoppingBag, Trash2, Plus, Minus, Loader2 } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";
import styles from "./MiniCart.module.css";

export default function MiniCart() {
  const { 
    cart, 
    isMiniCartOpen, 
    closeMiniCart, 
    getCartTotal, 
    getCartCount,
    fetchCart,
    updateQuantity,
    removeFromCart,
    isLoading
  } = useCartStore();

  useEffect(() => {
    fetchCart();
  }, []);

  const items = cart?.items || [];
  const total = getCartTotal();

  if (!isMiniCartOpen && !items.length && !isLoading) return null; // keep mounted but hidden if needed

  return (
    <>
      <div 
        className={`${styles.overlay} ${isMiniCartOpen ? styles.overlayOpen : ""}`} 
        onClick={closeMiniCart}
      />
      <div className={`${styles.miniCart} ${isMiniCartOpen ? styles.miniCartOpen : ""}`}>
        
        <div className={styles.header}>
          <h2>Shopping Cart ({getCartCount()})</h2>
          <button className={styles.closeBtn} onClick={closeMiniCart}>
            <X size={24} />
          </button>
        </div>

        <div className={styles.itemsContainer}>
          {isLoading && !items.length ? (
            <div className={styles.emptyState}>
              <Loader2 className="animate-spin" size={32} />
              <p>Loading cart...</p>
            </div>
          ) : items.length === 0 ? (
            <div className={styles.emptyState}>
              <ShoppingBag size={48} color="#cbd5e1" />
              <p>Your cart is empty.</p>
              <Link href="/products" className={styles.shopBtn} onClick={closeMiniCart}>
                Return To Shop
              </Link>
            </div>
          ) : (
            items.map((item) => {
              const product = item.product;
              const price = product.salePrice || product.price;
              
              return (
                <div key={item.id} className={styles.item}>
                  <Link href={`/product/${product.slug}`} className={styles.itemImage} onClick={closeMiniCart}>
                    <img src={product.images[0]} alt={product.title} />
                  </Link>
                  
                  <div className={styles.itemDetails}>
                    <Link href={`/product/${product.slug}`} className={styles.itemTitle} onClick={closeMiniCart}>
                      {product.title}
                    </Link>
                    <div className={styles.itemPrice}>
                      {item.quantity} x ₹{price.toFixed(2)}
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
                  </div>

                  <button 
                    className={styles.removeBtn} 
                    onClick={() => removeFromCart(item.id)}
                    disabled={isLoading}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              );
            })
          )}
        </div>

        {items.length > 0 && (
          <div className={styles.footer}>
            <div className={styles.subtotal}>
              <span>Subtotal:</span>
              <span style={{ color: "#2563eb" }}>₹{total.toFixed(2)}</span>
            </div>
            
            <Link href="/checkout" className={styles.checkoutBtn} onClick={closeMiniCart}>
              Checkout
            </Link>
            <Link href="/cart" className={styles.viewCartBtn} onClick={closeMiniCart}>
              View Cart
            </Link>
          </div>
        )}

      </div>
    </>
  );
}
