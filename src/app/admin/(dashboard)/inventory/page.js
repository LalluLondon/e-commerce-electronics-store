"use client";

import React, { useState, useEffect } from "react";
import { AlertTriangle, PackageX } from "lucide-react";
import styles from "../shared.module.css";

export default function InventoryPage() {
  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetchInventory();
  }, []);

  const fetchInventory = async () => {
    try {
      const res = await fetch("/api/admin/inventory");
      const data = await res.json();
      setInventory(data);
    } catch (error) {
      console.error("Failed to fetch inventory", error);
    } finally {
      setLoading(false);
    }
  };

  const filtered = inventory.filter((inv) => {
    const qty = inv.quantity;
    if (filter === "out") return qty === 0;
    if (filter === "low") return qty > 0 && qty <= inv.lowStockAlert;
    if (filter === "ok") return qty > inv.lowStockAlert;
    return true;
  });

  const outOfStock = inventory.filter((inv) => inv.quantity === 0).length;
  const lowStock = inventory.filter((inv) => inv.quantity > 0 && inv.quantity <= inv.lowStockAlert).length;

  const updateStock = async (id, value) => {
    // Update local state immediately for fast UI
    setInventory((prev) => prev.map((inv) =>
      inv.id === id ? { ...inv, quantity: parseInt(value) || 0 } : inv
    ));

    // Persist to DB
    try {
      await fetch(`/api/admin/inventory/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quantity: parseInt(value) || 0 }),
      });
    } catch (error) {
      console.error("Failed to update stock", error);
    }
  };

  if (loading) return <div>Loading inventory...</div>;

  return (
    <>
      {/* Alert Summary */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, marginBottom: 24 }}>
        <div style={{ background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 12, padding: 20, display: "flex", alignItems: "center", gap: 16 }}>
          <PackageX size={28} color="#dc2626" />
          <div>
            <div style={{ fontSize: 28, fontWeight: 800, color: "#dc2626" }}>{outOfStock}</div>
            <div style={{ fontSize: 13, color: "#991b1b" }}>Out of Stock</div>
          </div>
        </div>
        <div style={{ background: "#fffbeb", border: "1px solid #fde68a", borderRadius: 12, padding: 20, display: "flex", alignItems: "center", gap: 16 }}>
          <AlertTriangle size={28} color="#d97706" />
          <div>
            <div style={{ fontSize: 28, fontWeight: 800, color: "#d97706" }}>{lowStock}</div>
            <div style={{ fontSize: 13, color: "#92400e" }}>Low Stock</div>
          </div>
        </div>
        <div style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: 12, padding: 20, display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ fontSize: 28, fontWeight: 800, color: "#16a34a" }}>{inventory.length}</div>
          <div style={{ fontSize: 13, color: "#166534" }}>Total Tracking</div>
        </div>
      </div>

      <div className={styles.card}>
        <div className={styles.searchBar}>
          <select className={styles.filterSelect} value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All Products</option>
            <option value="out">Out of Stock</option>
            <option value="low">Low Stock</option>
            <option value="ok">In Stock</option>
          </select>
        </div>

        <table className={styles.table}>
          <thead>
            <tr>
              <th>Product</th>
              <th>SKU</th>
              <th>Current Stock</th>
              <th>Alert Threshold</th>
              <th>Status</th>
              <th>Update Stock</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((inv) => {
              const qty = inv.quantity;
              const alert = inv.lowStockAlert;
              const status = qty === 0 ? "out" : qty <= alert ? "low" : "ok";
              return (
                <tr key={inv.id}>
                  <td style={{ fontWeight: 600 }}>{inv.product?.title || "Unknown Product"}</td>
                  <td style={{ color: "#86868b", fontFamily: "monospace" }}>{inv.sku}</td>
                  <td>
                    <span style={{ fontWeight: 700, color: status === "out" ? "#dc2626" : status === "low" ? "#d97706" : "#16a34a" }}>
                      {qty}
                    </span>
                  </td>
                  <td>{alert}</td>
                  <td>
                    <span className={`${styles.badge} ${status === "out" ? styles.red : status === "low" ? styles.yellow : styles.green}`}>
                      {status === "out" ? "Out of Stock" : status === "low" ? "Low Stock" : "In Stock"}
                    </span>
                  </td>
                  <td>
                    <input
                      type="number" style={{ width: 80, padding: "6px 10px", border: "1px solid #d1d5db", borderRadius: 6, fontFamily: "inherit" }}
                      value={qty} onChange={(e) => updateStock(inv.id, e.target.value)}
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        <div className={styles.formActions}>
          <button className={styles.saveBtn} onClick={() => alert("Stock is auto-saved on change!")}>Save All Stock</button>
        </div>
      </div>
    </>
  );
}
