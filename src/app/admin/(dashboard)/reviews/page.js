"use client";

import React, { useState, useEffect } from "react";
import { Star, CheckCircle, XCircle, Trash2 } from "lucide-react";
import styles from "../shared.module.css";

export default function ReviewsPage() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      const res = await fetch("/api/admin/reviews");
      const data = await res.json();
      setReviews(data);
    } catch (error) {
      console.error("Failed to fetch reviews", error);
    } finally {
      setLoading(false);
    }
  };

  const toggleApproval = async (review) => {
    try {
      await fetch(`/api/admin/reviews/${review.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isApproved: !review.isApproved }),
      });
      fetchReviews();
    } catch (error) {
      console.error("Failed to update review status", error);
    }
  };

  const handleDelete = async (id) => {
    if (confirm("Delete this review permanently?")) {
      try {
        await fetch(`/api/admin/reviews/${id}`, { method: "DELETE" });
        fetchReviews();
      } catch (error) {
        console.error("Failed to delete review", error);
      }
    }
  };

  const filtered = reviews.filter((r) => {
    if (filter === "pending") return !r.isApproved;
    if (filter === "approved") return r.isApproved;
    return true;
  });

  if (loading) return <div>Loading reviews...</div>;

  return (
    <>
      <div className={styles.pageHeader}>
        <p className={styles.pageHeaderTitle}>{filtered.length} reviews</p>
      </div>

      <div className={styles.card}>
        <div className={styles.searchBar}>
          <select className={styles.filterSelect} value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All Reviews</option>
            <option value="pending">Pending Approval</option>
            <option value="approved">Approved</option>
          </select>
        </div>

        <table className={styles.table}>
          <thead>
            <tr>
              <th>Product</th>
              <th>Customer</th>
              <th>Rating</th>
              <th>Review</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((r) => (
              <tr key={r.id}>
                <td style={{ fontWeight: 600 }}>{r.product?.title || "Unknown Product"}</td>
                <td>
                  <div>{r.user?.name || "Guest"}</div>
                  <div style={{ fontSize: 12, color: "#86868b" }}>{r.user?.email || ""}</div>
                </td>
                <td>
                  <div style={{ display: "flex", alignItems: "center", color: "#eab308" }}>
                    {r.rating} <Star size={14} fill="currentColor" style={{ marginLeft: 4 }} />
                  </div>
                </td>
                <td style={{ maxWidth: 300 }}>
                  <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 4 }}>{r.title || ""}</div>
                  <div style={{ fontSize: 13, color: "#86868b", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    {r.comment}
                  </div>
                </td>
                <td>
                  <span className={`${styles.badge} ${r.isApproved ? styles.green : styles.yellow}`}>
                    {r.isApproved ? "Approved" : "Pending"}
                  </span>
                </td>
                <td>
                  <div className={styles.actions}>
                    <button className={styles.actionBtn} onClick={() => toggleApproval(r)} title={r.isApproved ? "Revoke Approval" : "Approve"}>
                      {r.isApproved ? <XCircle size={16} color="#dc2626" /> : <CheckCircle size={16} color="#16a34a" />}
                    </button>
                    <button className={`${styles.actionBtn} ${styles.danger}`} onClick={() => handleDelete(r.id)} title="Delete">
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
