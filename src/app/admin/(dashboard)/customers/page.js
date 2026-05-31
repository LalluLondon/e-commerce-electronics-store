"use client";

import React, { useState, useEffect } from "react";
import styles from "../shared.module.css";

export default function CustomersPage() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      const res = await fetch("/api/admin/customers");
      const data = await res.json();
      setCustomers(data);
    } catch (error) {
      console.error("Failed to fetch customers", error);
    } finally {
      setLoading(false);
    }
  };

  const filtered = customers.filter((c) =>
    c.name?.toLowerCase().includes(search.toLowerCase()) || c.email?.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <div>Loading customers...</div>;

  return (
    <>
      <div className={styles.pageHeader}>
        <p className={styles.pageHeaderTitle}>{filtered.length} customers</p>
      </div>

      <div className={styles.card}>
        <div className={styles.searchBar}>
          <input className={styles.searchInput} placeholder="Search customers..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>

        <table className={styles.table}>
          <thead>
            <tr>
              <th>Customer</th>
              <th>Phone</th>
              <th>Orders</th>
              <th>Total Spent</th>
              <th>Status</th>
              <th>Joined</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((c) => (
              <tr key={c.id}>
                <td>
                  <div style={{ fontWeight: 600 }}>{c.name || "Guest"}</div>
                  <div style={{ fontSize: 12, color: "#86868b" }}>{c.email}</div>
                </td>
                <td style={{ fontSize: 13 }}>{c.phone || "—"}</td>
                <td>{c._count?.orders || 0}</td>
                <td style={{ fontWeight: 600 }}>${(c.totalSpent || 0).toLocaleString()}</td>
                <td>
                  <span className={`${styles.badge} ${c.isActive !== false ? styles.green : styles.red}`}>
                    {c.isActive !== false ? "Active" : "Inactive"}
                  </span>
                </td>
                <td style={{ fontSize: 13, color: "#86868b" }}>{new Date(c.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
