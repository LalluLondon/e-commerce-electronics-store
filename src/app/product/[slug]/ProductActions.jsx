"use client";

import React, { useState } from "react";
import { ShoppingCart, Zap, Loader2 } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";
import styles from "./productDetail.module.css";
import { useRouter } from "next/navigation";

export default function ProductActions({ productId, inStock }) {
  const [adding, setAdding] = useState(false);
  const { addToCart } = useCartStore();
  const router = useRouter();

  const handleAddToCart = async () => {
    setAdding(true);
    await addToCart(productId, 1);
    setAdding(false);
  };

  const handleBuyNow = async () => {
    setAdding(true);
    const res = await addToCart(productId, 1);
    setAdding(false);
    if (res.success) {
      router.push("/checkout");
    }
  };

  return (
    <div className={styles.rowActions}>
      <button 
        className={styles.addToCart} 
        disabled={!inStock || adding}
        onClick={handleAddToCart}
      >
        {adding ? <Loader2 size={18} className="animate-spin" /> : <ShoppingCart size={18} />} 
        Add to Cart
      </button>
      <button 
        className={styles.buyNow} 
        disabled={!inStock || adding}
        onClick={handleBuyNow}
      >
        <Zap size={18} /> Buy Now
      </button>
    </div>
  );
}
