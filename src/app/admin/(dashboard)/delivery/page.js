"use client";

import React, { useState, useEffect } from "react";
import { Truck } from "lucide-react";
import styles from "../shared.module.css";

const couriers = ["Shiprocket", "Delhivery", "Blue Dart"];

export default function DeliveryPage() {
  const [shippable, setShippable] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tracking, setTracking] = useState({});

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await fetch("/api/admin/delivery");
      const data = await res.json();
      setShippable(data);
    } catch (error) {
      console.error("Failed to fetch shippable orders", error);
    } finally {
      setLoading(false);
    }
  };

  const updateTrackingState = (orderId, field, value) => {
    setTracking((prev) => ({ ...prev, [orderId]: { ...prev[orderId], [field]: value } }));
  };

  const handleUpdate = async (orderId) => {
    const data = tracking[orderId];
    if (!data || !data.courier || !data.trackingNumber) {
      return alert("Please provide both Courier and Tracking Number.");
    }

    try {
      await fetch(`/api/admin/delivery/${orderId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      alert(`Tracking updated for order!`);
      fetchOrders();
    } catch (error) {
      console.error("Failed to update tracking", error);
      alert("Failed to update tracking");
    }
  };

  if (loading) return <div>Loading delivery data...</div>;

  return (
    <>
      <div className={styles.pageHeader}>
        <p className={styles.pageHeaderTitle}>Manage shipments and delivery tracking</p>
      </div>

      {/* Courier Integration Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, marginBottom: 32 }}>
        {couriers.map((c) => (
          <div key={c} className={styles.card} style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <Truck size={24} color="#3b82f6" />
            <div>
              <div style={{ fontWeight: 700 }}>{c}</div>
              <div style={{ fontSize: 12, color: "#86868b" }}>Integration Ready</div>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.card}>
        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>Orders Awaiting Shipment</h3>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Order #</th>
              <th>Customer</th>
              <th>Status</th>
              <th>Courier</th>
              <th>Tracking #</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {shippable.map((o) => (
              <tr key={o.id}>
                <td style={{ fontWeight: 700 }}>{o.orderNumber}</td>
                <td>{o.user?.name || "Guest"}</td>
                <td><span className={`${styles.badge} ${styles[o.status.toLowerCase()]}`}>{o.status}</span></td>
                <td>
                  <select
                    className={styles.filterSelect}
                    style={{ minWidth: 130 }}
                    value={tracking[o.id]?.courier || o.deliveryTracking?.courier || ""}
                    onChange={(e) => updateTrackingState(o.id, "courier", e.target.value)}
                  >
                    <option value="">Select Courier</option>
                    {couriers.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </td>
                <td>
                  <input
                    style={{ padding: "6px 10px", border: "1px solid #d1d5db", borderRadius: 6, fontFamily: "inherit", width: 160 }}
                    placeholder="Enter tracking #"
                    value={tracking[o.id]?.trackingNumber || o.deliveryTracking?.trackingNumber || ""}
                    onChange={(e) => updateTrackingState(o.id, "trackingNumber", e.target.value)}
                  />
                </td>
                <td>
                  <button className={styles.saveBtn} style={{ padding: "8px 16px", fontSize: 13 }} onClick={() => handleUpdate(o.id)}>
                    Update
                  </button>
                </td>
              </tr>
            ))}
            {shippable.length === 0 && (
              <tr><td colSpan="6" style={{ textAlign: "center", padding: "24px" }}>No orders await shipment.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
