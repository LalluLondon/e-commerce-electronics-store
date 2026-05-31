"use client";

import React, { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { Upload } from "lucide-react";
import styles from "../../shared.module.css";

export default function ProductFormPage() {
  const router = useRouter();
  const params = useParams();
  const isNew = params.id === "new";

  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    title: "", slug: "", description: "", price: "", salePrice: "",
    saleStart: "", saleEnd: "", categoryId: "", brandId: "",
    warranty: "", deliveryInfo: "", isFeatured: false, isNewArrival: false,
    isBestSeller: false, isPublished: true, sku: "", stockQuantity: "",
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [catRes, brandRes] = await Promise.all([
          fetch("/api/admin/categories"),
          fetch("/api/admin/brands")
        ]);
        setCategories(await catRes.json());
        setBrands(await brandRes.json());

        if (!isNew) {
          const productRes = await fetch(`/api/admin/products/${params.id}`);
          if (productRes.ok) {
            const data = await productRes.json();
            setForm({
              ...data,
              price: data.price || "",
              salePrice: data.salePrice || "",
              saleStart: data.saleStart ? data.saleStart.substring(0, 16) : "",
              saleEnd: data.saleEnd ? data.saleEnd.substring(0, 16) : "",
              sku: data.inventory?.sku || "",
              stockQuantity: data.inventory?.quantity ?? "",
              categoryId: data.categoryId || "",
              brandId: data.brandId || ""
            });
          }
        }
      } catch (error) {
        console.error("Failed to fetch data", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [isNew, params.id]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const generateSlug = () => {
    if (!form.slug) {
      setForm((prev) => ({ ...prev, slug: prev.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "") }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const method = isNew ? "POST" : "PUT";
      const url = isNew ? "/api/admin/products" : `/api/admin/products/${params.id}`;

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Failed to save product");

      router.push("/admin/products");
    } catch (error) {
      console.error("Failed to save product", error);
      alert("Failed to save product");
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className={styles.card}>
      <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 24 }}>
        {isNew ? "Add New Product" : "Edit Product"}
      </h2>

      <form onSubmit={handleSubmit}>
        <div className={styles.formGrid}>
          <div className={styles.formGroup}>
            <label>Product Name *</label>
            <input name="title" value={form.title} onChange={handleChange} onBlur={generateSlug} placeholder="e.g. iPhone 15 Pro Max" required />
          </div>
          <div className={styles.formGroup}>
            <label>Slug</label>
            <input name="slug" value={form.slug} onChange={handleChange} placeholder="auto-generated" />
          </div>
          <div className={styles.formGroup}>
            <label>Category *</label>
            <select name="categoryId" value={form.categoryId} onChange={handleChange} required>
              <option value="">Select Category</option>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div className={styles.formGroup}>
            <label>Brand *</label>
            <select name="brandId" value={form.brandId} onChange={handleChange} required>
              <option value="">Select Brand</option>
              {brands.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
            </select>
          </div>
          <div className={`${styles.formGroup} ${styles.full}`}>
            <label>Description *</label>
            <textarea name="description" value={form.description} onChange={handleChange} placeholder="Product description..." required />
          </div>
          <div className={styles.formGroup}>
            <label>Price (₹) *</label>
            <input name="price" type="number" step="0.01" value={form.price} onChange={handleChange} placeholder="0.00" required />
          </div>
          <div className={styles.formGroup}>
            <label>Sale Price (₹)</label>
            <input name="salePrice" type="number" step="0.01" value={form.salePrice} onChange={handleChange} placeholder="Leave empty if no sale" />
          </div>
          <div className={styles.formGroup}>
            <label>Sale Start Date</label>
            <input name="saleStart" type="datetime-local" value={form.saleStart} onChange={handleChange} />
          </div>
          <div className={styles.formGroup}>
            <label>Sale End Date</label>
            <input name="saleEnd" type="datetime-local" value={form.saleEnd} onChange={handleChange} />
          </div>
          <div className={styles.formGroup}>
            <label>SKU *</label>
            <input name="sku" value={form.sku} onChange={handleChange} placeholder="e.g. APL-IP15PM-256" required />
          </div>
          <div className={styles.formGroup}>
            <label>Stock Quantity *</label>
            <input name="stockQuantity" type="number" value={form.stockQuantity} onChange={handleChange} placeholder="0" required />
          </div>
          <div className={`${styles.formGroup} ${styles.full}`}>
            <label>Warranty Information</label>
            <input name="warranty" value={form.warranty} onChange={handleChange} placeholder="e.g. 1 Year Manufacturer Warranty" />
          </div>
          <div className={`${styles.formGroup} ${styles.full}`}>
            <label>Delivery Information</label>
            <input name="deliveryInfo" value={form.deliveryInfo} onChange={handleChange} placeholder="e.g. Free delivery in 2-3 days" />
          </div>

          {/* Image Upload Section */}
          <div className={`${styles.formGroup} ${styles.full}`}>
            <label>Product Images</label>
            <div style={{ border: "2px dashed #d1d5db", borderRadius: 12, padding: 32, textAlign: "center", color: "#86868b", cursor: "pointer" }}>
              <Upload size={32} style={{ margin: "0 auto 12px" }} />
              <p style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>Click to upload or drag and drop</p>
              <p style={{ fontSize: 12 }}>PNG, JPG, WEBP up to 5MB (Cloudinary ready)</p>
            </div>
          </div>

          {/* Toggles */}
          <div className={`${styles.formGroup} ${styles.full}`}>
            <label style={{ marginBottom: 12 }}>Product Flags</label>
            <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
              {[
                { key: "isFeatured", label: "Featured Product" },
                { key: "isNewArrival", label: "New Arrival" },
                { key: "isBestSeller", label: "Best Seller" },
                { key: "isPublished", label: "Published" },
              ].map(({ key, label }) => (
                <label key={key} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14, cursor: "pointer" }}>
                  <input type="checkbox" name={key} checked={form[key] || false} onChange={handleChange} style={{ width: 18, height: 18 }} />
                  {label}
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.formActions}>
          <button type="submit" className={styles.saveBtn}>
            {isNew ? "Create Product" : "Save Changes"}
          </button>
          <button type="button" className={styles.cancelBtn} onClick={() => router.push("/admin/products")}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
