"use client";

import React, { useState, useEffect } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import styles from "../shared.module.css";

export default function CouponsPage() {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    code: "", discountType: "PERCENTAGE", discount: "", minPurchase: "", expiryDate: "", isActive: true,
  });

  useEffect(() => {
    fetchCoupons();
  }, []);

  const fetchCoupons = async () => {
    try {
      const res = await fetch("/api/admin/coupons");
      const data = await res.json();
      setCoupons(data);
    } catch (error) {
      console.error("Failed to fetch coupons", error);
    } finally {
      setLoading(false);
    }
  };

  const openNew = () => {
    setForm({ code: "", discountType: "PERCENTAGE", discount: "", minPurchase: "", expiryDate: "", isActive: true });
    setEditingId(null);
    setShowModal(true);
  };

  const openEdit = (c) => {
    setForm({
      code: c.code,
      discountType: c.discountType,
      discount: c.discount,
      minPurchase: c.minPurchase || "",
      expiryDate: c.expiryDate ? new Date(c.expiryDate).toISOString().slice(0, 10) : "",
      isActive: c.isActive,
    });
    setEditingId(c.id);
    setShowModal(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await fetch(`/api/admin/coupons/${editingId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
      } else {
        await fetch("/api/admin/coupons", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
      }
      setShowModal(false);
      fetchCoupons();
    } catch (error) {
      console.error("Failed to save coupon", error);
      alert("Failed to save coupon");
    }
  };

  const handleDelete = async (id) => {
    if (confirm("Delete this coupon?")) {
      try {
        await fetch(`/api/admin/coupons/${id}`, { method: "DELETE" });
        fetchCoupons();
      } catch (error) {
        console.error("Failed to delete coupon", error);
      }
    }
  };

  if (loading) return <div>Loading coupons...</div>;

  return (
    <>
      <div className={styles.pageHeader}>
        <p className={styles.pageHeaderTitle}>{coupons.length} discount codes</p>
        <button onClick={openNew} className={styles.addBtn}><Plus size={18} /> Add Coupon</button>
      </div>

      <div className={styles.card}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Code</th>
              <th>Discount</th>
              <th>Min Purchase</th>
              <th>Expiry</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {coupons.map((c) => (
              <tr key={c.id}>
                <td style={{ fontWeight: 700, fontFamily: "monospace", fontSize: 16 }}>{c.code}</td>
                <td style={{ fontWeight: 600 }}>{c.discountType === "PERCENTAGE" ? `${c.discount}%` : `₹${c.discount}`}</td>
                <td>{c.minPurchase ? `₹${c.minPurchase}` : "—"}</td>
                <td style={{ color: "#86868b" }}>{c.expiryDate ? new Date(c.expiryDate).toLocaleDateString() : "Never"}</td>
                <td>
                  <span className={`${styles.badge} ${c.isActive ? styles.green : styles.gray}`}>
                    {c.isActive ? "Active" : "Disabled"}
                  </span>
                </td>
                <td>
                  <div className={styles.actions}>
                    <button className={styles.actionBtn} onClick={() => openEdit(c)}><Pencil size={16} /></button>
                    <button className={`${styles.actionBtn} ${styles.danger}`} onClick={() => handleDelete(c.id)}><Trash2 size={16} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className={styles.modalOverlay} onClick={() => setShowModal(false)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <h2>{editingId ? "Edit Coupon" : "Add Coupon"}</h2>
            <form onSubmit={handleSave}>
              <div className={styles.formGrid}>
                <div className={`${styles.formGroup} ${styles.full}`}>
                  <label>Coupon Code *</label>
                  <input value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase().replace(/\s/g, "") })} placeholder="e.g. SUMMER20" required />
                </div>
                <div className={styles.formGroup}>
                  <label>Discount Type</label>
                  <select value={form.discountType} onChange={(e) => setForm({ ...form, discountType: e.target.value })}>
                    <option value="PERCENTAGE">Percentage (%)</option>
                    <option value="FIXED">Fixed Amount (₹)</option>
                  </select>
                </div>
                <div className={styles.formGroup}>
                  <label>Discount Value *</label>
                  <input type="number" step="0.01" value={form.discount} onChange={(e) => setForm({ ...form, discount: e.target.value })} required />
                </div>
                <div className={styles.formGroup}>
                  <label>Minimum Purchase (₹)</label>
                  <input type="number" step="0.01" value={form.minPurchase} onChange={(e) => setForm({ ...form, minPurchase: e.target.value })} />
                </div>
                <div className={styles.formGroup}>
                  <label>Expiry Date</label>
                  <input type="date" value={form.expiryDate} onChange={(e) => setForm({ ...form, expiryDate: e.target.value })} />
                </div>
                <div className={`${styles.formGroup} ${styles.full}`}>
                  <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
                    <input type="checkbox" checked={form.isActive} onChange={(e) => setForm({ ...form, isActive: e.target.checked })} style={{ width: 16, height: 16 }} />
                    Active and ready to use
                  </label>
                </div>
              </div>
              <div className={styles.formActions}>
                <button type="submit" className={styles.saveBtn}>Save</button>
                <button type="button" className={styles.cancelBtn} onClick={() => setShowModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
