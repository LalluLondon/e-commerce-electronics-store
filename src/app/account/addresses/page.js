import React from "react";
import prisma from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { Plus, Edit2, Trash2 } from "lucide-react";

export const metadata = {
  title: 'Saved Addresses | TechBite',
};

export default async function AddressesPage() {
  const session = await getSession();
  
  if (!session || !session.userId) {
    return <div>Please log in.</div>;
  }

  const addresses = await prisma.address.findMany({
    where: { userId: session.userId },
    orderBy: { isDefault: "desc" }
  });

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem", paddingBottom: "1rem", borderBottom: "1px solid #f1f5f9" }}>
        <h1 style={{ fontSize: "1.5rem", color: "#0f172a", margin: 0 }}>Saved Addresses</h1>
        <button style={{ display: "flex", alignItems: "center", gap: "0.5rem", padding: "0.5rem 1rem", background: "#2563eb", color: "white", border: "none", borderRadius: "8px", fontWeight: 500, cursor: "pointer" }}>
          <Plus size={16} /> Add New
        </button>
      </div>

      {addresses.length === 0 ? (
        <div style={{ padding: "3rem", textAlign: "center", background: "#f8fafc", borderRadius: "12px" }}>
          <p style={{ color: "#64748b", margin: 0 }}>You don't have any saved addresses.</p>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1.5rem" }}>
          {addresses.map((address) => (
            <div key={address.id} style={{ padding: "1.5rem", border: address.isDefault ? "2px solid #2563eb" : "1px solid #e2e8f0", borderRadius: "12px", background: "white", position: "relative" }}>
              {address.isDefault && (
                <span style={{ position: "absolute", top: "-10px", left: "1rem", background: "#2563eb", color: "white", fontSize: "0.75rem", padding: "0.1rem 0.5rem", borderRadius: "4px", fontWeight: 600 }}>Default</span>
              )}
              
              <h3 style={{ margin: "0 0 0.5rem 0", color: "#0f172a", fontSize: "1.125rem" }}>{address.city} Address</h3>
              
              <div style={{ color: "#475569", fontSize: "0.875rem", lineHeight: 1.6, marginBottom: "1.5rem" }}>
                {address.street}<br/>
                {address.city}, {address.state} {address.zipCode}<br/>
                {address.country}
              </div>

              <div style={{ display: "flex", gap: "0.5rem" }}>
                <button style={{ flex: 1, padding: "0.5rem", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", background: "#f1f5f9", border: "none", borderRadius: "6px", color: "#475569", fontWeight: 500, cursor: "pointer" }}>
                  <Edit2 size={16} /> Edit
                </button>
                <button style={{ padding: "0.5rem", display: "flex", alignItems: "center", justifyContent: "center", background: "#fef2f2", border: "none", borderRadius: "6px", color: "#ef4444", cursor: "pointer" }}>
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
