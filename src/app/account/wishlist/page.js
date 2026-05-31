import React from "react";
import prisma from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import Link from "next/link";
import { Trash2, ShoppingCart } from "lucide-react";

export const metadata = {
  title: 'My Wishlist | TechBite',
};

export default async function WishlistPage() {
  const session = await getSession();
  
  if (!session || !session.userId) {
    return <div>Please log in to view wishlist.</div>;
  }

  const wishlist = await prisma.wishlist.findUnique({
    where: { userId: session.userId },
    include: {
      products: {
        include: { product: true }
      }
    }
  });

  const products = wishlist?.products || [];

  return (
    <div>
      <div style={{ marginBottom: "2rem", paddingBottom: "1rem", borderBottom: "1px solid #f1f5f9" }}>
        <h1 style={{ fontSize: "1.5rem", color: "#0f172a", margin: 0 }}>My Wishlist</h1>
      </div>

      {products.length === 0 ? (
        <div style={{ padding: "3rem", textAlign: "center", background: "#f8fafc", borderRadius: "12px" }}>
          <p style={{ color: "#64748b", marginBottom: "1.5rem" }}>Your wishlist is currently empty.</p>
          <Link href="/products" style={{ display: "inline-block", padding: "0.75rem 1.5rem", background: "#2563eb", color: "white", borderRadius: "8px", textDecoration: "none", fontWeight: 600 }}>
            Discover Products
          </Link>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "1rem" }}>
          {products.map(({ product }) => (
            <div key={product.id} style={{ display: "flex", alignItems: "center", gap: "1.5rem", padding: "1.5rem", background: "#f8fafc", borderRadius: "12px" }}>
              <div style={{ width: "100px", height: "100px", flexShrink: 0, background: "white", borderRadius: "8px", padding: "0.5rem" }}>
                <img src={product.images[0]} alt={product.title} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
              </div>
              
              <div style={{ flex: 1 }}>
                <Link href={`/product/${product.slug}`} style={{ color: "#0f172a", textDecoration: "none", fontWeight: 600, fontSize: "1.125rem", display: "block", marginBottom: "0.5rem" }}>
                  {product.title}
                </Link>
                <div style={{ color: "#2563eb", fontWeight: 700, fontSize: "1.125rem" }}>
                  ₹{(product.salePrice || product.price).toFixed(2)}
                </div>
              </div>

              <div style={{ display: "flex", gap: "0.75rem", flexShrink: 0 }}>
                <button style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "40px", height: "40px", background: "white", border: "1px solid #cbd5e1", borderRadius: "8px", color: "#64748b", cursor: "pointer" }}>
                  <Trash2 size={18} />
                </button>
                <button style={{ display: "flex", alignItems: "center", gap: "0.5rem", padding: "0 1.25rem", background: "#2563eb", border: "none", borderRadius: "8px", color: "white", fontWeight: 600, cursor: "pointer" }}>
                  <ShoppingCart size={18} /> Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
