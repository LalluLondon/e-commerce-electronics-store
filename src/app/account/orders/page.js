import React from "react";
import prisma from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import Link from "next/link";
import { Eye } from "lucide-react";

export const metadata = {
  title: 'My Orders | TechBite',
};

export default async function OrdersPage() {
  const session = await getSession();
  
  if (!session || !session.userId) {
    return <div>Please log in to view orders.</div>;
  }

  const orders = await prisma.order.findMany({
    where: { userId: session.userId },
    orderBy: { createdAt: "desc" },
    include: {
      orderItems: {
        include: { product: true }
      }
    }
  });

  return (
    <div>
      <div style={{ marginBottom: "2rem", paddingBottom: "1rem", borderBottom: "1px solid #f1f5f9" }}>
        <h1 style={{ fontSize: "1.5rem", color: "#0f172a", margin: 0 }}>My Orders</h1>
      </div>

      {orders.length === 0 ? (
        <div style={{ padding: "3rem", textAlign: "center", background: "#f8fafc", borderRadius: "12px" }}>
          <p style={{ color: "#64748b", marginBottom: "1.5rem" }}>You haven't placed any orders yet.</p>
          <Link href="/products" style={{ display: "inline-block", padding: "0.75rem 1.5rem", background: "#2563eb", color: "white", borderRadius: "8px", textDecoration: "none", fontWeight: 600 }}>
            Start Shopping
          </Link>
        </div>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "2px solid #e2e8f0", textAlign: "left" }}>
                <th style={{ padding: "1rem 0", color: "#475569", fontWeight: 600 }}>Order ID</th>
                <th style={{ padding: "1rem 0", color: "#475569", fontWeight: 600 }}>Date</th>
                <th style={{ padding: "1rem 0", color: "#475569", fontWeight: 600 }}>Status</th>
                <th style={{ padding: "1rem 0", color: "#475569", fontWeight: 600 }}>Total</th>
                <th style={{ padding: "1rem 0", color: "#475569", fontWeight: 600 }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} style={{ borderBottom: "1px solid #f1f5f9" }}>
                  <td style={{ padding: "1rem 0", color: "#0f172a", fontWeight: 500 }}>
                    #{order.orderNumber}
                  </td>
                  <td style={{ padding: "1rem 0", color: "#64748b" }}>
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                  <td style={{ padding: "1rem 0" }}>
                    <span style={{ 
                      padding: "0.25rem 0.75rem", 
                      borderRadius: "9999px", 
                      fontSize: "0.75rem", 
                      fontWeight: 600,
                      backgroundColor: order.status === "DELIVERED" ? "#dcfce7" : "#fef3c7",
                      color: order.status === "DELIVERED" ? "#166534" : "#92400e"
                    }}>
                      {order.status}
                    </span>
                  </td>
                  <td style={{ padding: "1rem 0", color: "#0f172a", fontWeight: 600 }}>
                    ₹{order.totalAmount.toFixed(2)}
                  </td>
                  <td style={{ padding: "1rem 0" }}>
                    <Link href={`/account/orders/${order.id}`} style={{ 
                      display: "inline-flex", 
                      alignItems: "center", 
                      gap: "0.5rem",
                      padding: "0.5rem 1rem", 
                      background: "#f1f5f9", 
                      color: "#475569", 
                      borderRadius: "6px", 
                      textDecoration: "none", 
                      fontWeight: 500 
                    }}>
                      <Eye size={16} /> View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
