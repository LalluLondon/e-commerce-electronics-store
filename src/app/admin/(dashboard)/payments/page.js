"use client";

import React, { useState, useEffect } from "react";
import styles from "../dashboard.module.css";
import { Loader2 } from "lucide-react";

export default function AdminPaymentsPage() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPayments();
  }, []);

  const fetchPayments = async () => {
    try {
      const res = await fetch("/api/admin/payments");
      const data = await res.json();
      if (data.payments) {
        setPayments(data.payments);
      }
    } catch (error) {
      console.error("Failed to fetch payments", error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'SUCCESS':
        return <span className={`${styles.statusBadge} ${styles.delivered}`}>SUCCESS</span>;
      case 'FAILED':
        return <span className={`${styles.statusBadge} ${styles.cancelled}`}>FAILED</span>;
      case 'REFUNDED':
        return <span className={`${styles.statusBadge} ${styles.refunded}`}>REFUNDED</span>;
      default:
        return <span className={`${styles.statusBadge} ${styles.pending}`}>PENDING</span>;
    }
  };

  if (loading) {
    return <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}><Loader2 className="animate-spin" size={48} /></div>;
  }

  return (
    <>
      <h2 style={{ marginBottom: "1.5rem" }}>Payments & Transactions</h2>
      
      <div className={styles.card}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Transaction ID</th>
              <th>Order Number</th>
              <th>Customer</th>
              <th>Method</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {payments.map(payment => (
              <tr key={payment.id}>
                <td style={{ fontWeight: 600 }}>{payment.transactionId || '-'}</td>
                <td>{payment.order?.orderNumber || '-'}</td>
                <td>
                  {payment.user?.name || "Guest"}
                  <div style={{ fontSize: '12px', color: '#64748b' }}>{payment.user?.email || ""}</div>
                </td>
                <td style={{ textTransform: 'capitalize' }}>{payment.paymentMethod.replace('_', ' ')}</td>
                <td>₹{payment.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                <td>{getStatusBadge(payment.status)}</td>
                <td>{new Date(payment.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
            {payments.length === 0 && (
              <tr>
                <td colSpan="7" style={{ textAlign: "center", padding: "2rem" }}>
                  No payments found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
