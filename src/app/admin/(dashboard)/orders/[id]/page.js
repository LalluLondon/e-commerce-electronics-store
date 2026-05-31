"use client";

import React, { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import styles from "../../shared.module.css";

export default function OrderDetailPage() {
  const router = useRouter();
  const params = useParams();
  const [order, setOrder] = useState(null);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrder();
  }, []);

  const fetchOrder = async () => {
    try {
      const res = await fetch(`/api/admin/orders/${params.id}`);
      if (!res.ok) throw new Error("Order not found");
      const data = await res.json();
      setOrder(data);
      setStatus(data.status);
    } catch (error) {
      console.error("Failed to fetch order", error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async () => {
    try {
      await fetch(`/api/admin/orders/${params.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      alert(`Order status updated to ${status}!`);
      fetchOrder();
    } catch (error) {
      console.error("Failed to update status", error);
      alert("Failed to update status");
    }
  };

  if (loading || !order) return <div>Loading order...</div>;

  return (
    <>
      <button className={styles.cancelBtn} onClick={() => router.push("/admin/orders")} style={{ marginBottom: 24 }}>
        ← Back to Orders
      </button>

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 24 }}>
        {/* Order Info */}
        <div className={styles.card}>
          <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 20 }}>Order {order.orderNumber}</h2>

          <table className={styles.table}>
            <thead>
              <tr>
                <th>Product</th>
                <th>Qty</th>
                <th>Price</th>
              </tr>
            </thead>
            <tbody>
              {order.orderItems?.map((item, i) => (
                <tr key={i}>
                  <td style={{ fontWeight: 600 }}>{item.product?.title || "Unknown"}</td>
                  <td>{item.quantity}</td>
                  <td>${item.price}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div style={{ textAlign: "right", marginTop: 16, fontSize: 18, fontWeight: 700 }}>
            Total: ${order.totalAmount.toLocaleString()}
          </div>
        </div>

        {/* Sidebar */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div className={styles.card}>
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16 }}>Customer</h3>
            <p style={{ fontWeight: 600 }}>{order.user?.name || "Guest"}</p>
            <p style={{ fontSize: 13, color: "#86868b" }}>{order.user?.email || ""}</p>
          </div>

          <div className={styles.card}>
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16 }}>Shipping Address</h3>
            <p style={{ fontSize: 14, lineHeight: 1.6 }}>
              {order.shippingAddress?.street}<br />
              {order.shippingAddress?.city}, {order.shippingAddress?.state}<br />
              {order.shippingAddress?.zipCode}
            </p>
          </div>

          <div className={styles.card}>
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16 }}>Update Status</h3>
            <select className={styles.filterSelect} value={status} onChange={(e) => setStatus(e.target.value)} style={{ width: "100%", marginBottom: 12 }}>
              <option value="PENDING">Pending</option>
              <option value="CONFIRMED">Confirmed</option>
              <option value="PROCESSING">Processing</option>
              <option value="SHIPPED">Shipped</option>
              <option value="DELIVERED">Delivered</option>
              <option value="CANCELLED">Cancelled</option>
              <option value="REFUNDED">Refunded</option>
            </select>
            <button onClick={handleUpdateStatus} className={styles.saveBtn} style={{ width: "100%" }}>Update Status</button>
          </div>

          {order.deliveryTracking && (
            <div className={styles.card}>
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16 }}>Tracking</h3>
              <p style={{ fontSize: 14 }}><strong>Courier:</strong> {order.deliveryTracking.courier}</p>
              <p style={{ fontSize: 14 }}><strong>Tracking #:</strong> {order.deliveryTracking.trackingNumber}</p>
              <p style={{ fontSize: 14 }}><strong>Status:</strong> {order.deliveryTracking.status}</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
