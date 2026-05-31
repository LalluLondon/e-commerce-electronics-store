"use client";

import React, { useState, useEffect } from "react";
import { Plus, Pencil, Trash2, Image as ImageIcon } from "lucide-react";
import styles from "../shared.module.css";

export default function BannersPage() {
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ title: "", subtitle: "", image: "", link: "", position: "hero", isActive: true });

  useEffect(() => {
    fetchBanners();
  }, []);

  const fetchBanners = async () => {
    try {
      const res = await fetch("/api/admin/banners");
      const data = await res.json();
      setBanners(data);
    } catch (error) {
      console.error("Failed to fetch banners", error);
    } finally {
      setLoading(false);
    }
  };

  const openNew = () => { setForm({ title: "", subtitle: "", image: "", link: "", position: "hero", isActive: true }); setEditingId(null); setShowModal(true); };

  const openEdit = (b) => {
    setForm({ title: b.title, subtitle: b.subtitle || "", image: b.image || "", link: b.link || "", position: b.position, isActive: b.isActive });
    setEditingId(b.id); setShowModal(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const dataToSave = { ...form, image: form.image || "/demo-banner.jpg" };
      if (editingId) {
        await fetch(`/api/admin/banners/${editingId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(dataToSave),
        });
      } else {
        await fetch("/api/admin/banners", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(dataToSave),
        });
      }
      setShowModal(false);
      fetchBanners();
    } catch (error) {
      console.error("Failed to save banner", error);
      alert("Failed to save banner");
    }
  };

  const handleDelete = async (id) => {
    if (confirm("Delete this banner?")) {
      try {
        await fetch(`/api/admin/banners/${id}`, { method: "DELETE" });
        fetchBanners();
      } catch (error) {
        console.error("Failed to delete banner", error);
      }
    }
  };

  if (loading) return <div>Loading banners...</div>;

  return (
    <>
      <div className={styles.pageHeader}>
        <p className={styles.pageHeaderTitle}>{banners.length} banners</p>
        <button onClick={openNew} className={styles.addBtn}><Plus size={18} /> Add Banner</button>
      </div>

      <div className={styles.card}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Image</th>
              <th>Details</th>
              <th>Position</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {banners.map((b) => (
              <tr key={b.id}>
                <td>
                  <div style={{ width: 80, height: 40, background: "#f3f4f6", borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
                    {b.image ? <img src={b.image} alt={b.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <ImageIcon size={20} color="#9ca3af" />}
                  </div>
                </td>
                <td>
                  <div style={{ fontWeight: 600 }}>{b.title}</div>
                  <div style={{ fontSize: 12, color: "#86868b" }}>{b.subtitle}</div>
                </td>
                <td style={{ textTransform: "capitalize" }}>{b.position.replace("-", " ")}</td>
                <td><span className={`${styles.badge} ${b.isActive ? styles.green : styles.gray}`}>{b.isActive ? "Active" : "Disabled"}</span></td>
                <td>
                  <div className={styles.actions}>
                    <button className={styles.actionBtn} onClick={() => openEdit(b)}><Pencil size={16} /></button>
                    <button className={`${styles.actionBtn} ${styles.danger}`} onClick={() => handleDelete(b.id)}><Trash2 size={16} /></button>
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
            <h2>{editingId ? "Edit Banner" : "Add Banner"}</h2>
            <form onSubmit={handleSave}>
              <div className={styles.formGrid}>
                <div className={`${styles.formGroup} ${styles.full}`}>
                  <label>Title *</label>
                  <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required placeholder="e.g. Summer Sale" />
                </div>
                <div className={`${styles.formGroup} ${styles.full}`}>
                  <label>Subtitle</label>
                  <input value={form.subtitle} onChange={(e) => setForm({ ...form, subtitle: e.target.value })} placeholder="e.g. Up to 50% off on all electronics" />
                </div>
                <div className={styles.formGroup}>
                  <label>Position</label>
                  <select value={form.position} onChange={(e) => setForm({ ...form, position: e.target.value })}>
                    <option value="hero">Hero Slider (Homepage)</option>
                    <option value="featured">Featured Section</option>
                    <option value="mid-page">Mid Page Banner</option>
                  </select>
                </div>
                <div className={styles.formGroup}>
                  <label>Link / URL</label>
                  <input value={form.link} onChange={(e) => setForm({ ...form, link: e.target.value })} placeholder="e.g. /category/mobile-phones" />
                </div>
                <div className={`${styles.formGroup} ${styles.full}`}>
                  <label>Image URL</label>
                  <input value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} placeholder="Leave empty for demo placeholder, or enter image URL" />
                </div>
                <div className={`${styles.formGroup} ${styles.full}`}>
                  <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
                    <input type="checkbox" checked={form.isActive} onChange={(e) => setForm({ ...form, isActive: e.target.checked })} style={{ width: 16, height: 16 }} />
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
