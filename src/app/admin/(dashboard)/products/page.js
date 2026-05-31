"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Plus, Pencil, Trash2, Copy, Eye, EyeOff } from "lucide-react";
import styles from "../shared.module.css";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await fetch("/api/admin/products");
      const data = await res.json();
      setProducts(data);
    } catch (error) {
      console.error("Failed to fetch products", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (confirm("Delete this product?")) {
      try {
        await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
        fetchProducts();
      } catch (error) {
        console.error("Failed to delete product", error);
        alert("Failed to delete product");
      }
    }
  };

  const togglePublish = async (product) => {
    try {
      await fetch(`/api/admin/products/${product.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...product, isPublished: !product.isPublished }),
      });
      fetchProducts();
    } catch (error) {
      console.error("Failed to update product status", error);
      alert("Failed to update product status");
    }
  };

  const filtered = products.filter((p) => {
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase());
    const matchCat = !categoryFilter || p.category?.name === categoryFilter;
    const matchStatus = !statusFilter ||
      (statusFilter === "published" && p.isPublished) ||
      (statusFilter === "draft" && !p.isPublished) ||
      (statusFilter === "featured" && p.isFeatured) ||
      (statusFilter === "sale" && p.salePrice);
    return matchSearch && matchCat && matchStatus;
  });

  if (loading) return <div>Loading products...</div>;

  return (
    <>
      <div className={styles.pageHeader}>
        <p className={styles.pageHeaderTitle}>{filtered.length} products found</p>
        <Link href="/admin/products/new" className={styles.addBtn}>
          <Plus size={18} /> Add Product
        </Link>
      </div>

      <div className={styles.card}>
        <div className={styles.searchBar}>
          <input
            className={styles.searchInput}
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select className={styles.filterSelect} value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
            <option value="">All Categories</option>
            {/* Ideally fetch categories for this dropdown, but hardcoding for now as in original */}
            <option value="Mobile Phones">Mobile Phones</option>
            <option value="Laptops">Laptops</option>
            <option value="Air Conditioners">Air Conditioners</option>
            <option value="Air Coolers">Air Coolers</option>
            <option value="Smart TVs">Smart TVs</option>
            <option value="Accessories">Accessories</option>
          </select>
          <select className={styles.filterSelect} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="">All Status</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
            <option value="featured">Featured</option>
            <option value="sale">On Sale</option>
          </select>
        </div>

        <table className={styles.table}>
          <thead>
            <tr>
              <th>Product</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((product) => (
              <tr key={product.id}>
                <td>
                  <div>
                    <div style={{ fontWeight: 600 }}>{product.title}</div>
                    <div style={{ fontSize: 12, color: "#86868b" }}>{product.brand?.name} • SKU: {product.inventory?.sku}</div>
                  </div>
                </td>
                <td>{product.category?.name}</td>
                <td>
                  {product.salePrice ? (
                    <div>
                      <span style={{ fontWeight: 700, color: "#dc2626" }}>${product.salePrice}</span>
                      <br />
                      <span style={{ fontSize: 12, textDecoration: "line-through", color: "#86868b" }}>${product.price}</span>
                    </div>
                  ) : (
                    <span style={{ fontWeight: 600 }}>${product.price}</span>
                  )}
                </td>
                <td>
                  <span className={`${styles.badge} ${product.inventory?.quantity === 0 ? styles.red : product.inventory?.quantity <= 10 ? styles.yellow : styles.green}`}>
                    {product.inventory?.quantity ?? 0}
                  </span>
                </td>
                <td>
                  <span className={`${styles.badge} ${product.isPublished ? styles.green : styles.gray}`}>
                    {product.isPublished ? "Published" : "Draft"}
                  </span>
                  {product.isFeatured && <span className={`${styles.badge} ${styles.blue}`} style={{ marginLeft: 4 }}>Featured</span>}
                </td>
                <td>
                  <div className={styles.actions}>
                    <Link href={`/admin/products/${product.id}`} className={styles.actionBtn} title="Edit">
                      <Pencil size={16} />
                    </Link>
                    <button className={styles.actionBtn} title={product.isPublished ? "Unpublish" : "Publish"} onClick={() => togglePublish(product)}>
                      {product.isPublished ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                    <button className={`${styles.actionBtn} ${styles.danger}`} title="Delete" onClick={() => handleDelete(product.id)}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

