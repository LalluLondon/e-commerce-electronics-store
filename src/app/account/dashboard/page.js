import React from "react";
import Link from "next/link";
import { Package, MapPin, CreditCard, Heart } from "lucide-react";

export const metadata = {
  title: 'My Dashboard | TechBite',
};

export default function DashboardPage() {
  return (
    <div>
      <div style={{ marginBottom: "2rem", paddingBottom: "1rem", borderBottom: "1px solid #f1f5f9" }}>
        <h1 style={{ fontSize: "1.5rem", color: "#0f172a", margin: 0 }}>Dashboard</h1>
      </div>
      
      <p style={{ color: "#475569", marginBottom: "2rem", lineHeight: 1.6 }}>
        From your account dashboard you can view your <Link href="/account/orders" style={{color: "#2563eb", textDecoration: "none"}}>recent orders</Link>, 
        manage your <Link href="/account/addresses" style={{color: "#2563eb", textDecoration: "none"}}>shipping and billing addresses</Link>, 
        and edit your <Link href="/account/settings" style={{color: "#2563eb", textDecoration: "none"}}>password and account details</Link>.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "1.5rem" }}>
        
        <Link href="/account/orders" style={{ textDecoration: "none" }}>
          <div style={{ padding: "2rem", background: "#f8fafc", borderRadius: "12px", textAlign: "center", transition: "all 0.2s" }}>
            <Package size={32} color="#2563eb" style={{ marginBottom: "1rem" }} />
            <h3 style={{ margin: "0 0 0.5rem 0", color: "#0f172a" }}>Orders</h3>
            <p style={{ margin: 0, color: "#64748b", fontSize: "0.875rem" }}>Track, return, or buy things again</p>
          </div>
        </Link>

        <Link href="/account/wishlist" style={{ textDecoration: "none" }}>
          <div style={{ padding: "2rem", background: "#f8fafc", borderRadius: "12px", textAlign: "center", transition: "all 0.2s" }}>
            <Heart size={32} color="#2563eb" style={{ marginBottom: "1rem" }} />
            <h3 style={{ margin: "0 0 0.5rem 0", color: "#0f172a" }}>Wishlist</h3>
            <p style={{ margin: 0, color: "#64748b", fontSize: "0.875rem" }}>View your saved products</p>
          </div>
        </Link>

        <Link href="/account/addresses" style={{ textDecoration: "none" }}>
          <div style={{ padding: "2rem", background: "#f8fafc", borderRadius: "12px", textAlign: "center", transition: "all 0.2s" }}>
            <MapPin size={32} color="#2563eb" style={{ marginBottom: "1rem" }} />
            <h3 style={{ margin: "0 0 0.5rem 0", color: "#0f172a" }}>Addresses</h3>
            <p style={{ margin: 0, color: "#64748b", fontSize: "0.875rem" }}>Edit addresses for orders</p>
          </div>
        </Link>

        <Link href="/account/payment-methods" style={{ textDecoration: "none" }}>
          <div style={{ padding: "2rem", background: "#f8fafc", borderRadius: "12px", textAlign: "center", transition: "all 0.2s" }}>
            <CreditCard size={32} color="#2563eb" style={{ marginBottom: "1rem" }} />
            <h3 style={{ margin: "0 0 0.5rem 0", color: "#0f172a" }}>Payment Options</h3>
            <p style={{ margin: 0, color: "#64748b", fontSize: "0.875rem" }}>Manage saved cards</p>
          </div>
        </Link>

      </div>
    </div>
  );
}
