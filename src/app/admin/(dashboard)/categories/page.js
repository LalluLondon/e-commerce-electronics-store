"use client";

import React, { useState, useEffect } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import styles from "../shared.module.css";

export default function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ name: "", slug: "", description: "" });

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await fetch("/api/admin/categories");
      const data = await res.json();
      setCategories(data);
    } catch (error) {
      console.error("Failed to fetch categories", error);
    } finally {
      setLoading(false);
    }
  };

  const openNew = () => { setForm({ name: "", slug: "", description: "" }); setEditingId(null); setShowModal(true); };
  const openEdit = (cat) => { setForm({ name: cat.name, slug: cat.slug, description: cat.description || "" }); setEditingId(cat.id); setShowModal(true); };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await fetch(`/api/admin/categories/${editingId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
      } else {
        await fetch("/api/admin/categories", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
      }
      setShowModal(false);
      fetchCategories();
    } catch (error) {
      console.error("Failed to save category", error);
      alert("Failed to save category");
    }
  };

  const handleDelete = async (id) => {
    if (confirm("Delete this category?")) {
      try {
        await fetch(`/api/admin/categories/${id}`, { method: "DELETE" });
        fetchCategories();
      } catch (error) {
        console.error("Failed to delete category", error);
        alert("Failed to delete category");
      }
    }
  };

  if (loading) return <div>Loading categories...</div>;

  return (
    <>
      <div className={styles.pageHeader}>
        <p className={styles.pageHeaderTitle}>{categories.length} categories</p>
        <button onClick={openNew} className={styles.addBtn}><Plus size={18} /> Add Category</button>
      </div>

      <div className={styles.card}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Slug</th>
              <th>Products</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((cat) => (
              <tr key={cat.id}>
                <td style={{ fontWeight: 600 }}>{cat.name}</td>
                <td style={{ color: "#86868b" }}>{cat.slug}</td>
                <td>{cat._count?.products ?? 0}</td>
                <td>
                  <div className={styles.actions}>
                    <button className={styles.actionBtn} onClick={() => openEdit(cat)}><Pencil size={16} /></button>
                    <button className={`${styles.actionBtn} ${styles.danger}`} onClick={() => handleDelete(cat.id)}><Trash2 size={16} /></button>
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
            <h2>{editingId ? "Edit Category" : "Add Category"}</h2>
            <form onSubmit={handleSave}>
              <div className={styles.formGrid}>
                <div className={styles.formGroup}>
                  <label>Name *</label>
                  <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value, slug: e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, "-") })} required />
                </div>
                <div className={styles.formGroup}>
                  <label>Slug</label>
                  <input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} />
                </div>
                <div className={`${styles.formGroup} ${styles.full}`}>
                  <label>Description</label>
                  <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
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

