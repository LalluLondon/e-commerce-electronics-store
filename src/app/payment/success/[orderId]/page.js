import React from "react";
import prisma from "@/lib/prisma";
import Link from "next/link";
import { CheckCircle, Package, Download } from "lucide-react";

export default async function PaymentSuccessPage({ params }) {
  const resolvedParams = await params;
  const { orderId } = resolvedParams;

  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: {
      payment: true,
      shippingAddress: true,
      user: true
    }
  });

  if (!order) {
    return (
      <div style={{ padding: "4rem", textAlign: "center" }}>
        <h2>Order not found</h2>
        <Link href="/">Return Home</Link>
      </div>
    );
  }

  // Calculate a mock estimated delivery date (3 days from now)
  const deliveryDate = new Date();
  deliveryDate.setDate(deliveryDate.getDate() + 3);

  return (
    <div style={{ maxWidth: "600px", margin: "4rem auto", padding: "2rem", backgroundColor: "#fff", borderRadius: "12px", boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)" }}>
      <div style={{ textAlign: "center", marginBottom: "2rem" }}>
        <CheckCircle size={64} color="#10b981" style={{ margin: "0 auto", marginBottom: "1rem" }} />
        <h1 style={{ fontSize: "1.875rem", fontWeight: "700", color: "#0f172a" }}>Payment Successful!</h1>
        <p style={{ color: "#64748b", marginTop: "0.5rem" }}>Thank you for your purchase.</p>
      </div>

      <div style={{ backgroundColor: "#f8fafc", padding: "1.5rem", borderRadius: "8px", marginBottom: "2rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "1rem", borderBottom: "1px solid #e2e8f0", paddingBottom: "1rem" }}>
          <span style={{ color: "#64748b" }}>Order Number</span>
          <span style={{ fontWeight: "600", color: "#0f172a" }}>{order.orderNumber}</span>
        </div>
        
        {order.payment && (
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "1rem", borderBottom: "1px solid #e2e8f0", paddingBottom: "1rem" }}>
            <span style={{ color: "#64748b" }}>Transaction ID</span>
            <span style={{ fontWeight: "600", color: "#0f172a" }}>{order.payment.transactionId}</span>
          </div>
        )}

        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "1rem", borderBottom: "1px solid #e2e8f0", paddingBottom: "1rem" }}>
          <span style={{ color: "#64748b" }}>Payment Status</span>
          <span style={{ fontWeight: "600", color: "#10b981" }}>{order.paymentStatus}</span>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "1rem", borderBottom: "1px solid #e2e8f0", paddingBottom: "1rem" }}>
          <span style={{ color: "#64748b" }}>Amount Paid</span>
          <span style={{ fontWeight: "600", color: "#0f172a" }}>₹{order.totalAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span style={{ color: "#64748b" }}>Est. Delivery</span>
          <span style={{ fontWeight: "600", color: "#0f172a" }}>{deliveryDate.toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' })}</span>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <Link href={`/account/orders/${order.id}`} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", width: "100%", padding: "1rem", backgroundColor: "#2563eb", color: "white", borderRadius: "8px", fontWeight: "600", textDecoration: "none" }}>
          <Package size={20} /> Track Order
        </Link>
        <div style={{ display: "flex", gap: "1rem" }}>
          <Link href="/products" style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem", backgroundColor: "#f1f5f9", color: "#334155", borderRadius: "8px", fontWeight: "500", textDecoration: "none" }}>
            Continue Shopping
          </Link>
          <button style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", padding: "1rem", backgroundColor: "white", border: "1px solid #cbd5e1", color: "#334155", borderRadius: "8px", fontWeight: "500", cursor: "pointer" }} onClick={() => alert("Invoice download starting...")}>
            <Download size={20} /> Invoice
          </button>
        </div>
      </div>
    </div>
  );
}
