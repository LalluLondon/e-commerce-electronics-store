"use client";

import React, { useState, useEffect } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import styles from "../shared.module.css";

export default function ComparisonsPage() {
  const [comparisons, setComparisons] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ title: "", slug: "", productAId: "", productBId: "", content: "", isPublished: true });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [compRes, prodRes] = await Promise.all([
        fetch("/api/admin/comparisons"),
        fetch("/api/admin/products")
      ]);
      setComparisons(await compRes.json());
      setProducts(await prodRes.json());
    } catch (error) {
      console.error("Failed to fetch comparisons/products", error);
    } finally {
      setLoading(false);
    }
  };

  const openNew = () => { setForm({ title: "", slug: "", productAId: "", productBId: "", content: "", isPublished: true }); setEditingId(null); setShowModal(true); };

  const openEdit = (c) => {
    setForm({
      title: c.title, slug: c.slug, productAId: c.productAId, productBId: c.productBId, content: c.content || "", isPublished: c.isPublished
    });
    setEditingId(c.id); setShowModal(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await fetch(`/api/admin/comparisons/${editingId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
      } else {
        await fetch("/api/admin/comparisons", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
      }
      setShowModal(false);
      fetchData();
    } catch (error) {
      console.error("Failed to save comparison", error);
      alert("Failed to save comparison");
    }
  };

  const handleDelete = async (id) => {
    if (confirm("Delete this comparison?")) {
      try {
        await fetch(`/api/admin/comparisons/${id}`, { method: "DELETE" });
        fetchData();
      } catch (error) {
        console.error("Failed to delete comparison", error);
      }
    }
  };

  if (loading) return <div>Loading comparisons...</div>;

  return (
    <>
      <div className={styles.pageHeader}>
        <p className={styles.pageHeaderTitle}>{comparisons.length} comparisons</p>
        <button onClick={openNew} className={styles.addBtn}><Plus size={18} /> Add Comparison</button>
      </div>

      <div className={styles.card}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Title</th>
              <th>Product A</th>
              <th>Product B</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {comparisons.map((c) => (
              <tr key={c.id}>
                <td style={{ fontWeight: 600 }}>{c.title}</td>
                <td>{c.productA?.title || "Unknown"}</td>
                <td>{c.productB?.title || "Unknown"}</td>
                <td><span className={`${styles.badge} ${c.isPublished ? styles.green : styles.gray}`}>{c.isPublished ? "Published" : "Draft"}</span></td>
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
            <h2>{editingId ? "Edit Comparison" : "Add Comparison"}</h2>
            <form onSubmit={handleSave}>
              <div className={styles.formGrid}>
                <div className={`${styles.formGroup} ${styles.full}`}>
                  <label>Title *</label>
                  <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value, slug: e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, "-") })} required placeholder="e.g. iPhone 15 Pro vs Samsung Galaxy S24 Ultra" />
                </div>
                <div className={styles.formGroup}>
                  <label>Product A *</label>
                  <select value={form.productAId} onChange={(e) => setForm({ ...form, productAId: e.target.value })} required>
                    <option value="">Select Product</option>
                    {products.map((p) => <option key={p.id} value={p.id}>{p.title}</option>)}
                  </select>
                </div>
                <div className={styles.formGroup}>
                  <label>Product B *</label>
                  <select value={form.productBId} onChange={(e) => setForm({ ...form, productBId: e.target.value })} required>
                    <option value="">Select Product</option>
                    {products.map((p) => <option key={p.id} value={p.id}>{p.title}</option>)}
                  </select>
                </div>
                <div className={`${styles.formGroup} ${styles.full}`}>
                  <label>Comparison Content</label>
                  <textarea value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} placeholder="Write your comparison analysis..." />
                </div>
                <div className={`${styles.formGroup} ${styles.full}`}>
                  <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
                    <input type="checkbox" checked={form.isPublished} onChange={(e) => setForm({ ...form, isPublished: e.target.checked })} style={{ width: 16, height: 16 }} />
                    Publish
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
