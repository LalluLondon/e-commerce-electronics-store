import React from "react";
import { CreditCard, Plus, Trash2 } from "lucide-react";

export const metadata = {
  title: 'Payment Methods | TechBite',
};

export default function PaymentMethodsPage() {
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem", paddingBottom: "1rem", borderBottom: "1px solid #f1f5f9" }}>
        <h1 style={{ fontSize: "1.5rem", color: "#0f172a", margin: 0 }}>Payment Methods</h1>
        <button style={{ display: "flex", alignItems: "center", gap: "0.5rem", padding: "0.5rem 1rem", background: "#2563eb", color: "white", border: "none", borderRadius: "8px", fontWeight: 500, cursor: "pointer" }}>
          <Plus size={16} /> Add Card
        </button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1.5rem" }}>
        
        {/* Mock Card 1 */}
        <div style={{ padding: "1.5rem", border: "2px solid #2563eb", borderRadius: "12px", background: "white", position: "relative" }}>
          <span style={{ position: "absolute", top: "-10px", left: "1rem", background: "#2563eb", color: "white", fontSize: "0.75rem", padding: "0.1rem 0.5rem", borderRadius: "4px", fontWeight: 600 }}>Default</span>
          
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.5rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
              <div style={{ width: "48px", height: "32px", background: "#1e3a8a", borderRadius: "4px", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: "bold", fontSize: "0.7rem", fontStyle: "italic" }}>
                VISA
              </div>
              <div>
                <div style={{ color: "#0f172a", fontWeight: 600 }}>Visa ending in 4242</div>
                <div style={{ color: "#64748b", fontSize: "0.875rem" }}>Expires 12/2028</div>
              </div>
            </div>
            
            <button style={{ background: "none", border: "none", color: "#ef4444", cursor: "pointer", padding: "0.25rem" }}>
              <Trash2 size={18} />
            </button>
          </div>
          
          <div style={{ color: "#475569", fontSize: "0.875rem" }}>
            Name on card: <strong>John Doe</strong>
          </div>
        </div>

        {/* Mock Card 2 */}
        <div style={{ padding: "1.5rem", border: "1px solid #e2e8f0", borderRadius: "12px", background: "white" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.5rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
              <div style={{ width: "48px", height: "32px", background: "#f59e0b", borderRadius: "4px", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: "bold", fontSize: "0.7rem" }}>
                MC
              </div>
              <div>
                <div style={{ color: "#0f172a", fontWeight: 600 }}>Mastercard ending in 5555</div>
                <div style={{ color: "#64748b", fontSize: "0.875rem" }}>Expires 08/2026</div>
              </div>
            </div>
            
            <button style={{ background: "none", border: "none", color: "#ef4444", cursor: "pointer", padding: "0.25rem" }}>
              <Trash2 size={18} />
            </button>
          </div>
          
          <div style={{ color: "#475569", fontSize: "0.875rem" }}>
            Name on card: <strong>John Doe</strong>
          </div>
        </div>

      </div>
    </div>
  );
}
