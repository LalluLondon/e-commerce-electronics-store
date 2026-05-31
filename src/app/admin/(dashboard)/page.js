"use client";

import React, { useState, useEffect } from "react";
import { DollarSign, ShoppingCart, Package, Users } from "lucide-react";
import styles from "./dashboard.module.css";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await fetch("/api/admin/dashboard");
      const data = await res.json();
      setStats(data);
    } catch (error) {
      console.error("Failed to fetch dashboard stats", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading || !stats) return <div>Loading dashboard...</div>;

  // Since we don't have historical daily sales logic built yet, let's just use mock data for the chart layout
  const mockDailySales = [
    { day: "Mon", amount: 1200 },
    { day: "Tue", amount: 1900 },
    { day: "Wed", amount: 1500 },
    { day: "Thu", amount: 2400 },
    { day: "Fri", amount: 3200 },
    { day: "Sat", amount: 4800 },
    { day: "Sun", amount: 3900 },
  ];
  const maxSale = Math.max(...mockDailySales.map((d) => d.amount));

  // Similar for top products, we'll need real aggregations later
  const mockTopProducts = [
    { title: "iPhone 15 Pro Max", sold: 145, revenue: 173855 },
    { title: "MacBook Air M3", sold: 82, revenue: 106518 },
  ];

  return (
    <>
      {/* Stat Cards */}
      <div className={styles.grid}>
        <div className={styles.statCard}>
          <div className={`${styles.statIcon} ${styles.green}`}><DollarSign size={24} /></div>
          <div className={styles.statInfo}>
            <h3>₹{(stats.totalRevenue || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</h3>
            <p>Total Revenue</p>
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={`${styles.statIcon} ${styles.blue}`}><ShoppingCart size={24} /></div>
          <div className={styles.statInfo}>
            <h3>{stats.paymentsStats?.successfulPayments || 0}</h3>
            <p>Successful Payments</p>
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={`${styles.statIcon} ${styles.orange}`}><Package size={24} /></div>
          <div className={styles.statInfo}>
            <h3>{stats.paymentsStats?.pendingPayments || 0}</h3>
            <p>Pending Payments</p>
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={`${styles.statIcon} ${styles.purple}`}><Users size={24} /></div>
          <div className={styles.statInfo}>
            <h3>{stats.paymentsStats?.failedPayments || 0}</h3>
            <p>Failed Payments</p>
          </div>
        </div>
      </div>

      {/* Charts + Inventory Alerts */}
      <div className={styles.row}>
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Daily Sales (This Week)</h3>
          <div className={styles.chartArea}>
            {mockDailySales.map((d) => (
              <div key={d.day} className={styles.chartBar}>
                <div className={styles.bar} style={{ height: `${(d.amount / maxSale) * 160}px` }} />
                <span className={styles.chartLabel}>{d.day}</span>
              </div>
            ))}
          </div>
        </div>
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Inventory Alerts</h3>
          <div className={styles.alertCards}>
            <div className={`${styles.alertCard} ${styles.danger}`}>
              <span className={styles.alertCount}>{stats.inventoryAlerts?.outOfStock || 0}</span>
              <span className={styles.alertText}>Out of Stock Items</span>
            </div>
            <div className={`${styles.alertCard} ${styles.warning}`}>
              <span className={styles.alertCount}>{stats.inventoryAlerts?.lowStock || 0}</span>
              <span className={styles.alertText}>Low Stock Items</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Orders + Top Products */}
      <div className={styles.row}>
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Recent Orders</h3>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Order</th>
                <th>Customer</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {(stats.recentOrders || []).map((order) => (
                <tr key={order.id}>
                  <td style={{ fontWeight: 600 }}>{order.orderNumber}</td>
                  <td>{order.user?.name || "Guest"}</td>
                  <td>₹{(order.totalAmount || 0).toLocaleString()}</td>
                  <td>
                    <span className={`${styles.statusBadge} ${styles[order.status.toLowerCase()]}`}>
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
              {(!stats.recentOrders || stats.recentOrders.length === 0) && (
                <tr><td colSpan="4" style={{ textAlign: "center", padding: "24px" }}>No recent orders</td></tr>
              )}
            </tbody>
          </table>
        </div>
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>Top Selling Products</h3>
          {mockTopProducts.map((p, i) => (
            <div key={i} className={styles.topProduct}>
              <div className={styles.topProductInfo}>
                <span className={styles.topProductName}>{p.title}</span>
                <span className={styles.topProductSold}>{p.sold} sold</span>
              </div>
              <span className={styles.topProductRevenue}>${p.revenue.toLocaleString()}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
