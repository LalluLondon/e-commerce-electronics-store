"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Eye } from "lucide-react";
import styles from "../shared.module.css";

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await fetch("/api/admin/orders");
      const data = await res.json();
      setOrders(data);
    } catch (error) {
      console.error("Failed to fetch orders", error);
    } finally {
      setLoading(false);
    }
  };

  const filtered = orders.filter((o) => {
    const matchStatus = !statusFilter || o.status === statusFilter;
    const matchSearch = !search || o.orderNumber.toLowerCase().includes(search.toLowerCase()) || o.user?.name?.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  if (loading) return <div>Loading orders...</div>;

  return (
    <>
      <div className={styles.pageHeader}>
        <p className={styles.pageHeaderTitle}>{filtered.length} orders</p>
      </div>

      <div className={styles.card}>
        <div className={styles.searchBar}>
          <input className={styles.searchInput} placeholder="Search by order # or customer..." value={search} onChange={(e) => setSearch(e.target.value)} />
          <select className={styles.filterSelect} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="">All Statuses</option>
            <option value="PENDING">Pending</option>
            <option value="CONFIRMED">Confirmed</option>
            <option value="PROCESSING">Processing</option>
            <option value="SHIPPED">Shipped</option>
            <option value="DELIVERED">Delivered</option>
            <option value="CANCELLED">Cancelled</option>
            <option value="REFUNDED">Refunded</option>
          </select>
        </div>

        <table className={styles.table}>
          <thead>
            <tr>
              <th>Order #</th>
              <th>Customer</th>
              <th>Items</th>
              <th>Total</th>
              <th>Status</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((order) => (
              <tr key={order.id}>
                <td style={{ fontWeight: 700 }}>{order.orderNumber}</td>
                <td>
                  <div>{order.user?.name || "Guest"}</div>
                  <div style={{ fontSize: 12, color: "#86868b" }}>{order.user?.email || ""}</div>
                </td>
                <td>{order.orderItems?.length || 0} item(s)</td>
                <td style={{ fontWeight: 600 }}>${order.totalAmount.toLocaleString()}</td>
                <td>
                  <span className={`${styles.badge} ${styles[order.status.toLowerCase()]}`}>
                    {order.status}
                  </span>
                </td>
                <td style={{ fontSize: 13, color: "#86868b" }}>{new Date(order.createdAt).toLocaleDateString()}</td>
                <td>
                  <Link href={`/admin/orders/${order.id}`} className={styles.actionBtn}><Eye size={16} /></Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
