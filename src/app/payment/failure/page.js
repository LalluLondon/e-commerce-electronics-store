import React from "react";
import Link from "next/link";
import { XCircle, RefreshCcw, ShoppingCart } from "lucide-react";

export default async function PaymentFailurePage({ searchParams }) {
  const resolvedParams = await searchParams;
  const error = resolvedParams?.error || "Payment processing failed due to an unknown error.";

  return (
    <div style={{ maxWidth: "600px", margin: "4rem auto", padding: "2rem", backgroundColor: "#fff", borderRadius: "12px", boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)" }}>
      <div style={{ textAlign: "center", marginBottom: "2rem" }}>
        <XCircle size={64} color="#ef4444" style={{ margin: "0 auto", marginBottom: "1rem" }} />
        <h1 style={{ fontSize: "1.875rem", fontWeight: "700", color: "#0f172a" }}>Payment Failed</h1>
        <p style={{ color: "#64748b", marginTop: "0.5rem" }}>Unfortunately, your payment could not be processed.</p>
      </div>

      <div style={{ backgroundColor: "#fef2f2", padding: "1.5rem", borderRadius: "8px", border: "1px solid #fecaca", marginBottom: "2rem" }}>
        <h3 style={{ color: "#991b1b", fontWeight: "600", marginBottom: "0.5rem" }}>Error Details:</h3>
        <p style={{ color: "#b91c1c" }}>{error}</p>
        
        <p style={{ color: "#991b1b", fontSize: "0.875rem", marginTop: "1rem" }}>
          Please check your payment details and ensure you have sufficient funds or try a different payment method.
        </p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <Link href="/checkout" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", width: "100%", padding: "1rem", backgroundColor: "#ef4444", color: "white", borderRadius: "8px", fontWeight: "600", textDecoration: "none" }}>
          <RefreshCcw size={20} /> Retry Payment
        </Link>
        <div style={{ display: "flex", gap: "1rem" }}>
          <Link href="/checkout" style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem", backgroundColor: "#f1f5f9", color: "#334155", borderRadius: "8px", fontWeight: "500", textDecoration: "none" }}>
            Change Payment Method
          </Link>
          <Link href="/cart" style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", padding: "1rem", backgroundColor: "white", border: "1px solid #cbd5e1", color: "#334155", borderRadius: "8px", fontWeight: "500", textDecoration: "none" }}>
            <ShoppingCart size={20} /> Return To Cart
          </Link>
        </div>
      </div>
    </div>
  );
}
