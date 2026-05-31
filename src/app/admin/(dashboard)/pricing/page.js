"use client";

import React, { useState, useEffect } from "react";
import { Save, Zap } from "lucide-react";
import styles from "../shared.module.css";

export default function PricingPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [flashModal, setFlashModal] = useState(false);
  const [flashForm, setFlashForm] = useState({ discount: 20, startDate: "", endDate: "", selectedIds: [] });
  // Keep track of modified products to only save those
  const [modifiedProducts, setModifiedProducts] = useState(new Set());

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

  const updatePrice = (id, field, value) => {
    setProducts((prev) => prev.map((p) => p.id === id ? { ...p, [field]: value === "" ? null : parseFloat(value) } : p));
    setModifiedProducts(new Set([...modifiedProducts, id]));
  };

  const saveAllPrices = async () => {
    const toSave = products.filter(p => modifiedProducts.has(p.id));
    if (toSave.length === 0) return alert("No changes to save");

    try {
      for (const p of toSave) {
        await fetch(`/api/admin/products/${p.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(p),
        });
      }
      setModifiedProducts(new Set());
      alert("All prices saved successfully!");
    } catch (error) {
      console.error("Failed to save prices", error);
      alert("Error saving prices");
    }
  };

  const toggleFlashSelect = (id) => {
    setFlashForm((prev) => ({
      ...prev,
      selectedIds: prev.selectedIds.includes(id)
        ? prev.selectedIds.filter((x) => x !== id)
        : [...prev.selectedIds, id],
    }));
  };

  const applyFlashSale = async (e) => {
    e.preventDefault();
    try {
      const updatedProducts = products.map((p) => {
        if (flashForm.selectedIds.includes(p.id)) {
          const salePrice = p.price * (1 - flashForm.discount / 100);
          return { ...p, salePrice: parseFloat(salePrice.toFixed(2)), saleStart: flashForm.startDate, saleEnd: flashForm.endDate };
        }
        return p;
      });
      
      setProducts(updatedProducts);
      
      const toSave = updatedProducts.filter(p => flashForm.selectedIds.includes(p.id));
      for (const p of toSave) {
        await fetch(`/api/admin/products/${p.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(p),
        });
      }
      
      setFlashModal(false);
      alert("Flash sale applied and saved!");
    } catch (error) {
       console.error("Failed to apply flash sale", error);
       alert("Error applying flash sale");
    }
  };

  if (loading) return <div>Loading pricing data...</div>;

  return (
    <>
      <div className={styles.pageHeader}>
        <p className={styles.pageHeaderTitle}>Manage prices, sales, and flash deals</p>
        <button onClick={() => setFlashModal(true)} className={styles.addBtn} style={{ background: "#dc2626" }}>
          <Zap size={18} /> Create Flash Sale
        </button>
      </div>

      <div className={styles.card}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Product</th>
              <th>Regular Price</th>
              <th>Sale Price</th>
              <th>Sale Start</th>
              <th>Sale End</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td style={{ fontWeight: 600 }}>{p.title}</td>
                <td>
                  <input
                    type="number" step="0.01" style={{ width: 100, padding: "6px 10px", border: "1px solid #d1d5db", borderRadius: 6, fontFamily: "inherit" }}
                    value={p.price || ""} onChange={(e) => updatePrice(p.id, "price", e.target.value)}
                  />
                </td>
                <td>
                  <input
                    type="number" step="0.01" style={{ width: 100, padding: "6px 10px", border: "1px solid #d1d5db", borderRadius: 6, fontFamily: "inherit" }}
                    value={p.salePrice || ""} onChange={(e) => updatePrice(p.id, "salePrice", e.target.value)}
                    placeholder="—"
                  />
                </td>
                <td style={{ fontSize: 12, color: "#86868b" }}>{p.saleStart ? new Date(p.saleStart).toLocaleDateString() : "—"}</td>
                <td style={{ fontSize: 12, color: "#86868b" }}>{p.saleEnd ? new Date(p.saleEnd).toLocaleDateString() : "—"}</td>
                <td>
                  {p.salePrice ? (
                    <span className={`${styles.badge} ${styles.red}`}>On Sale ({Math.round((1 - p.salePrice / p.price) * 100)}% off)</span>
                  ) : (
                    <span className={`${styles.badge} ${styles.gray}`}>Regular</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className={styles.formActions}>
          <button className={styles.saveBtn} onClick={saveAllPrices} disabled={modifiedProducts.size === 0}>
            <Save size={16} style={{ marginRight: 6 }} /> Save {modifiedProducts.size > 0 ? `${modifiedProducts.size} ` : ""}Prices
          </button>
        </div>
      </div>

      {flashModal && (
        <div className={styles.modalOverlay} onClick={() => setFlashModal(false)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <h2>Create Flash Sale</h2>
            <form onSubmit={applyFlashSale}>
              <div className={styles.formGrid}>
                <div className={styles.formGroup}>
                  <label>Discount (%)</label>
                  <input type="number" value={flashForm.discount} onChange={(e) => setFlashForm({ ...flashForm, discount: e.target.value })} required />
                </div>
                <div className={styles.formGroup}>
                  <label>Start Date</label>
                  <input type="datetime-local" value={flashForm.startDate} onChange={(e) => setFlashForm({ ...flashForm, startDate: e.target.value })} required />
                </div>
                <div className={styles.formGroup}>
                  <label>End Date</label>
                  <input type="datetime-local" value={flashForm.endDate} onChange={(e) => setFlashForm({ ...flashForm, endDate: e.target.value })} required />
                </div>
                <div className={`${styles.formGroup} ${styles.full}`}>
                  <label>Select Products</label>
                  <div style={{ maxHeight: 200, overflowY: "auto", border: "1px solid #d1d5db", borderRadius: 8, padding: 12 }}>
                    {products.map((p) => (
                      <label key={p.id} style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 0", fontSize: 14, cursor: "pointer" }}>
                        <input type="checkbox" checked={flashForm.selectedIds.includes(p.id)} onChange={() => toggleFlashSelect(p.id)} />
                        {p.title} — ₹{p.price}
                      </label>
                    ))}
                  </div>
                </div>
              </div>
              <div className={styles.formActions}>
                <button type="submit" className={styles.saveBtn} style={{ background: "#dc2626" }}>Apply Flash Sale</button>
                <button type="button" className={styles.cancelBtn} onClick={() => setFlashModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
